// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import { gatewayMethods } from "./activation";
import { gatewaySettingsDto } from "./gateway-settings";
import { getProvider, type GatewayConfig, type PixChargeInput } from "./providers.server";
import { ironpay, ironpayCallback } from "./ironpay.server";

const secrets = {
  api_token: "private+fixture&secret",
  product_hash: "product01",
  offer_hash: "offer01",
};
const config: GatewayConfig = {
  provider: "ironpay",
  environment: "production",
  secrets,
  publicData: {},
};
const input: PixChargeInput = {
  amount: 105.32,
  amountCents: 10532,
  description: "Carrinho",
  orderNumber: "TESTE-01",
  customer: {
    name: "Ana Silva",
    email: "ana@example.com",
    document: "529.982.247-25",
    phone: "+55 (11) 99999-9999",
  },
  items: [{ quantity: 2, title: "Item", unit_price: 5000, tangible: true }],
  shipping: {
    fee: 532,
    address: {
      street: "Rua A",
      street_number: "20",
      complement: "",
      neighborhood: "Centro",
      city: "São Paulo",
      state: "SP",
      country: "BR",
      zip_code: "01001-000",
    },
  },
  metadata: { utm_campaign: "Natal", other: "unknown" },
  postbackUrl: "https://store.example/api/public/webhooks/ironpay?store_id=fixture",
};
const tx = { hash: "hash123", amount: 10532, payment_method: "pix" };
const response = {
  ...tx,
  payment_status: "pending",
  pix: { pix_qr_code: "00020101021226830014BR.GOV.BCB.PIX-fixture" },
};
function stub(body: unknown, status = 200) {
  const fn = vi.fn().mockResolvedValue(Response.json(body, { status }));
  vi.stubGlobal("fetch", fn);
  return fn;
}
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});
describe("IronPay Pix", () => {
  it("mantém as três credenciais privadas e não oferece cartão", () => {
    expect(getProvider("ironpay")).toBe(ironpay);
    expect(gatewayMethods("ironpay")).toEqual(["pix"]);
    const dto = gatewaySettingsDto({ ...config, public_data: {}, secret_data: secrets });
    expect(dto.configured).toBe(true);
    for (const value of Object.values(secrets)) expect(JSON.stringify(dto)).not.toContain(value);
  });
  it("testa por GET ao produto, sem transação", async () => {
    const fn = stub({ success: true, data: { hash: secrets.product_hash } });
    expect(await ironpay.testConnection(config)).toEqual({ ok: true });
    expect(fn).toHaveBeenCalledExactlyOnceWith(
      "https://api.ironpayapp.com.br/api/public/v1/products/product01?api_token=private%2Bfixture%26secret",
      expect.objectContaining({ method: "GET", redirect: "manual" }),
    );
  });
  it.each([{ hash: "other" }, { hash: "product01", offers: [{ hash: "foreign" }] }])(
    "recusa associação incorreta %j",
    async (data) => {
      stub({ success: true, data });
      expect((await ironpay.testConnection(config)).ok).toBe(false);
    },
  );
  it("envia total líquido do pedido uma única vez incluindo o frete e monta o QR localmente", async () => {
    const fn = stub(response, 201);
    const charge = await ironpay.createPix(config, input);
    expect(charge).toMatchObject({
      ok: true,
      transaction_id: tx.hash,
      amount_cents: 10532,
      copy_paste: response.pix.pix_qr_code,
      qr_code: expect.stringMatching(/^data:image\/png;base64,/),
    });
    expect(fn).toHaveBeenCalledTimes(1);
    const [url, options] = fn.mock.calls[0]!;
    expect(new URL(url).pathname).toBe("/api/public/v1/transactions");
    expect(options).toMatchObject({ method: "POST", redirect: "manual" });
    expect(JSON.parse(options.body)).toMatchObject({
      amount: 10532,
      installments: 1,
      payment_method: "pix",
      offer_hash: "offer01",
      cart: [
        { quantity: 1, price: 10532, title: "2x Item", product_hash: "product01", tangible: true },
      ],
      tracking: { utm_campaign: "Natal" },
      customer: { document: "52998224725", phone_number: "11999999999", zip_code: "01001000" },
      postback_url: input.postbackUrl,
    });
    expect(options.body).not.toContain("unknown");
    expect(options.body).not.toContain(secrets.api_token);
  });
  it.each([
    { amount: 10533 },
    { payment_method: "card" },
    { pix: { pix_qr_code: "https://invalid.example" } },
    { payment_status: "canceled" },
    { offer: { hash: "other" } },
    { amount_total: 10533 },
  ])("bloqueia nova tentativa após POST inconclusivo %j", async (patch) => {
    stub({ ...response, ...patch });
    expect(await ironpay.createPix(config, input)).toMatchObject({ ok: false, uncertain: true });
  });
  it("não reenvia nem divulga o token em falhas de rede", async () => {
    const fn = vi.fn().mockRejectedValue(new Error(secrets.api_token));
    vi.stubGlobal("fetch", fn);
    const charge = await ironpay.createPix(config, input);
    expect(charge).toMatchObject({ ok: false, uncertain: true });
    expect(JSON.stringify(charge)).not.toContain(secrets.api_token);
    expect(fn).toHaveBeenCalledTimes(1);
    await expect(ironpay.getStatus(config, "abc")).rejects.toThrow("Não foi possível confirmar");
  });
  it("rejeita token ausente, identificador inválido ou ambiente de teste antes da rede", async () => {
    const fn = stub({});
    expect((await ironpay.testConnection({ ...config, secrets: {} })).ok).toBe(false);
    expect((await ironpay.createPix({ ...config, environment: "sandbox" }, input)).ok).toBe(false);
    await expect(ironpay.getStatus(config, "../other")).rejects.toThrow();
    expect(fn).not.toHaveBeenCalled();
  });
  it.each(["paid", "pending", "canceled", "refunded", "unknown"])(
    "somente paid confirma %s",
    async (status) => {
      const fn = stub({ success: true, data: { ...tx, status } });
      expect(await ironpay.getStatus(config, tx.hash)).toMatchObject({
        paid: status === "paid",
        transaction_id: tx.hash,
        amount_cents: tx.amount,
        payment_method: "pix",
      });
      expect(fn).toHaveBeenCalledWith(
        expect.stringContaining("/transactions/hash123?api_token="),
        expect.objectContaining({ method: "GET", redirect: "manual" }),
      );
    },
  );
  it.each([
    { hash: "other" },
    { amount: 1.2 },
    { payment_method: "credit_card" },
    { payment_status: "pending" },
  ])("não aceita consulta divergente %j", async (patch) => {
    stub({ success: true, data: { ...tx, status: "paid", ...patch } });
    await expect(ironpay.getStatus(config, tx.hash)).rejects.toThrow();
  });
  it("ignora o Host não confiável e usa o domínio configurado", () => {
    vi.stubEnv("PUBLIC_SITE_URL", "https://site.example");
    expect(ironpayCallback("s", "o", "https://other.example")).toBe(
      "https://site.example/api/public/webhooks/ironpay?store_id=s&order_id=o",
    );
  });
});
