import { expect, it, vi, afterEach } from "vitest";
import { deliver, payload } from "./xcode.server";
vi.mock("@/integrations/supabase/client.server", () => ({ supabaseAdmin: {} }));
const url = "https://xcodetracking.com/api/webhook?token=" + "a".repeat(40);
const data = payload({
  order_number: "TEST",
  customer: {
    name: "Teste",
    email: "test@example.invalid",
    phone: "(11) 99999-0000",
    document: "private",
  },
  address: { cep: "12345-678" },
  quantity: 2,
  unit_price: 10,
  total: 25,
  product_snapshot: { title: "A", addon: { title: "B", price: 5 } },
});
afterEach(() => vi.unstubAllGlobals());
it("envia venda paga com os itens e sem Pix ou CPF", async () => {
  const request = vi.fn().mockResolvedValue(Response.json({ success: true }));
  vi.stubGlobal("fetch", request);
  expect(data).toMatchObject({
    payment_status: "paid",
    amount: "25.00",
    customer_phone: "5511999990000",
    product: "2x A | 1x B",
  });
  expect(data).not.toHaveProperty("payment_url");
  expect(data).not.toHaveProperty("customer_document");
  expect((await deliver(url, data)).state).toBe("sent");
});
it("bloqueia pendentes e destinos incorretos", async () => {
  const request = vi.fn();
  vi.stubGlobal("fetch", request);
  await deliver(url, { ...data, payment_status: "pending" });
  await deliver(url.replace(".com", ".com.invalid"), data);
  expect(request).not.toHaveBeenCalled();
});
