// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  woovi,
  wooviPayload,
  parseWooviCreate,
  parseWooviStatus,
  WOOVI_BASES,
} from "./woovi.server";
import { confirmWooviOrder } from "./woovi-confirm.server";
import { getProvider, type GatewayConfig, type PixChargeInput } from "./providers.server";
import { gatewayActivationBlock, gatewayMethods } from "./activation";
import { providerSpec } from "./catalog";
import { gatewaySettingsDto } from "./gateway-settings";
const config: GatewayConfig = {
  provider: "woovi",
  environment: "production",
  secrets: { app_id: "private-app-id-fixture" },
  publicData: {},
};
const input: PixChargeInput = {
  orderNumber: "TEST-1234",
  amount: 97,
  amountCents: 9700,
  description: "Produto de teste",
  customer: { name: "Cliente de teste", email: "teste@example.test", document: "529.982.247-25" },
  metadata: { store_id: "store-fixture", order_id: "order-fixture", utm_source: "fixture" },
};
const correlation = "woovi:store-fixture:order-fixture",
  tx = "abcd1234efgh5678";
const charge = (patch: Record<string, unknown> = {}) => ({
  charge: {
    correlationID: correlation,
    transactionID: tx,
    type: "DYNAMIC",
    value: 9700,
    valueWithDiscount: 9700,
    discount: 0,
    status: "ACTIVE",
    expiresDate: new Date(Date.now() + 1800000).toISOString(),
    brCode: "000201fixture",
    qrCodeImage: "https://untrusted.example/image",
    ...patch,
  },
});
const order = {
  id: "order-fixture",
  store_id: "store-fixture",
  transaction_id: tx,
  payment_provider: "woovi",
  payment_method: "pix",
  total: 97,
  total_amount_cents: 9700,
  status: "aguardando_pagamento",
  paid_at: null,
  payment: {
    custom: "keep",
    provider: "woovi",
    authenticated_creation: true,
    creation_order_id: "order-fixture",
    creation_store_id: "store-fixture",
    creation_transaction_id: tx,
    creation_amount_cents: 9700,
    correlation_id: correlation,
  },
};
afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});
describe("Contrato Woovi sem cobranças reais", () => {
  it.each(["production", "sandbox"] as const)(
    "teste de conexão é GET no ambiente %s e usa AppID sem Bearer",
    async (environment) => {
      const f = vi.fn().mockResolvedValue(Response.json({ charges: [], pageInfo: { limit: 1 } }));
      vi.stubGlobal("fetch", f);
      expect(await woovi.testConnection({ ...config, environment })).toEqual({ ok: true });
      expect(f).toHaveBeenCalledExactlyOnceWith(
        WOOVI_BASES[environment] + "/api/v1/charge?limit=1",
        expect.objectContaining({
          method: "GET",
          redirect: "manual",
          headers: expect.objectContaining({ Authorization: "private-app-id-fixture" }),
        }),
      );
    },
  );
  it("payload usa centavos do servidor e correlação estável da loja/pedido", () => {
    const payload = wooviPayload(input);
    expect(payload).toMatchObject({
      value: 9700,
      correlationID: correlation,
      expiresIn: 1800,
      customer: { taxID: "52998224725" },
    });
    expect(payload).not.toHaveProperty("metadata");
    expect(payload.correlationID).toBe(wooviPayload(input).correlationID);
    expect(
      wooviPayload({ ...input, metadata: { store_id: "other", order_id: "order-fixture" } })
        .correlationID,
    ).not.toBe(correlation);
  });
  it("POST idempotente cria QR local e não baixa imagens do provedor", async () => {
    const f = vi.fn().mockResolvedValue(Response.json(charge()));
    vi.stubGlobal("fetch", f);
    const result = await woovi.createPix(config, input);
    expect(result).toMatchObject({
      ok: true,
      transaction_id: tx,
      amount_cents: 9700,
      copy_paste: "000201fixture",
      qr_code: expect.stringMatching(/^data:image\/png;base64,/),
    });
    expect(f).toHaveBeenCalledExactlyOnceWith(
      WOOVI_BASES.production + "/api/v1/charge?return_existing=true",
      expect.objectContaining({
        method: "POST",
        redirect: "manual",
        body: JSON.stringify(wooviPayload(input)),
      }),
    );
  });
  it("código existente não recebe uma validade nova", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-12T05:00:00Z"));
    const result = await parseWooviCreate(
      charge({ expiresDate: "2026-12-12T05:07:00Z" }),
      correlation,
      9700,
    );
    expect(result).toMatchObject({
      ok: true,
      expires_in: 420,
      expiration_date: "2026-12-12T05:07:00.000Z",
    });
  });
  it("aceita transactionID na apresentação Pix atual da API", async () => {
    const body = charge();
    delete (body.charge as { transactionID?: string }).transactionID;
    Object.assign(body.charge, {
      paymentMethods: { pix: { method: "PIX_COB", transactionID: tx, value: 9700 } },
    });
    expect(await parseWooviCreate(body, correlation, 9700)).toMatchObject({
      ok: true,
      transaction_id: tx,
    });
  });
  it.each([
    { value: 9699 },
    { valueWithDiscount: 9600 },
    { discount: 100 },
    { correlationID: "foreign" },
    { brCode: "not-emv" },
    { expiresDate: "invalid" },
    { type: "CREDIT_CARD" },
  ])("resposta divergente nunca libera cobrança %j", async (patch) => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json(charge(patch))));
    expect(await woovi.createPix(config, input)).toMatchObject({ ok: false, uncertain: true });
  });
  it.each([302, 404, 429, 500, 502])(
    "HTTP %i mantém ambiguidade e não repete POST",
    async (code) => {
      const f = vi.fn().mockResolvedValue(new Response(null, { status: code }));
      vi.stubGlobal("fetch", f);
      expect(await woovi.createPix(config, input)).toMatchObject({ ok: false, uncertain: true });
      expect(f).toHaveBeenCalledTimes(1);
    },
  );
  it("timeout não expõe chave, dados do cliente nem exceção interna", async () => {
    const f = vi.fn().mockRejectedValue(new Error("private-app-id-fixture teste@example.test"));
    vi.stubGlobal("fetch", f);
    const result = await woovi.createPix(config, input);
    expect(result).toMatchObject({ ok: false, uncertain: true });
    expect(JSON.stringify(result)).not.toMatch(/private-app-id-fixture|teste@example.test/);
    expect(f).toHaveBeenCalledTimes(1);
  });
  it.each([400, 401, 403, 422])("recusa comprovada HTTP %i não fica ambígua", async (status) => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status })));
    expect(await woovi.createPix(config, input)).toMatchObject({ ok: false, uncertain: false });
  });
  it("chave ausente não envia requests", async () => {
    const f = vi.fn();
    vi.stubGlobal("fetch", f);
    expect((await woovi.testConnection({ ...config, secrets: {} })).ok).toBe(false);
    expect((await woovi.createPix({ ...config, secrets: {} }, input)).ok).toBe(false);
    expect(f).not.toHaveBeenCalled();
  });
  it("consulta autenticada confirma ID, valor e correlação", async () => {
    const f = vi.fn().mockResolvedValue(Response.json(charge({ status: "COMPLETED" })));
    vi.stubGlobal("fetch", f);
    expect(await woovi.getStatus(config, tx)).toEqual({
      paid: true,
      status: "paid",
      transaction_id: tx,
      payment_method: "pix",
      amount_cents: 9700,
      metadata: { correlation_id: correlation },
    });
    expect(f).toHaveBeenCalledExactlyOnceWith(
      WOOVI_BASES.production + "/api/v1/charge/" + tx,
      expect.objectContaining({
        headers: expect.objectContaining({ Authorization: "private-app-id-fixture" }),
        method: "GET",
        redirect: "manual",
      }),
    );
  });
  it.each(["ACTIVE", "EXPIRED", "UNKNOWN"])("status %s nunca confirma pagamento", (status) =>
    expect(parseWooviStatus(charge({ status }), tx).paid).toBe(false),
  );
  it.each([
    { value: 9699 },
    { correlationID: "foreign" },
    { transactionID: "foreign" },
    { discount: 100 },
  ])("valor e referência divergentes não alteram pedido %j", async (patch) => {
    const db = { from: vi.fn() },
      purchase = vi.fn();
    try {
      await confirmWooviOrder(
        db,
        order,
        parseWooviStatus(charge({ status: "COMPLETED", ...patch }), tx),
        purchase,
      );
    } catch {}
    expect(db.from).not.toHaveBeenCalled();
    expect(purchase).not.toHaveBeenCalled();
  });
  it("atualiza com todos os vínculos e só dispara tracking após salvar", async () => {
    let update: unknown;
    const filters: Record<string, unknown> = {};
    const q = {
      update: (p: unknown) => {
        update = p;
        return q;
      },
      eq: (k: string, v: unknown) => {
        filters[k] = v;
        return q;
      },
      select: vi.fn().mockResolvedValue({ data: [{ id: order.id }], error: null }),
    };
    const purchase = vi.fn(),
      result = parseWooviStatus(charge({ status: "COMPLETED" }), tx);
    expect(await confirmWooviOrder({ from: () => q }, order, result, purchase)).toBe(true);
    expect(filters).toEqual({
      id: order.id,
      store_id: order.store_id,
      transaction_id: tx,
      payment_provider: "woovi",
      payment_method: "pix",
      total: 97,
      total_amount_cents: 9700,
      status: "aguardando_pagamento",
    });
    expect(update).toMatchObject({ status: "pago", payment: { ...order.payment, status: "pago" } });
    expect(purchase).toHaveBeenCalledExactlyOnceWith(order.id);
    q.select.mockResolvedValueOnce({ data: [], error: null });
    purchase.mockClear();
    expect(await confirmWooviOrder({ from: () => q }, order, result, purchase)).toBe(false);
    expect(purchase).not.toHaveBeenCalled();
  });
  it.each(["cancelado", "reembolsado"])("preserva pedido %s", async (status) => {
    const db = { from: vi.fn() };
    expect(
      await confirmWooviOrder(
        db,
        { ...order, status },
        parseWooviStatus(charge({ status: "COMPLETED" }), tx),
        vi.fn(),
      ),
    ).toBe(false);
    expect(db.from).not.toHaveBeenCalled();
  });
});
describe("Woovi no catálogo e ativação existente", () => {
  it("integra apenas Pix, preserva gateways atuais e oculta a chave nos DTOs", () => {
    expect(gatewayMethods("woovi")).toEqual(["pix"]);
    expect(gatewayMethods("wappi")).toEqual(["pix", "card"]);
    expect(getProvider("woovi")).toBe(woovi);
    expect(providerSpec("woovi").singleEnvironment).not.toBe(true);
    expect(
      JSON.stringify(
        gatewaySettingsDto({
          provider: "woovi",
          environment: "production",
          secret_data: config.secrets,
          public_data: {},
        }),
      ),
    ).not.toContain(config.secrets["app_id"]);
  });
  it("ativação exige AppID, teste recente e mesma configuração", () => {
    const now = Date.now(),
      row = {
        provider: "woovi",
        environment: "production",
        secret_data: config.secrets,
        public_data: {},
        configuration_version: 2,
      },
      validation = {
        ok: true,
        configuration_version: 2,
        checked_at: new Date(now).toISOString(),
        reason: null,
      };
    expect(gatewayActivationBlock(row, validation, now)).toBeNull();
    expect(gatewayActivationBlock(row, null, now)).not.toBeNull();
    expect(gatewayActivationBlock({ ...row, secret_data: {} }, validation, now)).not.toBeNull();
    expect(
      gatewayActivationBlock(row, { ...validation, configuration_version: 1 }, now),
    ).not.toBeNull();
    expect(
      gatewayActivationBlock(
        row,
        { ...validation, checked_at: new Date(now - 86400000).toISOString() },
        now,
      ),
    ).not.toBeNull();
    expect(gatewayActivationBlock(row, validation, now, "card")).not.toBeNull();
  });
});
