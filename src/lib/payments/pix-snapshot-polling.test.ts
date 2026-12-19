// @vitest-environment node
import { handleGetnetWebhook } from "./getnet-webhook.server";
import { beforeEach, describe, expect, it, vi } from "vitest";
const mocks = vi.hoisted(() => ({
  row: {} as Record<string, unknown>,
  settings: {} as Record<string, unknown>,
  from: vi.fn(),
  load: vi.fn(),
  status: vi.fn(),
  purchase: vi.fn(),
  updateCount: 0,
}));
vi.mock("@/integrations/supabase/client.server", () => ({ supabaseAdmin: { from: mocks.from } }));
vi.mock("./resolve.server", () => ({
  loadOrderPayment: mocks.load,
  toGatewayConfig: (row: unknown) => row,
}));
vi.mock("./providers.server", () => ({ getProvider: () => ({ getStatus: mocks.status }) }));
vi.mock("../meta.server", () => ({ sendPurchaseForOrder: mocks.purchase }));
import { handleIronpayWebhook } from "./ironpay-webhook.server";
import { checkOrderPaymentStatus } from "./order-status.server";

beforeEach(() => {
  vi.clearAllMocks();
  mocks.updateCount = 0;
  mocks.row = {
    id: "order-fixture",
    order_number: "MOCK-1234",
    status: "aguardando_pagamento",
    store_id: "store-fixture",
    transaction_id: "f47ac10b-58cc-4372-a567-0e02b2c3d479",
    payment: {
      provider: "ironpay",
      method: "pix",
      authenticated_creation: true,
      creation_order_id: "order-fixture",
      creation_store_id: "store-fixture",
      creation_transaction_id: "f47ac10b-58cc-4372-a567-0e02b2c3d479",
      creation_amount_cents: 1234,
      creation_environment: "production",
      creation_configuration_version: 1,
    },
    paid_at: null,
    payment_provider: "ironpay",
    payment_method: "pix",
    total: 12.34,
    total_amount_cents: 1234,
  };
  mocks.settings = {
    store_id: "store-fixture",
    provider: "ironpay",
    environment: "production",
    configuration_version: 1,
    enabled: false,
    secret_data: { public_key: "private-fixture", secret_key: "private-fixture" },
    public_data: {},
  };
  mocks.load.mockImplementation(async () => mocks.settings);
  mocks.status.mockResolvedValue({
    paid: true,
    status: "paid",
    transaction_id: "f47ac10b-58cc-4372-a567-0e02b2c3d479",
    payment_method: "pix",
    amount_cents: 1234,
  });
  mocks.from.mockImplementation(() => {
    let update: Record<string, unknown> | null = null;
    const filters: Record<string, unknown> = {};
    const q = {
      select: () => q,
      eq: (k: string, v: unknown) => {
        filters[k] = v;
        return q;
      },
      maybeSingle: async () => ({ data: { ...mocks.row }, error: null }),
      update: (patch: Record<string, unknown>) => {
        update = patch;
        return q;
      },
      then: (resolve: (value: unknown) => unknown) => {
        const matches = Object.entries(filters).every(([k, v]) => mocks.row[k] === v);
        if (matches && update) {
          Object.assign(mocks.row, update);
          mocks.updateCount++;
        }
        return Promise.resolve(
          resolve({ data: matches ? [{ id: mocks.row["id"] }] : [], error: null }),
        );
      },
    };
    return q;
  });
});
describe("Polling IronPay usa associação histórica e tracking existente", () => {
  it.each([{ amount_cents: 1235 }, { transaction_id: "foreign" }, { payment_method: "card" }])(
    "divergência na consulta não muda status nem tracking %j",
    async (patch) => {
      mocks.status.mockResolvedValue({
        paid: true,
        status: "paid",
        transaction_id: "f47ac10b-58cc-4372-a567-0e02b2c3d479",
        payment_method: "pix",
        amount_cents: 1234,
        ...patch,
      });
      expect((await checkOrderPaymentStatus("MOCK-1234")).status).toBe("aguardando_pagamento");
      expect(mocks.updateCount).toBe(0);
      expect(mocks.purchase).not.toHaveBeenCalled();
    },
  );
  it("POST ambíguo sem hash não consulta nem vincula rótulo não exclusivo", async () => {
    mocks.row["transaction_id"] = null;
    expect((await checkOrderPaymentStatus("MOCK-1234")).status).toBe("aguardando_pagamento");
    expect(mocks.status).not.toHaveBeenCalled();
    expect(mocks.purchase).not.toHaveBeenCalled();
  });
  it("consulta o gateway original mesmo desabilitado e salva pagamento autenticado", async () => {
    expect(await checkOrderPaymentStatus("MOCK-1234")).toMatchObject({
      found: true,
      status: "pago",
    });
    expect(mocks.load).toHaveBeenCalledWith(
      "store-fixture",
      expect.objectContaining({ payment_provider: "ironpay" }),
    );
    expect(mocks.status).toHaveBeenCalledExactlyOnceWith(
      mocks.settings,
      "f47ac10b-58cc-4372-a567-0e02b2c3d479",
    );
    expect(mocks.row["status"]).toBe("pago");
    expect(mocks.updateCount).toBe(1);
    expect(mocks.purchase).toHaveBeenCalledExactlyOnceWith("order-fixture");
    expect((await checkOrderPaymentStatus("MOCK-1234")).status).toBe("pago");
    expect(mocks.updateCount).toBe(1);
  });
  it("snapshot divergente impede até a consulta pública e o tracking", async () => {
    mocks.row["total_amount_cents"] = 1200;
    expect((await checkOrderPaymentStatus("MOCK-1234")).status).toBe("aguardando_pagamento");
    expect(mocks.status).not.toHaveBeenCalled();
    expect(mocks.updateCount).toBe(0);
    expect(mocks.purchase).not.toHaveBeenCalled();
  });
  it("hash não persistido por criação autenticada não pode ser consultado", async () => {
    mocks.row["payment"] = { provider: "ironpay", method: "pix" };
    expect((await checkOrderPaymentStatus("MOCK-1234")).status).toBe("aguardando_pagamento");
    expect(mocks.status).not.toHaveBeenCalled();
  });
  it.each([
    { store_id: "other-store" },
    { provider: "freepay" },
    { environment: "sandbox" },
    { configuration_version: 2 },
  ])("configuração de outra loja/provedor não é consultada: %j", async (patch) => {
    Object.assign(mocks.settings, patch);
    expect((await checkOrderPaymentStatus("MOCK-1234")).status).toBe("aguardando_pagamento");
    expect(mocks.status).not.toHaveBeenCalled();
    expect(mocks.updateCount).toBe(0);
  });
  it("falha de rede não confirma nem cobra", async () => {
    mocks.status.mockRejectedValue(new Error("private-fixture"));
    expect((await checkOrderPaymentStatus("MOCK-1234")).status).toBe("aguardando_pagamento");
    expect(mocks.updateCount).toBe(0);
    expect(mocks.purchase).not.toHaveBeenCalled();
  });
});

