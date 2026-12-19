import { z } from "zod";
import { parseGatewayDate, PIX_VALIDITY_SECONDS } from "../pix-time";
import type { GatewayConfig, PaymentProvider, StatusResult } from "./providers.server";
import { gatewayRequest } from "./gateway-request.server";

const hosts = {
  sandbox: "https://api-sbx.globalgetnet.com",
  production: "https://api.globalgetnet.com",
};
const uuid = z.uuid();
const keys = z.object({
  client_id: z.string().regex(/^[^:\s]+$/),
  client_secret: z.string().regex(/^\S+$/),
  seller_id: uuid,
});
const access = z.object({
  access_token: z.string().regex(/^\S+$/),
  token_type: z.string().regex(/^bearer$/i),
  expires_in: z.number().int().positive(),
});
const created = z.object({
  payment_id: uuid,
  status: z.enum(["WAITING", "PENDING"]),
  seller_id: uuid.optional(),
  order_id: uuid.optional(),
  idempotency_key: uuid.optional(),
  amount: z.number().int().positive().optional(),
  currency: z.literal("BRL").optional(),
  additional_data: z.object({
    qr_code: z.string().trim().startsWith("000201").min(20).max(2200),
    expiration_date_qrcode: z.string().optional(),
    creation_date_qrcode: z.string().optional(),
  }),
});
const entries = z.array(
  z.object({
    type: z.string(),
    content: z.unknown().optional(),
    rel: z.string().optional(),
    items: z.unknown().optional(),
  }),
);
const record = z.object({ rel: z.literal("PIX"), idempotency_key: uuid, items: entries });
const request = z.object({
  amount: z.number().int().positive(),
  currency: z.literal("BRL"),
  order_id: uuid,
  idempotency_key: uuid,
});
const approval = request.extend({
  payment_id: uuid,
  seller_id: uuid,
  status: z.literal("APPROVED"),
  additional_data: z.object({ end_to_end_id: z.string().regex(/^E[A-Za-z0-9]{31}$/) }),
  last_update_date: z.string().optional(),
});

const unavailable =
  "Não foi possível autenticar a Getnet. Confira as credenciais SEP e o ambiente.";
// Cache only short-lived server tokens, keyed by the complete credential set and environment.
const tokens = new Map<string, { token: string; until: number }>();
async function authenticate(config: GatewayConfig, force = false) {
  const base = hosts[config.environment];
  const checked = keys.safeParse(config.secrets);
  if (config.provider !== "getnet" || !checked.success || !base) return null;
  const { client_id, client_secret, seller_id } = checked.data;
  try {
    const key = JSON.stringify([base, seller_id, client_id, client_secret]);
    const previous = tokens.get(key);
    let token = previous?.token;
    if (force || !previous || previous.until <= Date.now()) {
      tokens.delete(key);
      const res = await fetch(base + "/authentication/oauth2/access_token", {
        method: "POST",
        headers: {
          Authorization: "Basic " + btoa(client_id + ":" + client_secret),
          "Content-Type": "application/x-www-form-urlencoded",
          accept: "application/json",
        },
        body: "grant_type=client_credentials",
        redirect: "manual",
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      });
      if (res.status !== 200) return null;
      const data = access.parse(await res.json());
      token = data.access_token;
      if (tokens.size >= 32) tokens.clear();
      tokens.set(key, { token, until: Date.now() + 1000 * (Math.min(300, data.expires_in) - 30) });
    }
    return {
      base,
      seller_id,
      headers: {
        Authorization: "Bearer " + token,
        "x-seller-id": seller_id,
        accept: "application/json",
      },
      invalidate: () => tokens.delete(key),
    };
  } catch {
    return null;
  }
}

function parseRecord(
  body: unknown,
  paymentId: string,
  orderId: string,
  sellerId: string,
): StatusResult {
  const info = record.parse(body);
  const source = request.parse(info.items.find((item) => item.type === "request")?.content);
  if (
    info.idempotency_key !== orderId ||
    source.idempotency_key !== orderId ||
    source.order_id !== orderId
  )
    throw new Error();
  const initial = z
    .object({
      payment_id: uuid,
      order_id: uuid.optional(),
      seller_id: uuid.optional(),
      idempotency_key: uuid.optional(),
      status: z.string(),
    })
    .parse(info.items.find((item) => item.type === "response")?.content);
  if (
    initial.payment_id !== paymentId ||
    (initial.order_id && initial.order_id !== orderId) ||
    (initial.seller_id && initial.seller_id !== sellerId) ||
    (initial.idempotency_key && initial.idempotency_key !== orderId)
  )
    throw new Error();
  const common = {
    transaction_id: paymentId,
    payment_method: "pix",
    amount_cents: source.amount,
    metadata: { order_id: orderId },
  };
  const confirmations = info.items.filter((item) => item.type === "PIX_CONFIRM");
  if (!confirmations.length)
    return { ...common, paid: false, status: initial.status === "EXPIRED" ? "expired" : "pending" };
  const confirm = confirmations[0];
  if (confirmations.length !== 1 || confirm?.rel !== "PIX") throw new Error();
  const result = approval.parse(
    entries.parse(confirm.items).find((i) => i.type === "response")?.content,
  );
  if (
    result.idempotency_key !== orderId ||
    result.order_id !== orderId ||
    result.seller_id !== sellerId ||
    result.payment_id !== paymentId ||
    result.amount !== source.amount
  )
    throw new Error();
  const time = result.last_update_date ? parseGatewayDate(result.last_update_date) : NaN;
  return {
    ...common,
    paid: true,
    status: "paid",
    e2e: result.additional_data.end_to_end_id,
    paid_at: Number.isFinite(time) ? new Date(time).toISOString() : null,
  };
}

