import { z } from "zod";
import { digits, isValidCpfCnpj, isValidEmail, isValidPhone } from "../format";
import { PIX_VALIDITY_SECONDS, parseGatewayDate } from "../pix-time";
import { gatewayRequest } from "./gateway-request.server";
import type {
  GatewayConfig,
  PaymentProvider,
  PixChargeInput,
  PixChargeResult,
  StatusResult,
} from "./providers.server";

const base = "https://api.ironpayapp.com.br/api/public/v1";
export const ironHash = z.string().regex(/^[a-zA-Z0-9_-]{1,128}$/);
const credentials = z.object({
  api_token: z.string().trim().min(1).regex(/^\S+$/),
  product_hash: ironHash,
  offer_hash: ironHash,
});
type Keys = z.infer<typeof credentials>;
const product = z.object({
  hash: ironHash,
  offers: z.array(z.object({ hash: ironHash })).optional(),
});
const transaction = z.object({
  hash: ironHash,
  payment_method: z.literal("pix"),
  amount: z.number().int().positive(),
  amount_total: z.number().int().positive().optional(),
  status: z.string().optional(),
  payment_status: z.string().optional(),
  product: z.object({ hash: ironHash }).nullish(),
  offer: z.object({ hash: ironHash }).nullish(),
  cart: z.array(z.object({ product_hash: ironHash })).optional(),
  paid_at: z.string().nullish(),
  expires_at: z.union([z.string(), z.number()]).nullish(),
});
const creation = transaction.extend({
  pix: z.object({ pix_qr_code: z.string().trim().startsWith("000201").min(20).max(2200) }),
});
const uncertain: PixChargeResult = {
  ok: false,
  uncertain: true,
  error: "Aguarde a confirmação da IronPay antes de tentar gerar outro Pix.",
};
const configError = {
  ok: false as const,
  error: "Confira o token, o produto e a oferta da IronPay.",
};

function keys(config: GatewayConfig) {
  const checked = credentials.safeParse(config.secrets);
  return config.provider === "ironpay" && config.environment === "production" && checked.success
    ? checked.data
    : null;
}

// IronPay requires query authentication. Never log the URL or propagate fetch errors.
function endpoint(path: string, auth: Keys) {
  const url = new URL(base + path);
  url.searchParams.set("api_token", auth.api_token);
  return url.href;
}
function failure(status: number) {
  if (status === 401 || status === 403) return "Confira o token de API da IronPay.";
  if (status === 404 || status === 422 || status === 400)
    return "Confira a oferta, o produto e os dados enviados à IronPay.";
  return "Não foi possível consultar a IronPay agora.";
}
function unwrap(body: unknown) {
  const wrapper = z.object({ success: z.boolean(), data: z.unknown().optional() }).safeParse(body);
  return wrapper.success ? (wrapper.data.success ? wrapper.data.data : null) : body;
}
function statusFor(tx: z.infer<typeof transaction>, auth: Keys) {
  if (
    (tx.amount_total != null && tx.amount_total !== tx.amount) ||
    (tx.offer && tx.offer.hash !== auth.offer_hash) ||
    (tx.product && tx.product.hash !== auth.product_hash) ||
    tx.cart?.some((item) => item.product_hash !== auth.product_hash) ||
    (tx.payment_status && tx.status && tx.payment_status !== tx.status)
  )
    throw new Error("Dados divergentes da IronPay.");
  return tx.payment_status ?? tx.status;
}

function payload(input: PixChargeInput, auth: Keys) {
  const amount = input.amountCents ?? Math.round(input.amount * 100);
  const { name, email, document, phone } = input.customer;
  const rawPhone = digits(phone ?? "");
  const phone_number = rawPhone.length > 11 ? rawPhone.replace(/^55/, "") : rawPhone;
  if (
    !Number.isSafeInteger(amount) ||
    amount <= 0 ||
    amount !== Math.round(input.amount * 100) ||
    !name.trim() ||
    !isValidEmail(email) ||
    !isValidCpfCnpj(document) ||
    !isValidPhone(phone_number) ||
    phone_number.length > 11
  )
    return null;
  const address = input.shipping?.address;
  const tracking = Object.fromEntries(
    ["src", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"].flatMap((k) => {
      const v = input.metadata?.[k];
      return v && v.length <= 500 ? [[k, v]] : [];
    }),
  );
  // The API has no shipping field. Bill the final server-priced order exactly once.
  const title =
    input.items
      ?.map((item) => (item.quantity > 1 ? item.quantity + "x " + item.title : item.title))
      .join(" + ") || input.description;
  return {
    amount,
    offer_hash: auth.offer_hash,
    payment_method: "pix",
    installments: 1,
    transaction_origin: "api",
    expire_in_days: 1,
    customer: {
      name: name.trim(),
      email: email.trim(),
      phone_number,
      document: digits(document),
      ...(address && {
        street_name: address.street,
        number: address.street_number,
        complement: address.complement,
        neighborhood: address.neighborhood,
        city: address.city,
        state: address.state,
        zip_code: digits(address.zip_code),
      }),
    },
    cart: [
      {
        product_hash: auth.product_hash,
        title,
        cover: null,
        price: amount,
        quantity: 1,
        operation_type: 1,
        tangible: true,
      },
    ],
    ...(Object.keys(tracking).length ? { tracking } : {}),
    ...(input.postbackUrl ? { postback_url: input.postbackUrl } : {}),
  };
}