describe("Notificação IronPay", () => {
  const store = "eda7fb2e-72c7-483c-93a0-8bb7ecf9c4f8";
  const order = "b34b25ab-ade5-4fb6-9b37-e815d76069a8";
  beforeEach(() => {
    mocks.row["id"] = order;
    mocks.row["store_id"] = store;
    mocks.settings["store_id"] = store;
    Object.assign(mocks.row["payment"] as object, {
      creation_order_id: order,
      creation_store_id: store,
    });
  });
  const notify = (patch: Record<string, unknown> = {}) =>
    handleIronpayWebhook(
      new Request(
        "https://store.example/api/public/webhooks/ironpay?store_id=" +
          store +
          "&order_id=" +
          order,
        {
          method: "POST",
          body: JSON.stringify({
            transaction_hash: mocks.row["transaction_id"],
            status: "paid",
            payment_method: "pix",
            amount: 1234,
            ...patch,
          }),
        },
      ),
    );
  it("reconsulta o gateway e registra a compra uma única vez mesmo com repetição", async () => {
    expect((await notify()).status).toBe(200);
    expect((await notify()).status).toBe(200);
    expect(mocks.status).toHaveBeenCalledTimes(1);
    expect(mocks.purchase).toHaveBeenCalledExactlyOnceWith(order);
    expect(mocks.updateCount).toBe(1);
  });
  it("aviso isolado não comprova o pagamento", async () => {
    mocks.status.mockResolvedValueOnce({ status: "pending", paid: false });
    expect((await notify()).status).toBe(503);
    expect(mocks.updateCount).toBe(0);
    expect(mocks.purchase).not.toHaveBeenCalled();
  });
  it.each([
    { amount: 2 },
    { transaction_hash: "other" },
    { payment_method: "card" },
    { status: "pending" },
  ])("descarta evento divergente %j", async (patch) => {
    await notify(patch);
    expect(mocks.status).not.toHaveBeenCalled();
    expect(mocks.updateCount).toBe(0);
  });
  it("não duplica a compra se o checkout também estiver consultando", async () => {
    await Promise.all([notify(), checkOrderPaymentStatus("MOCK-1234")]);
    expect(mocks.purchase).toHaveBeenCalledTimes(1);
    expect(mocks.updateCount).toBe(1);
  });
});

