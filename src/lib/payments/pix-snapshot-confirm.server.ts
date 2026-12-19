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
export async function reconcileSnapshotPix(
  provider: "ironpay" | "getnet",
  order: Order,
  settings: StorePaymentRow,
  expectedE2e?: string,
): Promise<string | null> {
  const saved = (order.payment ?? {}) as Record<string, unknown>;
  const cents = Math.round(order.total * 100);
  if (
    order.status !== "aguardando_pagamento" ||
    !order.transaction_id ||
    order.payment_provider !== provider ||
    order.payment_method !== "pix" ||
    settings.provider !== provider ||
    settings.store_id !== order.store_id ||
    settings.environment !== "production" ||
    saved["creation_environment"] !== settings.environment ||
    !Number.isSafeInteger(settings.configuration_version) ||
    saved["creation_configuration_version"] !== settings.configuration_version ||
    saved["provider"] !== provider ||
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
  const gateway = getProvider(provider);
  const result =
    provider === "getnet"
      ? await gateway?.getStatus(toGatewayConfig(settings), order.transaction_id, {
          external_id: order.id,
        })
      : await gateway?.getStatus(toGatewayConfig(settings), order.transaction_id);
  if (
    !result?.paid ||
    result.status !== "paid" ||
    result.transaction_id !== order.transaction_id ||
    result.payment_method !== "pix" ||
    result.amount_cents !== cents ||
    (provider === "getnet" &&
      (result.metadata?.["order_id"] !== order.id ||
        !result.e2e ||
        (expectedE2e && result.e2e !== expectedE2e)))
  )
    return null;
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const paidAt = order.paid_at ?? result.paid_at ?? new Date().toISOString();
  const { data, error } = await supabaseAdmin
    .from("orders")
    .update({
      status: "pago",
      provider_status: "paid",
      ...(provider === "getnet" ? { e2e: result.e2e } : {}),
      paid_at: paidAt,
      payment: { ...saved, status: "pago", gateway_status: "paid" },
    })
    .eq("id", order.id)
    .eq("store_id", order.store_id)
    .eq("transaction_id", order.transaction_id)
    .eq("payment_provider", provider)
    .eq("payment_method", "pix")
    .eq("total", order.total)
    .eq("total_amount_cents", cents)
    .eq("status", "aguardando_pagamento")
    .select("id");
  if (error) throw new Error("Não foi possível confirmar o pagamento Pix.");
  if (data?.length !== 1) return null;
  const { sendPurchaseForOrder } = await import("../meta.server");
  await sendPurchaseForOrder(order.id);
  return paidAt;
}