export const ironpay: PaymentProvider = {
  id: "ironpay",
  async testConnection(config) {
    const auth = keys(config);
    if (!auth) return configError;
    try {
      const response = await fetch(endpoint("/products/" + auth.product_hash, auth), {
        method: "GET",
        headers: { accept: "application/json" },
        redirect: "manual",
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      });
      if (response.status !== 200) return { ok: false, error: failure(response.status) };
      const result = product.safeParse(unwrap(await response.json()));
      if (
        !result.success ||
        result.data.hash !== auth.product_hash ||
        (result.data.offers?.length && !result.data.offers.some((o) => o.hash === auth.offer_hash))
      )
        return configError;
      return { ok: true };
    } catch {
      return { ok: false, error: failure(0) };
    }
  },
  async createPix(config, input) {
    const auth = keys(config);
    if (!auth) return configError;
    const data = payload(input, auth);
    if (!data)
      return { ok: false, error: "Confira o valor, o nome, o e-mail, o CPF ou CNPJ e o telefone." };
    try {
      const res = await gatewayRequest(config, endpoint("/transactions", auth), {
        method: "POST",
        headers: { "Content-Type": "application/json", accept: "application/json" },
        body: JSON.stringify(data),
        redirect: "manual",
        cache: "no-store",
        signal: AbortSignal.timeout(25000),
      });
      if (!res.ok)
        return [400, 401, 403, 404, 422].includes(res.status)
          ? { ok: false, error: failure(res.status) }
          : uncertain;
      const tx = creation.parse(unwrap(await res.json()));
      const status = statusFor(tx, auth);
      if (
        tx.amount !== data.amount ||
        !["pending", "waiting_payment", "paid"].includes(status ?? "")
      )
        return uncertain;
      const deadline = tx.expires_at != null ? parseGatewayDate(tx.expires_at) : undefined;
      if (deadline != null && (!Number.isFinite(deadline) || deadline <= Date.now()))
        return uncertain;
      const QR = await import("qrcode");
      const code = tx.pix.pix_qr_code;
      const qr = await QR.toDataURL(code, { width: 320, margin: 4, errorCorrectionLevel: "M" });
      // Even a "paid" response at creation must be confirmed through a separate lookup.
      return {
        ok: true,
        transaction_id: tx.hash,
        amount_cents: tx.amount,
        provider_status: "pending",
        copy_paste: code,
        qr_code: qr,
        expires_in: PIX_VALIDITY_SECONDS,
        expiration_date: deadline ? new Date(deadline).toISOString() : null,
      };
    } catch {
      return uncertain;
    }
  },
  async getStatus(config, id): Promise<StatusResult> {
    const auth = keys(config);
    if (!auth || !ironHash.safeParse(id).success) throw new Error("Referência IronPay inválida.");
    try {
      const res = await fetch(endpoint("/transactions/" + id, auth), {
        method: "GET",
        headers: { accept: "application/json" },
        redirect: "manual",
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      });
      if (res.status !== 200) throw new Error();
      const tx = transaction.parse(unwrap(await res.json()));
      if (tx.hash !== id) throw new Error();
      const raw = statusFor(tx, auth);
      const status =
        raw === "canceled"
          ? "cancelled"
          : raw && ["pending", "paid", "expired", "refunded", "cancelled"].includes(raw)
            ? raw
            : "unknown";
      const paidAt = tx.paid_at ? parseGatewayDate(tx.paid_at) : NaN;
      return {
        paid: status === "paid",
        status,
        transaction_id: id,
        payment_method: "pix",
        amount_cents: tx.amount,
        paid_at: Number.isFinite(paidAt) ? new Date(paidAt).toISOString() : null,
      };
    } catch {
      throw new Error("Não foi possível confirmar a transação da IronPay.");
    }
  },
};

// Do not route payment notifications to an arbitrary incoming Host header.
export function ironpayCallback(storeId: string, orderId: string, checkoutUrl?: string) {
  const configured =
    process.env["PUBLIC_SITE_URL"] ||
    (process.env["VERCEL_PROJECT_PRODUCTION_URL"]
      ? "https://" + process.env["VERCEL_PROJECT_PRODUCTION_URL"]
      : undefined);
  try {
    const origin =
      configured ||
      (checkoutUrl && new URL(checkoutUrl).origin === "https://vivellar.vercel.app"
        ? checkoutUrl
        : undefined);
    if (!origin) return undefined;
    const url = new URL("/api/public/webhooks/ironpay", origin);
    if (url.protocol !== "https:" || url.username || url.password) return undefined;
    url.searchParams.set("store_id", storeId);
    url.searchParams.set("order_id", orderId);
    return url.href;
  } catch {
    return undefined;
  }
}
