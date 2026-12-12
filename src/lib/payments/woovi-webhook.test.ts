// @vitest-environment node
import { generateKeyPairSync, sign } from "node:crypto";
import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
const m = vi.hoisted(() => ({
  settings: {} as Record<string, any>,
  order: {} as Record<string, any>,
  load: vi.fn(),
  from: vi.fn(),
  purchase: vi.fn(),
  updates: 0,
}));
vi.mock("./resolve.server", () => ({
  loadStorePayment: m.load,
  toGatewayConfig: (s: Record<string, any>) => ({
    provider: s["provider"],
    environment: s["environment"],
    secrets: s["secret_data"],
    publicData: {},
  }),
}));
vi.mock("@/integrations/supabase/client.server", () => ({ supabaseAdmin: { from: m.from } }));
vi.mock("../meta.server", () => ({ sendPurchaseForOrder: m.purchase }));
import { handleWooviWebhook, verifyWooviSignature } from "./woovi-webhook.server";
const { publicKey, privateKey } = generateKeyPairSync("rsa", {
  modulusLength: 2048,
  publicKeyEncoding: { type: "spki", format: "pem" },
  privateKeyEncoding: { type: "pkcs8", format: "pem" },
});
const store = "55c8c869-b2dd-4320-b9c7-89640f5ff8e1",
  id = "6f968fc9-d3ed-4e7a-a052-841dd4a10732",
  tx = "abcd1234efgh5678",
  correlation = `woovi:${store}:${id}`;