export const getnet: PaymentProvider = {
  id: "getnet",
  async testConnection(config) {
    return (await authenticate(config, true)) ? { ok: true } : { ok: false, error: unavailable };
  },
  async createPix(config, input) {
    const amount = input.amountCents ?? Math.round(input.amount * 100);
    const order = uuid.safeParse(input.metadata?.["order_id"]);
    if (
      !order.success ||
      !uuid.safeParse(input.metadata?.["store_id"]).success ||
      !Number.isSafeInteger(amount) ||
      amount <= 0 ||
      amount !== Math.round(input.amount * 100) ||
      (config.environment === "sandbox" && input.metadata?.["administrative_test"] !== "true")
    )
      return { ok: false, error: "Confira o ambiente, o pedido e o valor da cobrança Getnet." };
    const auth = await authenticate(config);
    if (!auth) return { ok: false, error: unavailable };
    const id = order.data;
    const start = Date.now();
    try {
      const res = await gatewayRequest(
        config,
        auth.base + "/dpm/payments-gwproxy/v2/payments/qrcode/pix",
        {
          method: "POST",
          headers: {
            ...auth.headers,
            "Content-Type": "application/json",
            "x-qrcode-expiration-time": String(PIX_VALIDITY_SECONDS),
          },
          // A unique, server-generated order UUID is also the stable idempotency key.
          body: JSON.stringify({
            amount,
            currency: "BRL",
            order_id: id,
            customer_id: id,
            idempotency_key: id,
          }),
          redirect: "manual",
          cache: "no-store",
          signal: AbortSignal.timeout(25000),
        },
      );
      if (res.status === 401) auth.invalidate();
      if ([400, 401, 403, 422].includes(res.status))
        return {
          ok: false,
          error: "A Getnet recusou a solicitação de Pix. Verifique a configuração.",
        };
      if (!res.ok) throw new Error();
      const tx = created.parse(await res.json());
      if (
        (tx.idempotency_key && tx.idempotency_key !== id) ||
        (tx.seller_id && tx.seller_id !== auth.seller_id) ||
        (tx.amount && tx.amount !== amount) ||
        (tx.order_id && tx.order_id !== id)
      )
        throw new Error();
      const data = tx.additional_data;
      let deadline = start + PIX_VALIDITY_SECONDS * 1000;
      if (data.expiration_date_qrcode) {
        const expiry = parseGatewayDate(data.expiration_date_qrcode);
        deadline = Math.min(deadline, expiry);
        if (data.creation_date_qrcode)
          deadline = Math.min(
            deadline,
            start + (expiry - parseGatewayDate(data.creation_date_qrcode)),
          );
      }
      if (!Number.isFinite(deadline) || deadline <= Date.now()) throw new Error();
      const QR = await import("qrcode");
      const qr = await QR.toDataURL(data.qr_code, {
        width: 320,
        margin: 4,
        errorCorrectionLevel: "M",
      });
      return {
        ok: true,
        transaction_id: tx.payment_id,
        amount_cents: amount,
        provider_status: "pending",
        qr_code: qr,
        copy_paste: data.qr_code,
        expiration_date: new Date(deadline).toISOString(),
        expires_in: Math.max(0, Math.floor((deadline - Date.now()) / 1000)),
      };
    } catch {
      return {
        ok: false,
        uncertain: true,
        error: "Aguarde a confirmação da Getnet antes de tentar gerar outro Pix.",
      };
    }
  },
  async getStatus(config, paymentId, context) {
    const orderId = context?.external_id;
    if (!orderId || !uuid.safeParse(orderId).success || !uuid.safeParse(paymentId).success)
      throw new Error("Referência Getnet inválida.");
    const auth = await authenticate(config);
    if (!auth) throw new Error(unavailable);
    try {
      const res = await fetch(
        auth.base + "/dpm/hub-payment-info/v1/payments/info/" + paymentId + "/" + orderId,
        {
          method: "GET",
          headers: auth.headers,
          redirect: "manual",
          cache: "no-store",
          signal: AbortSignal.timeout(10000),
        },
      );
      if (res.status === 401) auth.invalidate();
      if (res.status !== 200) throw new Error();
      return parseRecord(await res.json(), paymentId, orderId, auth.seller_id);
    } catch {
      throw new Error("Não foi possível confirmar o Pix na Getnet.");
    }
  },
};
