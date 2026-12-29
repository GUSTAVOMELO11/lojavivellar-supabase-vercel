import { orderProductLines } from "./order-extras";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

export const webhookPattern =
  /^https:\/\/xcodetracking\.com\/api\/webhook\?token=[a-zA-Z0-9_-]{32,256}$/;
export const xcodeDb = supabaseAdmin as unknown as import("@supabase/supabase-js").SupabaseClient;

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
export function payload(order: Order) {
  const { customer, address } = order;
  const phone = customer.phone?.replace(/\D/g, "") ?? "";
  return {
    order_id: order.order_number,
    platform: "Vivellar",
    payment_status: "paid",
    customer_name: customer.name,
    customer_email: customer.email,
    customer_phone: [10, 11].includes(phone.length) ? "55" + phone : phone,
    amount: Number(order.total).toFixed(2),
    address: [
      address.street,
      address.number,
      address.complement,
      address.district,
      address.city,
      address.state,
      address.cep,
    ]
      .filter(Boolean)
      .join(", "),
    product: orderProductLines(order)
      .map((item) => item.quantity + "x " + item.title)
      .join(" | "),
  };
}

export async function deliver(url: string, data: ReturnType<typeof payload>) {
  if (
    !webhookPattern.test(url) ||
    data.payment_status !== "paid" ||
    !data.order_id ||
    !data.customer_email ||
    !data.customer_name ||
    !data.customer_phone ||
    !data.address ||
    !data.product ||
    !(Number(data.amount) > 0)
  )
    return { state: "failed", http_status: null };
  const body = JSON.stringify(data);
  const headers = new Headers({
    "Content-Type": "application/json",
    "Idempotency-Key": data.order_id,
  });
  try {
    const response = await fetch(url, {
      method: "POST",
      headers,
      body,
      redirect: "manual",
      signal: AbortSignal.timeout(12000),
    });
    const result = await response.json().catch(() => null);
    if (
      response.ok &&
      (response.status === 204 || result !== null) &&
      result?.success !== false &&
      !result?.error
    )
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
  const db = xcodeDb;
  const { data: job } = await db
    .from("xcode_jobs")
    .update({ state: "sending", ticket: null })
    .eq("ticket", ticket)
    .gt("due_at", new Date().toISOString())
    .select("*")
    .maybeSingle();
  if (!job) return false;
  const [config, sale] = await Promise.all([
    db
      .from("xcode_settings")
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
  ]);
  const attempts = job.attempts + 1;
  const settings = config.data;
  const order = sale.data;
  const result =
    config.error || sale.error
      ? { state: "retry", http_status: null }
      : settings && order && Date.parse(order.paid_at) >= Date.parse(settings.activated_at)
        ? await deliver(settings.webhook, payload(order))
        : { state: "skipped", http_status: null };
  if (result.state === "retry" && attempts >= 4) result.state = "failed";
  const { error } = await db
    .from("xcode_jobs")
    .update({
      ...result,
      attempts,
      due_at: new Date(Date.now() + 60000 * 3 ** attempts).toISOString(),
    })
    .eq("order_id", job.order_id)
    .eq("state", "sending");
  return !error;
}
