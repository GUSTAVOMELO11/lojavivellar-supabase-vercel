import type { StorePaymentRow } from "./resolve.server";

type Order = {
  id: string;
  store_id: string;
  status: string;
  payment_provider: string | null;
  transaction_id: string | null;
  payment_method: string | null;
  total: number;
  total_amount_cents?: number | null;
  payment: unknown;
  paid_at: string | null;
};

/** Polling and postbacks share the same authenticated read and atomic transition. */
export async function reconcileIronpay(
  order: Order,
  settings: StorePaymentRow,
): Promise<string | null> {
  const saved = (order.payment ?? {}) as Record<string, unknown>;
  const cents = Math.round(order.total * 100);
  if (
    order.status !== "aguardando_pagamento" ||
    !order.transaction_id ||
    order.payment_provider !== "ironpay" ||
    order.payment_method !== "pix" ||
    settings.provider !== "ironpay" ||
    settings.store_id !== order.store_id ||
    settings.environment !== "production" ||
    saved["creation_environment"] !== settings.environment ||
    !Number.isSafeInteger(settings.configuration_version) ||
    saved["creation_configuration_version"] !== settings.configuration_version ||
    saved["provider"] !== "ironpay" ||
    saved["method"] !== "pix" ||
    saved["authenticated_creation"] !== true ||
    saved["creation_order_id"] !== order.id ||
    saved["creation_store_id"] !== order.store_id ||
    saved["creation_transaction_id"] !== order.transaction_id ||
    saved["creation_amount_cents"] !== cents ||
    !Number.isSafeInteger(cents) ||
    cents <= 0 ||
    order.total_amount_cents !== cents
  )
    return null;

  const { getProvider } = await import("./providers.server");
  const { toGatewayConfig } = await import("./resolve.server");
  const result = await getProvider("ironpay")?.getStatus(
    toGatewayConfig(settings),
    order.transaction_id,
  );
  if (
    !result?.paid ||
    result.status !== "paid" ||
    result.transaction_id !== order.transaction_id ||
    result.payment_method !== "pix" ||
    result.amount_cents !== cents
  )
    return null;
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const paidAt = order.paid_at ?? result.paid_at ?? new Date().toISOString();
  const { data, error } = await supabaseAdmin
    .from("orders")
    .update({
      status: "pago",
      provider_status: "paid",
      paid_at: paidAt,
      payment: { ...saved, status: "pago", gateway_status: "paid" },
    })
    .eq("id", order.id)
    .eq("store_id", order.store_id)
    .eq("transaction_id", order.transaction_id)
    .eq("payment_provider", "ironpay")
    .eq("payment_method", "pix")
    .eq("total", order.total)
    .eq("total_amount_cents", cents)
    .eq("status", "aguardando_pagamento")
    .select("id");
  if (error) throw new Error("Não foi possível confirmar o Pix da IronPay.");
  if (data?.length !== 1) return null;
  const { sendPurchaseForOrder } = await import("../meta.server");
  await sendPurchaseForOrder(order.id);
  return paidAt;
}
