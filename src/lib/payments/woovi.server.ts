import { z } from "zod";
import { gatewayRequest } from "./gateway-request.server";
import { wooviReference } from "./woovi-reference";
import { PIX_VALIDITY_SECONDS } from "../pix-time";
import type {
  GatewayConfig,
  PaymentProvider,
  PixChargeInput,
  PixChargeResult,
  StatusResult,
} from "./providers.server";

/** Official OpenAPI and Woovi docs reviewed 2026-12-12. AppID is sent without Bearer. */
export const WOOVI_BASES = {
  production: "https://api.woovi.com",
  sandbox: "https://api.woovi-sandbox.com",
} as const;
export const wooviBase = (environment: GatewayConfig["environment"]) => WOOVI_BASES[environment];
const reference = z.string().trim().min(1).max(200);
const money = z.number().int().positive().max(Number.MAX_SAFE_INTEGER);
const chargeSchema = z.object({
  correlationID: reference,
  value: money,
  status: z.string().max(50),
  transactionID: reference.optional(),
  identifier: reference.optional(),
  type: z.string().max(50).optional(),
  valueWithDiscount: money.optional(),
  discount: z.number().finite().optional(),
  brCode: z.string().max(20000).optional(),
  expiresDate: z.string().max(100).nullish(),
  paidAt: z.string().max(100).nullish(),
  paymentMethods: z
    .object({
      pix: z
        .object({
          transactionID: reference.optional(),
          method: z.string().optional(),
          value: money.optional(),
          brCode: z.string().max(20000).optional(),
        })
        .nullish(),
    })
    .optional(),
});
export function wooviHeaders(config: GatewayConfig) {
  const key = config.secrets["app_id"]?.trim();
  return key && key.length <= 500 && !/[\x00-\x20\x7f]/.test(key)
    ? { Authorization: key, accept: "application/json", "Content-Type": "application/json" }
    : null;
}
const failure = (code: number) =>
  code === 401 || code === 403
    ? "Confira a chave AppID da Woovi e o ambiente selecionado."
    : code === 429
      ? "Limite de consultas da Woovi. Aguarde e tente novamente."
      : "A Woovi não confirmou a solicitação. Tente novamente mais tarde.";