const body = (patch: Record<string, unknown> = {}) => ({
  event: "OPENPIX:CHARGE_COMPLETED",
  charge: {
    transactionID: tx,
    correlationID: correlation,
    value: 9700,
    status: "COMPLETED",
    type: "DYNAMIC",
    ...patch,
  },
});
function request(payload: unknown, signature?: string, storeId = store) {
  const raw = typeof payload === "string" ? payload : JSON.stringify(payload);
  return new Request(`https://vivellar.example/api/public/webhooks/woovi?store_id=${storeId}`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-webhook-signature":
        signature ?? sign("RSA-SHA256", Buffer.from(raw), privateKey).toString("base64"),
    },
    body: raw,
  });
}
const fetcher = vi.fn();
beforeEach(() => {
  vi.clearAllMocks();
  m.updates = 0;
  m.settings = {
    store_id: store,
    provider: "woovi",
    environment: "production",
    configuration_version: 1,
    secret_data: { app_id: "private-app-id-fixture" },
  };
  m.order = {
    id,
    store_id: store,
    total: 97,
    total_amount_cents: 9700,
    status: "aguardando_pagamento",
    transaction_id: tx,
    payment_provider: "woovi",
    payment_method: "pix",
    paid_at: null,
    payment: {
      provider: "woovi",
      correlation_id: correlation,
      authenticated_creation: true,
      creation_order_id: id,
      creation_store_id: store,
      creation_transaction_id: tx,
      creation_amount_cents: 9700,
      creation_environment: "production",
      creation_configuration_version: 1,
    },
  };
  m.load.mockImplementation(async () => m.settings);
  fetcher.mockImplementation(async (url) =>
    String(url).endsWith("/public-keys")
      ? Response.json({ public_keys: [{ key: publicKey, is_current: true }] })
      : Response.json({ charge: body().charge }),
  );
  vi.stubGlobal("fetch", fetcher);
  m.from.mockImplementation(() => {
    let patch: Record<string, unknown> | null = null;
    const filters: Record<string, unknown> = {};
    const run = () => {
      const matches = Object.entries(filters).every(([k, v]) => m.order[k] === v);
      if (matches && patch) {
        Object.assign(m.order, patch);
        m.updates++;
      }
      return { data: matches ? [{ ...m.order }] : [], error: null };
    };
    const q = {
      select: () => q,
      eq: (k: string, v: unknown) => {
        filters[k] = v;
        return q;
      },
      update: (p: Record<string, unknown>) => {
        patch = p;
        return q;
      },
      maybeSingle: async () => ({ data: run().data[0] ?? null, error: null }),
      then: (resolve: (x: unknown) => unknown) => Promise.resolve(resolve(run())),
    };
    return q;
  });
});
afterEach(() => vi.unstubAllGlobals());
describe("Webhook Woovi assinado e reconfirmado", () => {
  it("verifica bytes originais e aceita todas as chaves publicadas na rotação", () => {
    const raw = Buffer.from('{ "value": 9700 }'),
      signature = sign("RSA-SHA256", raw, privateKey).toString("base64");
    expect(verifyWooviSignature(raw, signature, ["not-a-key", publicKey])).toBe(true);
    expect(verifyWooviSignature(Buffer.from('{"value":9700}'), signature, [publicKey])).toBe(false);
  });
  it("probe documentado responde sem acessar credenciais ou mudar pedido", async () => {
    const r = await handleWooviWebhook(
      request({ data_criacao: "2026-12-12T00:00:00Z", event: "OPENPIX:CHARGE_COMPLETED" }),
    );
    expect(r.status).toBe(200);
    expect(m.load).not.toHaveBeenCalled();
    expect(m.from).not.toHaveBeenCalled();
    expect(fetcher).not.toHaveBeenCalled();
  });
  it("sem assinatura não consulta o gateway nem acessa pedidos", async () => {
    const r = request(body());
    r.headers.delete("x-webhook-signature");
    expect((await handleWooviWebhook(r)).status).toBe(401);
    expect(m.load).not.toHaveBeenCalled();
    expect(m.from).not.toHaveBeenCalled();
  });
  it("assinatura inválida nunca consulta uma transação ou altera pedido", async () => {
    expect((await handleWooviWebhook(request(body(), "AAAA"))).status).toBe(401);
    expect(m.from).not.toHaveBeenCalled();
    expect(fetcher.mock.calls.every(([u]) => String(u).endsWith("/public-keys"))).toBe(true);
  });
  it("cobrança válida é consultada com AppID antes da confirmação e tracking", async () => {
    expect((await handleWooviWebhook(request(body()))).status).toBe(200);
    expect(m.load).toHaveBeenCalledWith(store, "woovi");
    expect(fetcher).toHaveBeenCalledWith(
      "https://api.woovi.com/api/v1/charge/" + tx,
      expect.objectContaining({
        headers: expect.objectContaining({ Authorization: "private-app-id-fixture" }),
        method: "GET",
      }),
    );
    expect(m.order["status"]).toBe("pago");
    expect(m.updates).toBe(1);
    expect(m.purchase).toHaveBeenCalledWith(id);
    expect((await handleWooviWebhook(request(body()))).status).toBe(200);
    expect(m.updates).toBe(1);
  });
  it("correlação de outra loja é rejeitada antes da leitura do pedido", async () => {
    expect(
      (await handleWooviWebhook(request(body({ correlationID: `woovi:other:${id}` })))).status,
    ).toBe(400);
    expect(m.from).not.toHaveBeenCalled();
    expect(m.purchase).not.toHaveBeenCalled();
  });
  it.each([{ creation_environment: "sandbox" }, { creation_configuration_version: 2 }])(
    "não consulta usando ambiente ou configuração alterados %j",
    async (patch) => {
      Object.assign(m.order["payment"], patch);
      expect((await handleWooviWebhook(request(body()))).status).toBe(409);
      expect(m.updates).toBe(0);
      expect(m.purchase).not.toHaveBeenCalled();
    },
  );
  it("pagamento não confirmado pela API pede nova entrega sem publicar evento", async () => {
    fetcher.mockImplementation(async (u) =>
      String(u).endsWith("/public-keys")
        ? Response.json({ public_keys: [{ key: publicKey }] })
        : Response.json({ charge: { ...body().charge, status: "ACTIVE" } }),
    );
    expect((await handleWooviWebhook(request(body()))).status).toBe(503);
    expect(m.updates).toBe(0);
    expect(m.purchase).not.toHaveBeenCalled();
  });
  it("valor divergente na API não confirma", async () => {
    fetcher.mockImplementation(async (u) =>
      String(u).endsWith("/public-keys")
        ? Response.json({ public_keys: [{ key: publicKey }] })
        : Response.json({ charge: { ...body().charge, value: 9600 } }),
    );
    expect((await handleWooviWebhook(request(body()))).status).toBe(400);
    expect(m.updates).toBe(0);
  });
  it("evento de teste administrativo sem pedido não gera venda nem tracking", async () => {
    const other = "5a4150c8-99cf-4692-8f2b-76246b50409e";
    expect(
      (await handleWooviWebhook(request(body({ correlationID: `woovi:${store}:${other}` }))))
        .status,
    ).toBe(200);
    expect(m.updates).toBe(0);
    expect(m.purchase).not.toHaveBeenCalled();
  });
  it("criação ainda não persistida não é reconhecida como processada", async () => {
    m.order["transaction_id"] = null;
    expect((await handleWooviWebhook(request(body()))).status).toBe(503);
    expect(m.updates).toBe(0);
  });
  it("payload grande é recusado antes do banco", async () => {
    const req = request("x".repeat(64001));
    expect((await handleWooviWebhook(req)).status).toBe(413);
    expect(m.load).not.toHaveBeenCalled();
  });
  it("erro no provedor mantém o pedido e solicita retry", async () => {
    fetcher.mockImplementation(async (u) =>
      String(u).endsWith("/public-keys")
        ? Response.json({ public_keys: [{ key: publicKey }] })
        : new Response(null, { status: 503 }),
    );
    expect((await handleWooviWebhook(request(body()))).status).toBe(503);
    expect(m.updates).toBe(0);
    expect(m.purchase).not.toHaveBeenCalled();
  });
});
