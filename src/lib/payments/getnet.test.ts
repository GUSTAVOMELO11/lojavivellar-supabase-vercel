// @vitest-environment node
import { afterEach, beforeEach, describe, it, vi, expect } from "vitest";
import { getnet } from "./getnet.server";
import { getProvider, type GatewayConfig, type PixChargeInput } from "./providers.server";
import { gatewayActivationBlock, gatewayMethods } from "./activation";
import { gatewaySettingsDto } from "./gateway-settings";

const store = "eda7fb2e-72c7-483c-93a0-8bb7ecf9c4f8";
const order = "b34b25ab-ade5-4fb6-9b37-e815d76069a8";
const payment = "f47ac10b-58cc-4372-a567-0e02b2c3d479";
const seller = "5c42af6b-bff7-47e2-9a95-fbe15a5df2a5";
const e2e = "E" + "1".repeat(31);
const api = "https://api.globalgetnet.com";
const config: GatewayConfig = {
  provider: "getnet",
  environment: "production",
  publicData: {},
  secrets: { client_id: "test-id", client_secret: "test-secret", seller_id: seller },
};
const input: PixChargeInput = {
  amount: 12.34,
  amountCents: 1234,
  orderNumber: "test",
  description: "simulação",
  customer: { name: "Teste", email: "test@example.com", document: "" },
  metadata: { store_id: store, order_id: order },
};
const sent = {
  order_id: order,
  idempotency_key: order,
  currency: "BRL",
  amount: 1234,
  customer_id: order,
};
const issued = {
  payment_id: payment,
  status: "WAITING",
  idempotency_key: order,
  additional_data: { qr_code: "00020101021226740014br.gov.bcb.pix.fixture" },
};
const approved = {
  ...sent,
  payment_id: payment,
  status: "APPROVED",
  seller_id: seller,
  additional_data: { end_to_end_id: e2e },
};
function info(patch: Record<string, unknown> = {}, paid = true) {
  return {
    rel: "PIX",
    idempotency_key: order,
    items: [
      { type: "request", content: sent },
      { type: "response", content: issued },
      ...(paid
        ? [
            {
              type: "PIX_CONFIRM",
              rel: "PIX",
              items: [
                { type: "request", content: sent },
                { type: "response", content: { ...approved, ...patch } },
              ],
            },
          ]
        : []),
    ],
  };
}
function pendingRecord(patch = {}, source = {}) {
  return {
    rel: "PIX",
    idempotency_key: order,
    items: [
      { type: "request", content: { ...sent, ...source } },
      { type: "response", content: { ...issued, order_id: order, seller_id: seller, ...patch } },
    ],
  };
}
const token = () =>
  Response.json({ access_token: "test-access", token_type: "Bearer", expires_in: 3600 });
