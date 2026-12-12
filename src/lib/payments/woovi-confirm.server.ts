import { wooviReference } from "./woovi-reference";
import type { StatusResult } from "./providers.server";

type WooviOrder = {
  id: string;
  store_id: string;
  transaction_id: string | null;
  payment_provider: string | null;
  payment_method: string | null;
  total: number;
  total_amount_cents?: number | null;
  status: string;
  payment: unknown;
  paid_at: string | null;
};
export function wooviMatchesOrder(result: StatusResult, order: WooviOrder): boolean {
  const payment =
    order.payment && typeof order.payment === "object"
      ? (order.payment as Record<string, unknown>)
      : {};
  const cents = Math.round(Number(order.total) * 100);
  return (
    order.payment_provider === "woovi" &&
    order.payment_method === "pix" &&
    !!order.transaction_id &&
    result.transaction_id === order.transaction_id &&
    result.payment_method === "pix" &&
    Number.isSafeInteger(cents) &&
    cents > 0 &&
    result.amount_cents === cents &&
    result.metadata?.["correlation_id"] === wooviReference(order.store_id, order.id) &&
    payment["correlation_id"] === wooviReference(order.store_id, order.id) &&
    order.total_amount_cents === cents &&
    payment["provider"] === "woovi" &&
    payment["authenticated_creation"] === true &&
    payment["creation_order_id"] === order.id &&
    payment["creation_store_id"] === order.store_id &&
    payment["creation_transaction_id"] === order.transaction_id &&
    payment["creation_amount_cents"] === cents
  );
}
/** Authenticated lookup matches correlation_id, transaction ID, gross cents and persisted store/order snapshot. */
export async function confirmWooviOrder(
  db: any,
  order: WooviOrder,
  result: StatusResult,
  purchase: (id: string) => Promise<unknown>,
): Promise<boolean> {
  if (!wooviMatchesOrder(result, order))
    throw new Error("Woovi: associação ou snapshot divergente.");
  if (!result.paid || result.status !== "paid") return false;
  if (order.status === "pago") {
    await purchase(order.id);
    return true;
  }
  if (order.status !== "aguardando_pagamento") return false;
  const previous = order.payment && typeof order.payment === "object" ? order.payment : {};
  const { data, error } = await db
    .from("orders")
    .update({
      status: "pago",
      provider_status: "paid",
      paid_at: order.paid_at ?? result.paid_at ?? new Date().toISOString(),
      payment: { ...previous, provider: "woovi", status: "pago", gateway_status: "paid" },
    })
    .eq("id", order.id)
    .eq("store_id", order.store_id)
    .eq("transaction_id", order.transaction_id)
    .eq("payment_provider", "woovi")
    .eq("payment_method", "pix")
    .eq("total", order.total)
    .eq("total_amount_cents", order.total_amount_cents)
    .eq("status", "aguardando_pagamento")
    .select("id");
  if (error) throw new Error("Não foi possível salvar a confirmação Woovi.");
  if (data?.length !== 1) return false;
  await purchase(order.id);
  return true;
}