export function wooviPayload(input: PixChargeInput) {
  const cents = input.amountCents ?? Math.round(input.amount * 100),
    store = input.metadata?.["store_id"],
    order = input.metadata?.["order_id"];
  if (!Number.isSafeInteger(cents) || cents <= 0 || !store || !order)
    throw new Error("Confira o valor e a identificação do pedido.");
  const name = input.customer.name.trim(),
    email = input.customer.email.trim(),
    document = input.customer.document.replace(/\D/g, "");
  return {
    correlationID: wooviReference(store, order),
    value: cents,
    expiresIn: PIX_VALIDITY_SECONDS,
    comment: input.description.slice(0, 140),
    customer: { name, ...(email ? { email } : {}), ...(document ? { taxID: document } : {}) },
  };
}
function parseCharge(body: unknown) {
  const result = z.object({ charge: chargeSchema }).parse(body),
    c = result.charge,
    pix = c.paymentMethods?.pix;
  const tx = c.transactionID ?? pix?.transactionID ?? c.identifier;
  if (
    !tx ||
    (c.transactionID && pix?.transactionID && c.transactionID !== pix.transactionID) ||
    (c.type && c.type !== "DYNAMIC") ||
    (pix?.method && pix.method !== "PIX_COB") ||
    (pix?.value != null && pix.value !== c.value) ||
    (c.valueWithDiscount != null && c.valueWithDiscount !== c.value) ||
    (c.discount != null && c.discount !== 0)
  )
    throw new Error("Woovi: cobrança divergente.");
  return { ...c, transactionID: tx, brCode: c.brCode ?? pix?.brCode };
}
export function parseWooviStatus(body: unknown, transactionId: string): StatusResult {
  const c = parseCharge(body);
  if (c.transactionID !== transactionId) throw new Error("Woovi: referência divergente.");
  const status =
    ({ ACTIVE: "pending", COMPLETED: "paid", EXPIRED: "expired" } as Record<string, string>)[
      c.status
    ] ?? "unknown";
  const paid = c.paidAt ? Date.parse(c.paidAt) : NaN;
  return {
    paid: status === "paid",
    status,
    transaction_id: c.transactionID,
    payment_method: "pix",
    amount_cents: c.value,
    metadata: { correlation_id: c.correlationID },
    ...(Number.isFinite(paid) ? { paid_at: new Date(paid).toISOString() } : {}),
  };
}
export async function parseWooviCreate(
  body: unknown,
  expectedReference: string,
  expectedCents: number,
): Promise<PixChargeResult> {
  const c = parseCharge(body),
    expiry = c.expiresDate ? Date.parse(c.expiresDate) : NaN;
  if (
    c.correlationID !== expectedReference ||
    c.value !== expectedCents ||
    !c.brCode?.startsWith("000201") ||
    !Number.isFinite(expiry) ||
    !["ACTIVE", "COMPLETED"].includes(c.status)
  )
    throw new Error("Woovi: criação divergente.");
  const QR = await import("qrcode");
  return {
    ok: true,
    transaction_id: c.transactionID,
    amount_cents: c.value,
    copy_paste: c.brCode,
    qr_code: await QR.toDataURL(c.brCode, { width: 300, margin: 1, errorCorrectionLevel: "M" }),
    provider_status: c.status === "COMPLETED" ? "paid" : "pending",
    expiration_date: new Date(expiry).toISOString(),
    expires_in: Math.max(0, Math.floor((expiry - Date.now()) / 1000)),
  };
}
export const woovi: PaymentProvider = {
  id: "woovi",
  async testConnection(config) {
    const headers = wooviHeaders(config);
    if (!headers) return { ok: false, error: "Informe o AppID da Woovi." };
    try {
      const res = await fetch(`${wooviBase(config.environment)}/api/v1/charge?limit=1`, {
        method: "GET",
        headers,
        redirect: "manual",
        signal: AbortSignal.timeout(10000),
      });
      const body = z
        .object({
          charges: z.array(z.unknown()),
          pageInfo: z.object({ limit: z.number() }).optional(),
        })
        .safeParse(await res.json().catch(() => null));
      return res.status === 200 && body.success
        ? { ok: true }
        : { ok: false, error: failure(res.status) };
    } catch {
      return { ok: false, error: "Não foi possível consultar a Woovi. Tente novamente." };
    }
  },
  async createPix(config, input) {
    const headers = wooviHeaders(config);
    if (!headers) return { ok: false, error: "Informe o AppID da Woovi." };
    let payload;
    try {
      payload = wooviPayload(input);
    } catch {
      return { ok: false, error: "Confira o valor e a identificação do pedido." };
    }
    try {
      const res = await gatewayRequest(
        config,
        `${wooviBase(config.environment)}/api/v1/charge?return_existing=true`,
        {
          method: "POST",
          headers,
          body: JSON.stringify(payload),
          redirect: "manual",
          signal: AbortSignal.timeout(25000),
        },
      );
      const body: unknown = await res.json().catch(() => null);
      if (!res.ok)
        return {
          ok: false,
          error: failure(res.status),
          uncertain: ![400, 401, 403, 422].includes(res.status),
        };
      return await parseWooviCreate(body, payload.correlationID, payload.value);
    } catch {
      return {
        ok: false,
        uncertain: true,
        error:
          "A Woovi ainda precisa confirmar a geração do Pix. Aguarde antes de tentar novamente.",
      };
    }
  },
  async getStatus(config, transactionId) {
    const headers = wooviHeaders(config);
    if (!headers || !reference.safeParse(transactionId).success)
      throw new Error("Woovi: configuração ou referência inválida.");
    const res = await fetch(
      `${wooviBase(config.environment)}/api/v1/charge/${encodeURIComponent(transactionId)}`,
      { method: "GET", headers, redirect: "manual", signal: AbortSignal.timeout(10000) },
    );
    if (!res.ok) throw new Error("Woovi: consulta indisponível.");
    return parseWooviStatus(await res.json().catch(() => null), transactionId);
  },
};
