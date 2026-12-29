import { expect, it, vi, afterEach } from "vitest";
import { deliver, payload } from "./dialog.server";
vi.mock("@/integrations/supabase/client.server", () => ({ supabaseAdmin: {} }));
const url =
  "https://dnpgrcriaqpcybhzikvh.supabase.co/functions/v1/webhook-checkout/universal/" +
  "a".repeat(36) +
  "?token=" +
  "b".repeat(64);
const data = payload(
  {
    order_number: "TEST",
    customer: { name: "Teste", email: "test@example.invalid", document: "private" },
    address: { cep: "12345-678" },
    quantity: 2,
    unit_price: 10,
    total: 25,
    product_snapshot: { title: "A", addon: { title: "B", price: 5 } },
  },
  "Loja",
);
afterEach(() => vi.unstubAllGlobals());
it("envia somente os dados de entrega e os itens da venda paga", async () => {
  const request = vi.fn().mockResolvedValue(Response.json({ success: true }));
  vi.stubGlobal("fetch", request);
  expect(data.products).toHaveLength(2);
  expect(data.status).toBe("paid");
  expect(JSON.stringify(data)).not.toContain("private");
  expect((await deliver(url, "test", data)).state).toBe("sent");
  expect(request.mock.calls[0]?.[1].headers.get("x-webhook-signature")).toMatch(/^[a-f0-9]{64}$/);
});
it("bloqueia recuperação e distingue sobrecarga de resposta perdida", async () => {
  const request = vi
    .fn()
    .mockResolvedValueOnce(new Response(null, { status: 429 }))
    .mockRejectedValueOnce(new Error());
  vi.stubGlobal("fetch", request);
  expect(
    (await deliver(url.replace("webhook-checkout", "webhook-recovery"), null, data)).state,
  ).toBe("failed");
  expect(request).not.toHaveBeenCalled();
  expect((await deliver(url, null, data)).state).toBe("retry");
  expect((await deliver(url, null, data)).state).toBe("uncertain");
});
