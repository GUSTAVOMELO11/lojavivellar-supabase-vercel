import { createHmac } from "node:crypto";
import { orderProductLines } from "./order-extras";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

export const webhookPattern =
  /^https:\/\/dnpgrcriaqpcybhzikvh\.supabase\.co\/functions\/v1\/webhook-checkout\/universal\/[a-f0-9-]{36}\?token=[a-zA-Z0-9_-]{32,256}$/;
export const dialogDb = supabaseAdmin as unknown as import("@supabase/supabase-js").SupabaseClient;

type Order = Parameters<typeof orderProductLines>[0] & {
  order_number: string;
  total: number;
  customer: { name: string; email: string; phone?: string; document?: string };
  address: {
    street?: string;
    number?: string;
    complement?: string;
    district?: string;
    city?: string;
    state?: string;
    cep?: string;
  };
};
export function payload(order: Order, store: string) {
  const { customer, address } = order;
  return {
    order_id: order.order_number,
    status: "paid",
    store_name: store,
    amount: Number(order.total),
    customer: {
      name: customer.name,
      email: customer.email,
      phone: customer.phone?.replace(/\D/g, ""),
    },
    address: {
      street: [address.street, address.number, address.complement, address.district]
        .filter(Boolean)
        .join(", "),
      city: address.city,
      state: address.state,
      zip: address.cep?.replace(/\D/g, ""),
    },
    products: orderProductLines(order).map((item) => ({
      name: item.title,
      quantity: item.quantity,
      price: Number(item.unit_price),
    })),
  };
}

export async function deliver(url: string, key: string | null, data: ReturnType<typeof payload>) {
  if (!webhookPattern.test(url) || !data.customer.email)
    return { state: "failed", http_status: null };
  const body = JSON.stringify(data);
  const headers = new Headers({
    "Content-Type": "application/json",
    "Idempotency-Key": data.order_id,
  });
  if (key) headers.set("x-webhook-signature", createHmac("sha256", key).update(body).digest("hex"));
  try {
    const response = await fetch(url, {
      method: "POST",
      headers,
      body,
      redirect: "manual",
      signal: AbortSignal.timeout(12000),
    });
    const result = await response.json().catch(() => null);
    if (response.ok && result?.success !== false && !result?.error)
      return { state: "sent", http_status: response.status };
    const retry = response.status === 429 || response.status === 503;
    return {
      state: retry ? "retry" : response.status >= 500 ? "uncertain" : "failed",
      http_status: response.status,
    };
  } catch {
    return { state: "uncertain", http_status: null };
  }
}

export async function dispatch(ticket: string) {
  const db = dialogDb;
  const { data: job } = await db
    .from("dialog_jobs")
    .update({ state: "sending", ticket: null })
    .eq("ticket", ticket)
    .gt("due_at", new Date().toISOString())
    .select("*")
    .maybeSingle();
  if (!job) return false;
  const [config, sale, store] = await Promise.all([
    db
      .from("dialog_settings")
      .select("*")
      .eq("store_id", job.store_id)
      .eq("enabled", true)
      .maybeSingle(),
    db
      .from("orders")
      .select("order_number,total,customer,address,quantity,unit_price,product_snapshot,paid_at")
      .eq("id", job.order_id)
      .eq("store_id", job.store_id)
      .eq("status", "pago")
      .maybeSingle(),
    db.from("store_settings").select("name").eq("id", job.store_id).single(),
  ]);
  const attempts = job.attempts + 1;
  const settings = config.data;
  const order = sale.data;
  const result =
    config.error || sale.error || store.error
      ? { state: "retry", http_status: null }
      : settings && order && Date.parse(order.paid_at) >= Date.parse(settings.activated_at)
        ? await deliver(settings.webhook, settings.signing_key, payload(order, store.data.name))
        : { state: "skipped", http_status: null };
  if (result.state === "retry" && attempts >= 4) result.state = "failed";
  const { error } = await db
    .from("dialog_jobs")
    .update({
      ...result,
      attempts,
      due_at: new Date(Date.now() + 60000 * 3 ** attempts).toISOString(),
    })
    .eq("order_id", job.order_id)
    .eq("state", "sending");
  return !error;
}
