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
const pendingStatus = z
  .string()
  .trim()
  .toUpperCase()
  .pipe(z.enum(["WAITING", "PENDING"]));
const pending = z.object({
  payment_id: uuid,
  status: pendingStatus.nullish(),
  seller_id: uuid.optional(),
  order_id: uuid.optional(),
  idempotency_key: uuid.optional(),
  amount: z.number().int().positive().optional(),
  currency: z.literal("BRL").optional(),
});
const qrTimestamp = z.union([z.string(), z.number()]).nullish();
const created = pending.extend({
  status: pendingStatus,
  additional_data: z.object({
    qr_code: z.string().trim().startsWith("000201").min(20).max(2200),
    expiration_date_qrcode: qrTimestamp,
    creation_date_qrcode: qrTimestamp,
  }),
});
// Keep the SEP timestamp variants local to Getnet. Never let Date.parse guess
// whether a date such as 04/05 is in Brazilian or US order.
function qrTime(value: string | number | null | undefined) {
  if (value == null) return NaN;
  const normalized = String(value)
    .trim()
    .replace(/^(\d{2})[/-](\d{2})[/-](\d{4})[ T]/, "$3-$2-$1T")
    .replace(/^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})$/, "$1-$2-$3T$4:$5:$6")
    .replace(/\s+(?=[+-]\d{2}:?\d{2}$|Z$)/i, "")
    .replace(/,(?=\d{1,9}(?:Z|[+-]\d{2}:?\d{2})?$)/i, ".");
  return parseGatewayDate(normalized);
}

function qrDeadline(
  data: z.infer<typeof created>["additional_data"],
  start: number,
  fresh: boolean,
) {
  const limit = start + PIX_VALIDITY_SECONDS * 1000;
  const issued = qrTime(data.creation_date_qrcode);
  const expires = qrTime(data.expiration_date_qrcode);
  // Anchor the requested TTL to the original POST, including an immediate lookup.
  if (!Number.isFinite(expires)) {
    if (!fresh && data.expiration_date_qrcode) return NaN;
    return Number.isFinite(issued) ? Math.min(limit, issued + PIX_VALIDITY_SECONDS * 1000) : limit;
  }
  if (!Number.isFinite(issued)) return Math.min(limit, expires);

  const duration = expires - issued;
  // A local Brasília clock labelled UTC shifts BOTH dates back by three hours.
  // Only correct a new 201 when the shifted issuance coincides with this POST.
  const brOffset = 3 * 60 * 60 * 1000;
  const localIssued = issued + brOffset;
  const utcSuffix = /(?:Z|[+-]00:?00)$/i;
  if (
    fresh &&
    utcSuffix.test(String(data.creation_date_qrcode).trim()) &&
    utcSuffix.test(String(data.expiration_date_qrcode).trim()) &&
    expires <= start &&
    duration > 0 &&
    localIssued >= start - 5000 &&
    localIssued <= Date.now() + 5000
  ) {
    return Math.min(limit, expires + brOffset, start + duration);
  }
  // A missing offset on creation alone can make it look later than expiry.
  // In that case the explicit future expiry still bounds the payment.
  if (duration < 0 && expires > start && Math.abs(issued - brOffset - start) < 30000)
    return Math.min(limit, expires);
  return Math.min(limit, expires, start + duration);
}

// Only use a duration against a second clock when the authenticated registry
// places this exact Pix inside the original creation request. A lookup never
// restarts the countdown and cannot turn a confirmation into a new payment.
function registeredDeadline(
  data: z.infer<typeof created>["additional_data"],
  start: number,
  registeredAt: number,
) {
  const now = Date.now();
  if (!Number.isFinite(registeredAt) || registeredAt < start - 5000 || registeredAt > now + 5000)
    return NaN;
  const issued = qrTime(data.creation_date_qrcode);
  const expires = qrTime(data.expiration_date_qrcode);
  const duration = expires - issued;
  const base = Math.min(start, registeredAt);
  const limit = base + PIX_VALIDITY_SECONDS * 1000;
  if (expires > now) return Math.min(limit, expires, duration > 0 ? base + duration : limit);
  // A plausible elapsed deadline is final. Only timestamps preceding the
  // bank's own registration by more than the clock tolerance contradict it.
  if (expires >= registeredAt - 5000) return NaN;
  if (Number.isFinite(duration) && duration > 0) return Math.min(limit, base + duration);
  return NaN;
}

const entries = z.array(
  z.object({
    type: z.string(),
    registered_at: z.unknown().optional(),
    content: z.unknown().optional(),
    rel: z.string().optional(),
    items: z.unknown().optional(),
  }),
);
const record = z.object({
  rel: z.literal("PIX"),
  idempotency_key: uuid,
  items: entries,
  registered_at: z.unknown().optional(),
});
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

type Auth = NonNullable<Awaited<ReturnType<typeof authenticate>>>;

async function lookup(auth: Auth, paymentId: string, orderId: string) {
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
  return res;
}

