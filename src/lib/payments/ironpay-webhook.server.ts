import { z } from "zod";
import { ironHash } from "./ironpay.server";
import { reconcileSnapshotPix } from "./pix-snapshot-confirm.server";

const notification = z.object({
  transaction_hash: ironHash.optional(),
  hash: ironHash.optional(),
  status: z.string().optional(),
  payment_status: z.string().optional(),
  payment_method: z.literal("pix"),
  amount: z.number().int().positive(),
});

// Treat the unsigned notification as a hint only. Never trust it as proof of payment.
export async function handleIronpayWebhook(request: Request): Promise<Response> {
  const query = new URL(request.url).searchParams;
  const store = z.uuid().safeParse(query.get("store_id"));
  const orderId = z.uuid().nullable().safeParse(query.get("order_id"));
  if (!store.success || !orderId.success) return new Response("invalid reference", { status: 400 });
  if (Number(request.headers.get("content-length")) > 65536)
    return new Response(null, { status: 413 });
  const parsed = notification.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return new Response("invalid notification", { status: 400 });
  const event = parsed.data;
  const hash = event.transaction_hash ?? event.hash;
  if (!hash || (event.transaction_hash && event.hash && event.hash !== hash))
    return new Response("invalid hash", { status: 400 });
  if ((event.payment_status ?? event.status) !== "paid") return new Response("ok");
  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const lookup = supabaseAdmin
      .from("orders")
      .select(
        "id,store_id,total,total_amount_cents,status,transaction_id,payment_provider,payment_method,payment,paid_at",
      )
      .eq("store_id", store.data)
      .eq("payment_provider", "ironpay")
      .eq("payment_method", "pix");
    const { data: order, error } = await (
      orderId.data ? lookup.eq("id", orderId.data) : lookup.eq("transaction_id", hash)
    ).maybeSingle();
    if (error) throw new Error();
    if (!order || order.status !== "aguardando_pagamento") return new Response("ok");
    if (!order.transaction_id) return new Response("pending", { status: 503 });
    if (
      order.transaction_id !== hash ||
      order.total_amount_cents !== event.amount ||
      order.store_id !== store.data
    )
      return new Response("ok");
    const { loadOrderPayment } = await import("./resolve.server");
    const settings = await loadOrderPayment(store.data, order);
    if (
      !settings ||
      !(await reconcileSnapshotPix(
        "ironpay",
        { ...order, store_id: store.data, total: Number(order.total) },
        settings,
      ))
    )
      return new Response("pending", { status: 503 });
    return new Response("ok");
  } catch {
    return new Response("unavailable", { status: 503 });
  }
}
