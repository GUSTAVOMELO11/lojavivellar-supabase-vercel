import { verify } from "node:crypto";
import { z } from "zod";
import { woovi, wooviBase } from "./woovi.server";
import { confirmWooviOrder } from "./woovi-confirm.server";
import type { PaymentEnvironment } from "./catalog";

type KeyCache = { keys: string[]; checked: number; retryAfter: number };
const caches = new Map<PaymentEnvironment, KeyCache>(),
  inflight = new Map<PaymentEnvironment, Promise<string[]>>();
const validSignature = (signature: string) =>
  signature.length <= 1024 && /^[A-Za-z0-9+/]+={0,2}$/.test(signature);
export function verifyWooviSignature(raw: Uint8Array, signature: string, keys: string[]): boolean {
  if (!validSignature(signature)) return false;
  return keys.some((key) => {
    try {
      return verify("RSA-SHA256", raw, key, Buffer.from(signature, "base64"));
    } catch {
      return false;
    }
  });
}
async function publicKeys(environment: PaymentEnvironment, refresh = false): Promise<string[]> {
  const now = Date.now(),
    old = caches.get(environment);
  if (old && ((!refresh && now - old.checked < 3_600_000) || now < old.retryAfter)) return old.keys;
  const active = inflight.get(environment);
  if (active) return active;
  const task = (async () => {
    try {
      const response = await fetch(`${wooviBase(environment)}/api/v1/webhook/public-keys`, {
        headers: { accept: "application/json" },
        redirect: "manual",
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) throw new Error("key unavailable");
      const parsed = z
        .object({
          public_keys: z
            .array(z.object({ key: z.string().min(100).max(5000) }))
            .min(1)
            .max(10),
        })
        .parse(await response.json());
      const keys = parsed.public_keys.map((item) => item.key);
      caches.set(environment, { keys, checked: now, retryAfter: now + 60_000 });
      return keys;
    } catch {
      if (old && now - old.checked < 86_400_000) {
        caches.set(environment, { ...old, retryAfter: now + 60_000 });
        return old.keys;
      }
      throw new Error("Woovi: chaves públicas indisponíveis.");
    } finally {
      inflight.delete(environment);
    }
  })();
  inflight.set(environment, task);
  return task;
}
async function rawBody(request: Request): Promise<Uint8Array | null> {
  if (Number(request.headers.get("content-length")) > 64000) return null;
  const reader = request.body?.getReader();
  if (!reader) return new Uint8Array();
  const parts: Uint8Array[] = [];
  let length = 0;
  try {
    for (;;) {
      const part = await reader.read();
      if (part.done) break;
      length += part.value.length;
      if (length > 64000) {
        await reader.cancel();
        return null;
      }
      parts.push(part.value);
    }
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const part of parts) {
    bytes.set(part, offset);
    offset += part.length;
  }
  return bytes;
}
const reference = z.string().uuid();
const callback = z.object({
  event: z.string().max(70),
  charge: z.object({
    transactionID: z.string().min(1).max(200),
    correlationID: z.string().max(200),
    value: z.number().int().positive(),
  }),
});
async function receive(request: Request): Promise<Response> {
  const storeId = reference.safeParse(new URL(request.url).searchParams.get("store_id"));
  if (!storeId.success) return new Response("invalid store", { status: 400 });
  const raw = await rawBody(request);
  if (!raw) return new Response("payload too large", { status: 413 });
  let body: unknown;
  try {
    body = JSON.parse(new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(raw));
  } catch {
    return new Response("invalid JSON", { status: 400 });
  }
  // Woovi's documented registration probe has no charge and cannot mutate orders.
  const probe = z
    .object({
      data_criacao: z.string().refine((v) => Number.isFinite(Date.parse(v))),
      event: z.string().startsWith("OPENPIX:"),
    })
    .strict()
    .safeParse(body);
  if (probe.success) return new Response(null, { status: 200 });
  const signature = request.headers.get("x-webhook-signature");
  if (!signature || !validSignature(signature))
    return new Response("signature required", { status: 401 });
  const { loadStorePayment, toGatewayConfig } = await import("./resolve.server");
  const settings = await loadStorePayment(storeId.data, "woovi");
  if (!settings || settings.store_id !== storeId.data || settings.provider !== "woovi")
    return new Response("not configured", { status: 401 });
  const config = toGatewayConfig(settings),
    keys = await publicKeys(config.environment);
  if (
    !verifyWooviSignature(raw, signature, keys) &&
    !verifyWooviSignature(raw, signature, await publicKeys(config.environment, true))
  )
    return new Response("invalid signature", { status: 401 });
  const event = z.object({ event: z.string().max(70) }).safeParse(body);
  if (!event.success) return new Response("invalid event", { status: 400 });
  if (event.data.event !== "OPENPIX:CHARGE_COMPLETED") return new Response("ok");
  const parsed = callback.safeParse(body);
  if (!parsed.success) return new Response("invalid charge", { status: 400 });
  const match = /^woovi:([0-9a-f-]{36}):([0-9a-f-]{36})$/i.exec(parsed.data.charge.correlationID);
  if (!match || match[1] !== storeId.data || !reference.safeParse(match[2]).success)
    return new Response("reference mismatch", { status: 400 });
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const found = await supabaseAdmin
    .from("orders")
    .select(
      "id,store_id,total,total_amount_cents,status,transaction_id,payment_provider,payment_method,payment,paid_at",
    )
    .eq("id", match[2]!)
    .eq("store_id", storeId.data)
    .eq("payment_provider", "woovi")
    .eq("payment_method", "pix")
    .maybeSingle();
  if (found.error) return new Response("unavailable", { status: 503 });
  const order = found.data;
  if (!order) return new Response("ok");
  const payment = (order.payment ?? {}) as Record<string, unknown>;
  if (!order.transaction_id) return new Response("creation pending", { status: 503 });
  if (
    order.transaction_id !== parsed.data.charge.transactionID ||
    payment["creation_environment"] !== settings.environment ||
    payment["creation_configuration_version"] !== settings.configuration_version
  )
    return new Response("reference mismatch", { status: 409 });
  const result = await woovi.getStatus(config, order.transaction_id);
  if (result.amount_cents !== parsed.data.charge.value)
    return new Response("amount mismatch", { status: 400 });
  if (!result.paid) return new Response("payment not confirmed", { status: 503 });
  const { sendPurchaseForOrder } = await import("../meta.server");
  await confirmWooviOrder(
    supabaseAdmin,
    { ...order, store_id: storeId.data, total: Number(order.total) },
    result,
    sendPurchaseForOrder,
  );
  return new Response("ok");
}
export async function handleWooviWebhook(request: Request): Promise<Response> {
  try {
    return await receive(request);
  } catch {
    return new Response("unavailable", { status: 503 });
  }
}