describe("Callback de pagamento Pix da Getnet", () => {
  const store = "eda7fb2e-72c7-483c-93a0-8bb7ecf9c4f8";
  const order = "b34b25ab-ade5-4fb6-9b37-e815d76069a8";
  const seller = "5c42af6b-bff7-47e2-9a95-fbe15a5df2a5";
  const e2e = "E" + "1".repeat(31);
  beforeEach(() => {
    Object.assign(mocks.row, { id: order, store_id: store, payment_provider: "getnet" });
    Object.assign(mocks.row["payment"] as object, {
      provider: "getnet",
      creation_order_id: order,
      creation_store_id: store,
    });
    Object.assign(mocks.settings, {
      store_id: store,
      provider: "getnet",
      secret_data: { seller_id: seller },
    });
    mocks.status.mockResolvedValue({
      status: "paid",
      paid: true,
      transaction_id: mocks.row["transaction_id"],
      payment_method: "pix",
      amount_cents: 1234,
      metadata: { order_id: order },
      e2e,
    });
  });
  function notify(patch: Record<string, unknown> = {}) {
    return handleGetnetWebhook(
      new Request("https://store.example/api/public/webhooks/getnet?store_id=" + store, {
        method: "POST",
        body: JSON.stringify({
          payment_type: "pix",
          status: "APPROVED",
          payment_id: mocks.row["transaction_id"],
          amount: 1234,
          seller_id: seller,
          order_id: order,
          idempotency_key: order,
          end_to_end_id: e2e,
          ...patch,
        }),
      }),
    );
  }
  it("confirma somente no servidor, com trava e rastreamento único", async () => {
    await Promise.all([notify(), checkOrderPaymentStatus("MOCK-1234")]);
    await notify();
    expect(mocks.updateCount).toBe(1);
    expect(mocks.row["e2e"]).toBe(e2e);
    expect(mocks.purchase).toHaveBeenCalledExactlyOnceWith(order);
    expect(mocks.status).toHaveBeenCalledWith(mocks.settings, mocks.row["transaction_id"], {
      external_id: order,
    });
  });
  it.each([
    { amount: 1 },
    { status: "WAITING" },
    { payment_id: store },
    { seller_id: store },
    { order_id: store },
    { end_to_end_id: "E" + "2".repeat(31) },
  ])("descarta evento divergente %j", async (patch) => {
    await notify(patch);
    expect(mocks.updateCount).toBe(0);
    expect(mocks.purchase).not.toHaveBeenCalled();
  });
  it("o corpo da notificação não comprova o pagamento", async () => {
    mocks.status.mockResolvedValueOnce({ paid: false, status: "pending" });
    expect((await notify()).status).toBe(503);
    expect(mocks.updateCount).toBe(0);
  });
});