// Only literal support codes and the HTTP status are exposed, never the response body.
function uncertain(code: string) {
  return {
    ok: false as const,
    uncertain: true,
    error: `Aguarde a confirmação da Getnet antes de tentar gerar outro Pix. (GN-${code})`,
  };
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
    let stage = "REDE";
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
      stage = "HTTP-" + res.status;
      if (!res.ok) {
        if ([400, 401, 403, 422].includes(res.status))
          return {
            ok: false,
            error: `A Getnet recusou a solicitação de Pix. Verifique a configuração. (GN-${stage})`,
          };
        return uncertain(stage);
      }
      stage = "JSON-" + res.status;
      const body: unknown = await res.json();
      const ref = pending.safeParse(body);
      if (!ref.success) {
        const field = ref.error.issues[0]?.path[0];
        if (field === "status") return uncertain("STATUS");
        if (field === "payment_id") return uncertain("ID");
        if (field === "seller_id") return uncertain("LOJA");
        if (field === "order_id") return uncertain("PEDIDO");
        if (field === "idempotency_key") return uncertain("CHAVE-FORMATO");
        if (field === "amount" || field === "currency") return uncertain("VALOR");
        return uncertain("FORMATO");
      }
      const { payment_id, seller_id, order_id, idempotency_key } = ref.data;
      if (seller_id && seller_id !== auth.seller_id) return uncertain("LOJA");
      if (ref.data.amount && ref.data.amount !== amount) return uncertain("VALOR");
      if (order_id && order_id !== id) return uncertain("PEDIDO");

      const direct = created.safeParse(body);
      const useDirect = direct.success && (!idempotency_key || idempotency_key === id);
      let tx = useDirect ? direct.data : null;
      let deadline = tx ? qrDeadline(tx.additional_data, start, res.status === 201) : NaN;
      let registeredAt = NaN;
      let lookupStatus: number | null = null;
      const timing = () => {
        const offset = (value: number) =>
          Number.isFinite(value) ? Math.round((value - start) / 1000) : null;
        return {
          http: res.status,
          lookup: lookupStatus,
          issued_s: offset(qrTime(tx?.additional_data.creation_date_qrcode)),
          expires_s: offset(qrTime(tx?.additional_data.expiration_date_qrcode)),
          registered_s: offset(registeredAt),
        };
      };
      const hold = (reason: string) => ({
        ...uncertain(reason),
        ...(tx ? { getnet_hold: { transaction_id: payment_id, timing: timing() } } : {}),
      });

      if (!tx || !Number.isFinite(deadline) || deadline <= Date.now()) {
        // Read the original record once. Never POST a second QR code.
        stage = tx
          ? "VALIDADE"
          : !ref.data.status
            ? "STATUS"
            : idempotency_key && idempotency_key !== id
              ? "CHAVE"
              : "QR";
        try {
          const response = await lookup(auth, payment_id, id);
          lookupStatus = response.status;
          if (response.status !== 200) return hold(stage + "-" + response.status);
          const info = record.parse(await response.json());
          if (info.idempotency_key !== id || info.items.length !== 2)
            return hold(stage + "-REGISTRO");
          const source = request.parse(info.items.find((item) => item.type === "request")?.content);
          const entry = info.items.find((item) => item.type === "response");
          const verified = created.parse(entry?.content);
          if (
            source.order_id !== id ||
            source.idempotency_key !== id ||
            source.amount !== amount ||
            verified.payment_id !== payment_id ||
            verified.order_id !== id ||
            verified.seller_id !== auth.seller_id ||
            verified.idempotency_key !== id ||
            (verified.amount !== undefined && verified.amount !== amount) ||
            (direct.success &&
              verified.additional_data.qr_code !== direct.data.additional_data.qr_code)
          )
            return uncertain(stage + "-DADOS");
          const stamp = entry?.registered_at ?? info.registered_at;
          if (typeof stamp === "string" && /(?:Z|[+-]\d{2}:?\d{2})$/i.test(stamp))
            registeredAt = Date.parse(stamp);
          const hadInvalidExpiry = tx !== null;
          tx = verified;
          const data = tx.additional_data;
          // An old or undated record cannot override a failed expiration check.
          deadline = hadInvalidExpiry ? NaN : qrDeadline(data, start, false);
          if (!Number.isFinite(deadline) || deadline <= Date.now())
            deadline = registeredDeadline(data, start, registeredAt);
        } catch {
          return hold(stage + "-CONSULTA");
        }
      }
      stage = "VALIDADE";
      const data = tx.additional_data;
      if (!Number.isFinite(deadline) || deadline <= Date.now()) return hold("VALIDADE-REGISTRO");
      // The checkout renders PixQr locally from the verified copy-and-paste payload.
      let qr: string | null = null;
      try {
        const QR = await import("qrcode");
        qr = await QR.toDataURL(data.qr_code, {
          width: 320,
          margin: 4,
          errorCorrectionLevel: "M",
        });
      } catch {
        console.warn("[getnet] GN-IMAGEM");
      }
      if (deadline <= Date.now()) return hold(stage);
      return {
        ok: true,
        transaction_id: tx.payment_id,
        getnet_timing: timing(),
        amount_cents: amount,
        provider_status: "pending",
        qr_code: qr,
        copy_paste: data.qr_code,
        expiration_date: new Date(deadline).toISOString(),
        expires_in: Math.max(0, Math.floor((deadline - Date.now()) / 1000)),
      };
    } catch {
      return uncertain(stage);
    }
  },
  async getStatus(config, paymentId, context) {
    const orderId = context?.external_id;
    if (!orderId || !uuid.safeParse(orderId).success || !uuid.safeParse(paymentId).success)
      throw new Error("Referência Getnet inválida.");
    const auth = await authenticate(config);
    if (!auth) throw new Error(unavailable);
    try {
      const res = await lookup(auth, paymentId, orderId);
      if (res.status !== 200) throw new Error();
      return parseRecord(await res.json(), paymentId, orderId, auth.seller_id);
    } catch {
      throw new Error("Não foi possível confirmar o Pix na Getnet.");
    }
  },
};