let fetcher = vi.fn();
beforeEach(async () => {
  fetcher = vi.fn().mockResolvedValueOnce(token());
  vi.stubGlobal("fetch", fetcher);
  expect(await getnet.testConnection(config)).toEqual({ ok: true });
});
afterEach(() => vi.unstubAllGlobals());
describe("Getnet SEP Pix", () => {
  it("valida OAuth sem criar cobrança nem devolver segredos", () => {
    expect(fetcher).toHaveBeenCalledExactlyOnceWith(
      api + "/authentication/oauth2/access_token",
      expect.objectContaining({
        method: "POST",
        body: "grant_type=client_credentials",
        headers: expect.objectContaining({ Authorization: "Basic " + btoa("test-id:test-secret") }),
        redirect: "manual",
      }),
    );
    expect(getProvider("getnet")).toBe(getnet);
    expect(gatewayMethods("getnet")).toEqual(["pix"]);
    const dto = gatewaySettingsDto({
      provider: "getnet",
      environment: "production",
      public_data: {},
      secret_data: config.secrets,
    });
    for (const secret of Object.values(config.secrets))
      expect(JSON.stringify(dto)).not.toContain(secret);
  });
  it("gera o QR por 30 minutos e envia apenas referências do pedido", async () => {
    fetcher.mockResolvedValueOnce(Response.json(issued, { status: 201 }));
    const result = await getnet.createPix(config, input);
    expect(result).toMatchObject({
      ok: true,
      transaction_id: payment,
      amount_cents: 1234,
      provider_status: "pending",
      qr_code: expect.stringMatching(/^data:image\/png/),
      copy_paste: issued.additional_data.qr_code,
    });
    const [url, options] = fetcher.mock.calls[1]!;
    expect(url).toBe(api + "/dpm/payments-gwproxy/v2/payments/qrcode/pix");
    expect(options.headers).toMatchObject({
      Authorization: "Bearer test-access",
      "x-seller-id": seller,
      "x-qrcode-expiration-time": "1800",
    });
    expect(JSON.parse(options.body)).toEqual(sent);
  });
  it("usa exclusivamente o sandbox em testes administrativos e bloqueia ativação", async () => {
    const sandbox = { ...config, environment: "sandbox" as const };
    expect(
      gatewayActivationBlock(
        {
          provider: "getnet",
          environment: "sandbox",
          public_data: {},
          secret_data: config.secrets,
          configuration_version: 1,
        },
        { ok: true, checked_at: new Date().toISOString(), reason: null, configuration_version: 1 },
      ),
    ).toMatch(/sandbox/);
    expect((await getnet.createPix(sandbox, input)).ok).toBe(false);
    fetcher
      .mockResolvedValueOnce(token())
      .mockResolvedValueOnce(Response.json(issued, { status: 201 }));
    const charge = await getnet.createPix(sandbox, {
      ...input,
      metadata: { ...input.metadata, administrative_test: "true" },
    });
    expect(charge.ok).toBe(true);
    for (const [url] of fetcher.mock.calls.slice(1))
      expect(new URL(url).hostname).toBe("api-sbx.globalgetnet.com");
  });
  it("recusa de autenticação não dispara a cobrança", async () => {
    fetcher.mockResolvedValueOnce(Response.json({ error: "private" }, { status: 401 }));
    const result = await getnet.createPix(
      { ...config, secrets: { ...config.secrets, client_secret: "other" } },
      input,
    );
    expect(result.ok).toBe(false);
    expect(JSON.stringify(result)).not.toContain("private");
    expect(fetcher.mock.calls.every(([url]) => url.includes("authentication"))).toBe(true);
  });
  it.each([
    { idempotency_key: store },
    { amount: 1 },
    { status: "ERROR" },
    { additional_data: { qr_code: "invalid" } },
  ])("mantém a trava após resposta ambígua %j", async (patch) => {
    fetcher.mockResolvedValueOnce(Response.json({ ...issued, ...patch }, { status: 201 }));
    expect(await getnet.createPix(config, input)).toMatchObject({ ok: false, uncertain: true });
  });
  it.each([{ idempotency_key: store }, { additional_data: {} }, { status: null }])(
    "recupera o mesmo Pix por GET, sem repetir a criação %j",
    async (patch) => {
      fetcher
        .mockResolvedValueOnce(Response.json({ ...issued, ...patch }, { status: 201 }))
        .mockResolvedValueOnce(Response.json(pendingRecord()));
      const result = await getnet.createPix(config, input);
      expect(result).toMatchObject({
        ok: true,
        transaction_id: payment,
        amount_cents: 1234,
        copy_paste: issued.additional_data.qr_code,
        provider_status: "pending",
      });
      expect(fetcher.mock.calls.slice(1).map(([, init]) => init.method)).toEqual(["POST", "GET"]);
      expect(fetcher.mock.calls[2]?.[0]).toBe(
        api + "/dpm/hub-payment-info/v1/payments/info/" + payment + "/" + order,
      );
    },
  );
  it.each([
    { seller_id: store },
    { order_id: store },
    { payment_id: store },
    { idempotency_key: store },
    { status: "APPROVED" },
    { amount: 999 },
    { additional_data: { qr_code: issued.additional_data.qr_code + "other" } },
  ])("não exibe um Pix divergente na consulta de recuperação %j", async (patch) => {
    fetcher
      .mockResolvedValueOnce(Response.json({ ...issued, idempotency_key: store }, { status: 201 }))
      .mockResolvedValueOnce(Response.json(pendingRecord(patch)));
    expect(await getnet.createPix(config, input)).toMatchObject({ ok: false, uncertain: true });
    expect(fetcher).toHaveBeenCalledTimes(3);
  });
  it.each([
    pendingRecord({}, { amount: 10 }),
    pendingRecord({}, { currency: "USD" }),
    pendingRecord({}, { order_id: store }),
    pendingRecord({}, { idempotency_key: store }),
    { ...pendingRecord(), idempotency_key: store },
    { ...pendingRecord(), items: [...pendingRecord().items, { type: "PIX_CONFIRM" }] },
  ])("não reapresenta confirmação ou solicitação incompatível", async (result) => {
    fetcher
      .mockResolvedValueOnce(Response.json({ ...issued, additional_data: {} }, { status: 201 }))
      .mockResolvedValueOnce(Response.json(result));
    expect(await getnet.createPix(config, input)).toMatchObject({ ok: false, uncertain: true });
    expect(fetcher).toHaveBeenCalledTimes(3);
  });
  it("mantém a trava e identifica a etapa sem vazar o retorno ou as credenciais", async () => {
    fetcher.mockResolvedValueOnce(new Response("conteudo-privado", { status: 502 }));
    const result = await getnet.createPix(config, input);
    expect(result).toMatchObject({
      ok: false,
      uncertain: true,
      error: expect.stringContaining("GN-HTTP-502"),
    });
    expect(fetcher).toHaveBeenCalledTimes(2);
    expect(JSON.stringify(result)).not.toMatch(/privado|test-secret|test-access/);
  });
  it("preserva o código do Pix quando apenas a imagem local falha", async () => {
    vi.doMock("qrcode", () => ({ toDataURL: vi.fn().mockRejectedValue(new Error("private")) }));
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    try {
      fetcher.mockResolvedValueOnce(Response.json(issued, { status: 201 }));
      expect(await getnet.createPix(config, input)).toMatchObject({
        ok: true,
        transaction_id: payment,
        copy_paste: issued.additional_data.qr_code,
        qr_code: null,
      });
      expect(warn).toHaveBeenCalledWith("[getnet] GN-IMAGEM");
    } finally {
      warn.mockRestore();
      vi.doUnmock("qrcode");
    }
  });
  it("confirma pelo registro PIX_CONFIRM autenticado e guarda o E2E", async () => {
    fetcher.mockResolvedValueOnce(Response.json(info()));
    expect(await getnet.getStatus(config, payment, { external_id: order })).toMatchObject({
      paid: true,
      amount_cents: 1234,
      transaction_id: payment,
      e2e,
      metadata: { order_id: order },
    });
    expect(fetcher.mock.calls[1]?.[0]).toBe(
      api + "/dpm/hub-payment-info/v1/payments/info/" + payment + "/" + order,
    );
  });
  it("sem confirmação permanece pendente", async () => {
    fetcher.mockResolvedValueOnce(Response.json(info({}, false)));
    expect(await getnet.getStatus(config, payment, { external_id: order })).toMatchObject({
      paid: false,
      status: "pending",
    });
  });
  it.each([
    { status: "WAITING" },
    { amount: 1 },
    { currency: "USD" },
    { seller_id: store },
    { order_id: store },
    { payment_id: store },
    { idempotency_key: store },
    { additional_data: {} },
  ])("bloqueia confirmação divergente %j", async (patch) => {
    fetcher.mockResolvedValueOnce(Response.json(info(patch)));
    await expect(getnet.getStatus(config, payment, { external_id: order })).rejects.toThrow();
  });
});
