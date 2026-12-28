import { afterEach, describe, expect, it, vi } from "vitest";
import { fluxpay } from "./fluxpay.server";
import type { GatewayConfig } from "./providers.server";

const orderId = "12345678-1234-4123-8123-123456789abc";
const pixId = "b".repeat(32);
const config: GatewayConfig = {
  provider: "fluxpay", environment: "production", publicData: {},
  secrets: { public_key: "pk_live_" + "a".repeat(32), secret_key: "sk_live_" + "c".repeat(64) },
};
const payment = {
  company_id: "d".repeat(32), checkout_id: "primary", order_id: orderId, pix_id: pixId,
  currency: "BRL", amount: 1010, status: "pending",
  expires_at: new Date(Date.now() + 600_000).toISOString(), pix_copy_paste: "000201" + "7".repeat(40),
};
const input = {
  orderNumber: "ORDER", amount: 10.1, amountCents: 1010, description: "Teste",
  customer: { name: "Cliente teste", email: "test@example.invalid", document: "fixture" },
  metadata: { order_id: orderId },
};

afterEach(() => vi.unstubAllGlobals());

describe("FluxPay Pix", () => {
  it("envia apenas a referência e o valor para gerar o Pix", async () => {
    const fetch = vi.fn().mockResolvedValue(Response.json(payment));
    vi.stubGlobal("fetch", fetch);
    expect(await fluxpay.createPix(config, input)).toMatchObject({ ok: true, transaction_id: pixId, amount_cents: 1010 });
    expect(fetch).toHaveBeenCalledExactlyOnceWith("https://gateway-pix-six.vercel.app/api/v1/pix", expect.objectContaining({
      method: "POST", body: JSON.stringify({ order_id: orderId, amount: 1010 }), redirect: "manual",
    }));
  });

  it.each([{ amount: 1011 }, { order_id: "another" }, { currency: "USD" }])("retém emissão divergente %j", async (wrong) => {
    const fetch = vi.fn().mockResolvedValue(Response.json({ ...payment, ...wrong }));
    vi.stubGlobal("fetch", fetch);
    expect(await fluxpay.createPix(config, input)).toMatchObject({ ok: false, uncertain: true });
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("consulta por referência e exige o ID e a data de confirmação", async () => {
    const paid = { ...payment, status: "paid", paid_at: new Date().toISOString() };
    const fetch = vi.fn()
      .mockResolvedValueOnce(Response.json({ ...paid, pix_id: "a".repeat(32) }))
      .mockResolvedValueOnce(Response.json(paid));
    vi.stubGlobal("fetch", fetch);
    const context = { external_id: orderId };
    await expect(fluxpay.getStatus(config, pixId, context)).rejects.toThrow();
    await expect(fluxpay.getStatus(config, pixId, context)).resolves.toMatchObject({
      transaction_id: pixId, status: "paid", paid: true, amount_cents: 1010, paid_at: paid.paid_at,
    });
    expect(fetch.mock.calls[1]?.[0]).toBe("https://gateway-pix-six.vercel.app/api/v1/pix/" + orderId);
  });
});

it("recupera o Pix reservado após perda da resposta, sem repetir o POST", async () => {
  const fetch = vi.fn().mockRejectedValueOnce(new Error("timeout")).mockResolvedValueOnce(Response.json(payment));
  vi.stubGlobal("fetch", fetch);
  expect(await fluxpay.createPix(config, input)).toMatchObject({ ok: true, transaction_id: pixId });
  expect(fetch.mock.calls.map(call => call[1].method)).toEqual(["POST", "GET"]);
  expect(fetch.mock.calls[1]?.[0]).toContain("/pix/" + orderId);
});

it("repete a mesma referência se a reserva não chegou ao gateway", async () => {
  const fetch = vi.fn().mockResolvedValueOnce(new Response(null, { status: 503 }))
    .mockResolvedValueOnce(Response.json({error:"not_found"}, { status: 404 }))
    .mockResolvedValueOnce(Response.json(payment));
  vi.stubGlobal("fetch", fetch);
  expect(await fluxpay.createPix(config, input)).toMatchObject({ok:true});
  expect(fetch.mock.calls[2]?.[1].body).toEqual(fetch.mock.calls[0]?.[1].body);
});

it("libera outra tentativa somente para recusa do próprio pedido sem QR", async () => {
  const denied = { ...payment, status: "rejected", pix_copy_paste: undefined };
  const fetch = vi.fn().mockResolvedValueOnce(Response.json(denied))
    .mockResolvedValueOnce(Response.json({ ...denied, amount: 1 }))
    .mockResolvedValueOnce(Response.json({ ...payment, status: "rejected" }));
  vi.stubGlobal("fetch", fetch);
  const result = await fluxpay.createPix(config, input);
  expect(result.ok).toBe(false);
  expect(result).not.toHaveProperty("uncertain");
  expect(await fluxpay.createPix(config, input)).toMatchObject({ uncertain: true });
  expect(await fluxpay.createPix(config, input)).toMatchObject({ uncertain: true });
});
