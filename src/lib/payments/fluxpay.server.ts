import { z } from "zod";
import { parseGatewayDate } from "../pix-time";
import { gatewayRequest } from "./gateway-request.server";
import type { GatewayConfig, PaymentProvider } from "./providers.server";

const base = "https://gateway-pix-six.vercel.app/api/v1";
const account = z.object({
  company_id: z.string().regex(/^[a-f0-9]{32}$/),
  checkout_id: z.string().regex(/^(primary|ct_[a-f0-9]{24})$/),
});
const payment = account.extend({
  pix_id: z.string().regex(/^[a-f0-9]{32}$/),
  order_id: z.string().regex(/^(?:test-)?[a-f0-9-]{36}$/i),
  amount: z.number().int().min(1).max(9_999_999_999),
  currency: z.literal("BRL"),
  status: z.enum(["pending", "paid", "expired", "cancelled", "rejected"]),
});
const available = account.extend({
  gateway: z.literal("FluxPay"),
  environment: z.literal("production"),
  pix_enabled: z.literal(true),
});

export function fluxpayReference(id: string, test = false) {
  return (test ? "test-" : "") + z.uuid().parse(id);
}

function headers(config: GatewayConfig) {
  const publicKey = config.secrets["public_key"] ?? "";
  const secretKey = config.secrets["secret_key"] ?? "";
  if (config.environment !== "production" || config.provider !== "fluxpay" ||
      !/^pk_live_[a-f0-9]{32}$/.test(publicKey) || !/^sk_live_[a-f0-9]{64}$/.test(secretKey))
    throw new Error("Confira as duas chaves de produção do FluxPay.");
  return { Authorization: "Bearer " + secretKey, "X-Public-Key": publicKey, Accept: "application/json" };
}

export const fluxpay: PaymentProvider = {
  id: "fluxpay",
  async testConnection(config) {
    try {
      const res = await fetch(base + "/me", { headers: headers(config), redirect: "manual", signal: AbortSignal.timeout(8000), cache: "no-store" });
      if (!res.ok) throw new Error();
      const data = available.parse(await res.json());
      return { ok: true, company: { id: data.company_id } };
    } catch {
      return { ok: false, error: "Confira as chaves do checkout e se há uma adquirente Pix ativa no FluxPay." };
    }
  },
  async createPix(config, input) {
    let reference: string;
    let auth: ReturnType<typeof headers>;
    const amount = input.amountCents ?? Math.round(input.amount * 100);
    try {
      reference = fluxpayReference(input.metadata?.["order_id"] ?? "", input.metadata?.["administrative_test"] === "true");
      auth = headers(config);
      if (!Number.isSafeInteger(amount) || amount < 1 || amount > 9_999_999_999 ||
          amount !== Math.round(input.amount * 100)) throw new Error();
    } catch {
      return { ok: false, error: "Confira as credenciais e os dados do pedido no FluxPay." };
    }
    try {
      const issue = () => gatewayRequest(config, base + "/pix", {
        method: "POST", headers: { ...auth, "Content-Type": "application/json" },
        body: JSON.stringify({ order_id: reference, amount }), redirect: "manual",
        signal: AbortSignal.timeout(38000), cache: "no-store",
      });
      let res = await issue().catch(() => null);
      if (!res || res.status >= 500 || res.status === 408) {
        // Recover the reserved order after a lost response. Only a missing
        // reservation permits another POST, always with the original UUID.
        res = await gatewayRequest(config, base + "/pix/" + reference, {
          method: "GET", headers: auth, redirect: "manual",
          signal: AbortSignal.timeout(8000), cache: "no-store",
        });
        if (res.status === 404) {
          const missing = await res.json();
          if (missing?.error !== "not_found") throw new Error();
          res = await issue();
        }
      }
      if (!res.ok) throw new Error();
      const raw = await res.json();
      const result = payment.parse(raw);
      if (result.order_id !== reference || result.amount !== amount) throw new Error();
      if (result.status === "rejected" && !raw.pix_copy_paste && !raw.paid_at) {
        return { ok: false, error: "A emissão do Pix foi recusada. Tente novamente ou escolha outra forma de pagamento." };
      }
      const data = payment.extend({
        status: z.literal("pending"),
        pix_copy_paste: z.string().startsWith("000201").min(20).max(2048),
        expires_at: z.iso.datetime({ offset: true }),
      }).parse(raw);
      const deadline = parseGatewayDate(data.expires_at);
      if (!Number.isFinite(deadline) || deadline <= Date.now())
        throw new Error();
      return {
        ok: true, transaction_id: data.pix_id, amount_cents: amount, qr_code: null,
        copy_paste: data.pix_copy_paste, expires_in: Math.floor((deadline - Date.now()) / 1000),
        expiration_date: new Date(deadline).toISOString(), provider_status: "pending",
      };
    } catch {
      return { ok: false, uncertain: true, error: "A emissão precisa ser conferida no FluxPay antes de gerar outro Pix." };
    }
  },
  async getStatus(config, transactionId, context) {
    const reference = context?.external_id ?? "";
    if (!/^[a-f0-9]{32}$/.test(transactionId) || !/^(?:test-)?[a-f0-9-]{36}$/i.test(reference))
      throw new Error("Referência FluxPay inválida.");
    const res = await fetch(base + "/pix/" + reference, {
      headers: headers(config), redirect: "manual", signal: AbortSignal.timeout(8000), cache: "no-store",
    });
    if (!res.ok) throw new Error("Não foi possível consultar o Pix no FluxPay.");
    const data = payment.extend({ paid_at: z.iso.datetime({ offset: true }).optional() }).parse(await res.json());
    if (data.pix_id !== transactionId || data.order_id !== reference || (data.status === "paid" && !data.paid_at))
      throw new Error("A confirmação FluxPay não corresponde ao pedido.");
    return {
      paid: data.status === "paid", status: data.status, transaction_id: data.pix_id,
      payment_method: "pix", amount_cents: data.amount, metadata: { order_id: data.order_id },
      paid_at: data.paid_at ?? null,
    };
  },
};
