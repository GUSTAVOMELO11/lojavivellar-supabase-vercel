// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";
const state = vi.hoisted(() => {
  process.env['MAGNUS_API_ENDPOINT'] = 'https://magnus.example.test/api-external';
  return { status: "pago", paidAt: '2026-12-09T12:01:00Z', activatedAt: null as string | null, claimed: false, post: vi.fn(), shipments: vi.fn(), writeError: false };
});
vi.mock(import("@/integrations/supabase/client.server"), () => ({ supabaseAdmin: { from: (table: string) => {
  let claiming = false;
  const q = {
    select: () => q, eq: () => q,
    upsert: () => { claiming = true; return q; },
    update: (values: unknown) => { state.shipments(values); return q; },
    maybeSingle: async () => {
      if (table === "orders") return { data: { id: "order", store_id: "store", status: state.status, paid_at: state.paidAt, order_number: "N1", quantity: 1, unit_price: 100, total: 100, customer: { email: "cliente@example.com", name: "Cliente" }, address: {}, product_snapshot: { title: "Produto" } } };
      if (table === "store_magnus_settings") return { data: { enabled: true, api_token: "test-only", activated_at: state.activatedAt } };
      if (claiming && !state.claimed) { state.claimed = true; return { data: { id: "shipment" } }; }
      return { data: null };
    },
    then: (resolve: (value: unknown) => unknown) => { const run = async () => ({ ...(await q.maybeSingle()), error: state.writeError ? { message: 'private-database-detail' } : null }); return run().then(resolve); },
  };
  return q;
} } } as unknown as typeof import('@/integrations/supabase/client.server')));
import { syncMagnusOrder } from "./magnus.server";
beforeEach(() => { state.status = "pago"; state.claimed = false; state.activatedAt = null; state.paidAt = '2026-12-09T12:01:00Z'; state.writeError = false; vi.clearAllMocks(); });
describe("Magnus na confirmação compartilhada", () => {
  it("confirmações repetidas criam um único envio com e-mail do checkout", async () => {
    state.post.mockImplementation(async () => new Response(JSON.stringify({ success: true, codigo_rastreio: "BR1" }), { status: 201 }));
    vi.stubGlobal("fetch", state.post);
    try {
      await Promise.all([1, 2, 3].map(() => syncMagnusOrder("order")));
      const sends = state.post.mock.calls.filter(([url, init]) => String(url).includes("api-external") && init?.method === "POST");
      expect(sends).toHaveLength(1);
      expect(JSON.parse(sends[0]?.[1].body).customer.email).toBe("cliente@example.com");
      expect(state.shipments).toHaveBeenCalledWith(expect.objectContaining({ send_status: "enviado", tracking_code: "BR1" }));
    } finally { vi.unstubAllGlobals(); }
  });
  it("pedido aguardando pagamento nunca é enviado", async () => {
    state.status = "aguardando_pagamento";
    vi.stubGlobal("fetch", state.post);
    try { await syncMagnusOrder("order"); expect(state.post).not.toHaveBeenCalled(); }
    finally { vi.unstubAllGlobals(); }
  });
  it('does not automatically backfill payments from before activation', async () => {
    state.activatedAt = '2026-12-09T12:02:00Z';
    vi.stubGlobal('fetch', state.post);
    try { const r = await syncMagnusOrder('order'); expect(r.ok).toBe(false); expect(state.post).not.toHaveBeenCalled(); expect(state.claimed).toBe(false); }
    finally { vi.unstubAllGlobals(); }
  });
  it('sends payments confirmed after activation', async () => {
    state.activatedAt = '2026-12-09T12:00:00Z';
    state.post.mockResolvedValue(new Response('{"success":true,"codigo_rastreio":"BR123"}', { status: 201 }));
    vi.stubGlobal('fetch', state.post);
    try { expect((await syncMagnusOrder('order')).ok).toBe(true); expect(state.post).toHaveBeenCalledTimes(1); }
    finally { vi.unstubAllGlobals(); }
  });
  it('never releases an ambiguous request for another automatic POST', async () => {
    state.post.mockRejectedValue(new Error('private-token-must-not-be-logged'));
    vi.stubGlobal('fetch', state.post);
    try { await syncMagnusOrder('order'); await syncMagnusOrder('order'); expect(state.post).toHaveBeenCalledTimes(1); expect(state.shipments).toHaveBeenCalledWith(expect.objectContaining({ send_status: 'incerto' })); }
    finally { vi.unstubAllGlobals(); }
  });
  it('does not claim success or resend when local persistence fails after the vendor accepted it', async () => {
    state.writeError = true;
    state.post.mockResolvedValue(new Response('{"success":true,"codigo_rastreio":"BR123"}', { status: 201 }));
    vi.stubGlobal('fetch', state.post);
    try { const r=await syncMagnusOrder('order'); expect(r.ok).toBe(false); expect(r.message).not.toContain('private-database-detail'); await syncMagnusOrder('order'); expect(state.post).toHaveBeenCalledTimes(1); }
    finally { vi.unstubAllGlobals(); }
  });
});
