import { z } from "zod";
import { reconcileSnapshotPix } from "./pix-snapshot-confirm.server";

const approved = z.object({
  payment_type: z.string().regex(/^pix$/i),
  payment_id: z.uuid(),
  order_id: z.uuid(),
  seller_id: z.uuid(),
  status: z.literal("APPROVED"),
  amount: z.number().int().positive(),
  currency: z.literal("BRL").optional(),
  idempotency_key: z.uuid(),
  end_to_end_id: z.string().regex(/^E[A-Za-z0-9]{31}$/),
});
export async function handleGetnetWebhook(request: Request): Promise<Response> {
  const store = z.uuid().safeParse(new URL(request.url).searchParams.get("store_id"));
  if (!store.success) return new Response("invalid store", { status: 400 });
  if (Number(request.headers.get("content-length")) > 65536)
    return new Response(null, { status: 413 });
  const parsed = approved.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return new Response("ignored");
  const event = parsed.data;
  if (event.order_id !== event.idempotency_key) return new Response("ignored");
  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: order, error } = await supabaseAdmin
      .from("orders")
      .select(
        "id,store_id,total,total_amount_cents,status,transaction_id,payment_provider,payment_method,payment,paid_at",
      )
      .eq("store_id", store.data)
      .eq("id", event.order_id)
      .eq("payment_provider", "getnet")
      .eq("payment_method", "pix")
      .maybeSingle();
    if (error) throw new Error();
    if (!order || order.status !== "aguardando_pagamento") return new Response("ok");
    if (!order.transaction_id) return new Response("pending", { status: 503 });
    if (
      order.store_id !== store.data ||
      order.id !== event.order_id ||
      order.transaction_id !== event.payment_id ||
      order.total_amount_cents !== event.amount
    )
      return new Response("ignored");
    const { loadOrderPayment } = await import("./resolve.server");
    const settings = await loadOrderPayment(store.data, order);
    if (!settings || settings.secret_data["seller_id"] !== event.seller_id)
      return new Response("ignored");
    // Only the matching PIX_CONFIRM record fetched via OAuth authorizes the transition.
    const done = await reconcileSnapshotPix(
      "getnet",
      { ...order, store_id: store.data, total: Number(order.total) },
      settings,
      event.end_to_end_id,
    );
    return done ? new Response("ok") : new Response("pending", { status: 503 });
  } catch {
    return new Response("unavailable", { status: 503 });
  }
}
