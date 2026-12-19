import type { PixChargeResult } from "./providers.server";

type SnapshotProvider = "ironpay" | "getnet" | "fluxpay";

/** Durable, store-scoped claim: no timeout unlock for ambiguous POSTs. */
export async function claimSnapshotCharge(
  provider: SnapshotProvider,
  db: any,
  order: { id: string; store_id: string; payment: unknown },
  config: { environment: string; configuration_version: number },
): Promise<boolean> {
  const previous = order.payment && typeof order.payment === "object" ? order.payment : {};
  const { data, error } = await db
    .from("orders")
    .update({
      payment_provider: provider,
      payment_method: "pix",
      provider_status: "creating",
      updated_at: new Date().toISOString(),
      payment: {
        ...previous,
        provider,
        method: "pix",
        status: "pendente",
        creation_environment: config.environment,
        creation_configuration_version: config.configuration_version,
      },
    })
    .eq("id", order.id)
    .eq("store_id", order.store_id)
    .eq("status", "aguardando_pagamento")
    .is("transaction_id", null)
    .or(
      "provider_status.is.null,and(provider_status.neq.creating,provider_status.neq.ironpay_uncertain,provider_status.neq.getnet_uncertain,provider_status.neq.fluxpay_uncertain)",
    )
    .select("id");
  return !error && data?.length === 1;
}
export async function holdSnapshotCharge(
  provider: SnapshotProvider,
  db: any,
  order: { id: string; store_id: string },
): Promise<void> {
  await db
    .from("orders")
    .update({ provider_status: provider + "_uncertain" })
    .eq("id", order.id)
    .eq("store_id", order.store_id)
    .eq("payment_provider", provider)
    .eq("provider_status", "creating");
}
export async function saveSnapshotCharge(
  provider: SnapshotProvider,
  db: any,
  order: { id: string; store_id: string; payment: unknown },
  charge: Extract<PixChargeResult, { ok: true }>,
  amountCents: number,
  config: { environment: string; configuration_version: number },
): Promise<boolean> {
  const previous = order.payment && typeof order.payment === "object" ? order.payment : {};
  try {
    const { data, error } = await db
      .from("orders")
      .update({
        transaction_id: charge.transaction_id,
        payment_method: "pix",
        provider_status: charge.provider_status ?? "pending",
        pix_expiration_date: charge.expiration_date,
        total_amount_cents: amountCents,
        e2e: charge.e2e ?? null,
        payment: {
          ...previous,
          provider,
          method: "pix",
          status: "pendente",
          authenticated_creation: true,
          ...(provider === "getnet" && charge.getnet_timing ? { getnet_timing: charge.getnet_timing } : {}),
          creation_order_id: order.id,
          creation_store_id: order.store_id,
          creation_transaction_id: charge.transaction_id,
          creation_amount_cents: amountCents,
          creation_environment: config.environment,
          creation_configuration_version: config.configuration_version,
          qr_code: charge.qr_code,
          copy_paste: charge.copy_paste,
          expires_in: charge.expires_in,
          expiration_date: charge.expiration_date,
        },
      })
      .eq("id", order.id)
      .eq("store_id", order.store_id)
      .eq("payment_provider", provider)
      .eq("status", "aguardando_pagamento")
      .eq("provider_status", "creating")
      .eq("total", amountCents / 100)
      .is("transaction_id", null)
      .select("id");
    if (!error && data?.length === 1) return true;
  } catch {
    /* The durable creating lock must remain even if the database is unreachable. */
  }
  await holdSnapshotCharge(provider, db, order);
  return false;
}
