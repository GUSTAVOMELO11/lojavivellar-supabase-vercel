import { orderProductLines } from './order-extras';
import { MAGNUS_API_ENDPOINT } from './magnus-config';
/**
 * Integração Magnus Frete (API Externa): envia pedidos pagos e recebe o código de rastreio.
 * A API NÃO é idempotente — cada POST cria um envio. Por isso:
 *  - order_shipments.order_id é UNIQUE (um envio por pedido, trava atômica);
 *  - erro de rede/timeout/5xx vira "incerto" e nunca é reenviado automaticamente.
 * O token fica só no servidor e nunca é registrado em logs.
 */
export const MAGNUS_ENDPOINT = process.env["MAGNUS_API_ENDPOINT"] ?? "";

type Json = Record<string, unknown>;
export type MagnusOrder = {
  id: string; order_number: string; store_id: string | null; status: string; paid_at?: string | null;
  quantity: number; unit_price: number; total: number;
  customer: Json | null; address: Json | null; product_snapshot: Json | null;
};

const s = (v: unknown) => (v == null ? "" : String(v)).trim();
const digits = (v: unknown) => s(v).replace(/\D/g, "");

export function buildMagnusBody(o: MagnusOrder) {
  const c = o.customer ?? {};
  const a = o.address ?? {};
  const body: Json = {
    customer: {
      name: s(c["name"]),
      email: s(c["email"]),
      ...(digits(c["document"]) ? { document: digits(c["document"]) } : {}),
      ...(digits(c["phone"]) ? { phone: digits(c["phone"]) } : {}),
    },
    items: orderProductLines(o).map(i => {
      const options = Object.values(i.variant_labels).filter(Boolean).join(' / ');
      return { name: options ? `${i.title} (${options})` : i.title, quantity: i.quantity, price: Number(Number(i.unit_price).toFixed(2)) };
    }),
    total: Number(Number(o.total).toFixed(2)),
  };
  if (s(a["street"]) || s(a["cep"])) {
    body["address"] = {
      street: s(a["street"]), number: s(a["number"]), neighborhood: s(a["district"] ?? a["neighborhood"]),
      city: s(a["city"]), state: s(a["state"]).toUpperCase(), zipcode: digits(a["cep"] ?? a["zipcode"]),
      complement: s(a["complement"]),
    };
  }
  return body;
}

export type MagnusResult =
  | { kind: "ok"; status: number; tracking: string; pedidoId: string | null; envioId: string | null }
  | { kind: "rejected"; status: number; error: string } // certeza de que nada foi criado
  | { kind: "uncertain"; status: number; error: string }; // pode ter sido criado

export function magnusErrorMessage(status: number, _text: string): string {
  if (status === 400) return "Token ausente na URL.";
  if (status === 401) return "Token inválido — confira em Integrações → API Externa no painel Magnus Frete.";
  if (status === 405) return "Método não aceito pela Magnus Frete.";
  if (status === 422) {
    return "Dados do pedido recusados pela Magnus Frete.";
  }
  return `Magnus Frete respondeu ${status}.`;
}

function requestUrl(token: string, endpoint: string): string | null {
  try {
    const url = new URL(endpoint);
    if (url.protocol !== 'https:' || url.username || url.password || !token.trim()) return null;
    url.search = ''; url.hash = '';
    url.searchParams.set('token', token.trim());
    return url.href;
  } catch { return null; }
}

/** No redirects: neither the credential nor customer data may follow a new destination. */
function request(url: string, body: Json, fetchImpl: typeof fetch) {
  return fetchImpl(url, { method: 'POST', redirect: 'manual', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(20000) });
}

export async function postMagnus(token: string, body: Json, fetchImpl: typeof fetch = fetch, endpoint = MAGNUS_ENDPOINT || MAGNUS_API_ENDPOINT): Promise<MagnusResult> {
  const url = requestUrl(token, endpoint);
  if (!url) return { kind: 'rejected', status: 0, error: 'Configure um endereço HTTPS válido e o token da Magnus.' };
  let res: Response;
  try {
    res = await request(url, body, fetchImpl);
  } catch {
    return { kind: "uncertain", status: 0, error: "Sem resposta da Magnus Frete (tempo esgotado ou falha de conexão)." };
  }
  const text = await res.text().catch(() => "");
  if (res.ok) {
    try {
      const j = JSON.parse(text) as { success?: boolean; codigo_rastreio?: unknown; pedido_id?: unknown; envio_id?: unknown };
      if (j.success === true && typeof j.codigo_rastreio === 'string' && /^[A-Za-z0-9-]{1,60}$/.test(j.codigo_rastreio)) return { kind: "ok", status: res.status, tracking: j.codigo_rastreio.toUpperCase(), pedidoId: typeof j.pedido_id === 'string' ? j.pedido_id.slice(0, 100) : null, envioId: typeof j.envio_id === 'string' ? j.envio_id.slice(0, 100) : null };
    } catch { /* cai abaixo */ }
    return { kind: "uncertain", status: res.status, error: "Resposta da Magnus Frete sem código de rastreio." };
  }
  if ([400, 401, 405, 422].includes(res.status)) return { kind: "rejected", status: res.status, error: magnusErrorMessage(res.status, text) };
  return { kind: "uncertain", status: res.status, error: magnusErrorMessage(res.status, text) };
}

/** Read-only reachability check. Validation precedes authentication, so it cannot attest a token. */
export async function verifyMagnusConnection(fetchImpl: typeof fetch = fetch) {
  try {
    const res = await fetchImpl(MAGNUS_API_ENDPOINT, { method: 'GET', redirect: 'manual', signal: AbortSignal.timeout(10000) });
    if (res.status === 405 || res.status === 400) {
      return { ok: true, message: 'API acessível. Este teste não envia pedidos nem valida o token; a credencial será confirmada no primeiro pedido aceito pela Magnus.' };
    }
    return { ok: false, message: 'Não foi possível confirmar a disponibilidade da API. Confira o painel Magnus antes de tentar novamente.' };
  } catch { return { ok: false, message: 'Não foi possível conectar à Magnus Frete agora.' }; }
}

/**
 * Envia o pedido pago à Magnus Frete uma única vez.
 * `retry` só reabre envios que falharam com certeza; `force` também reabre "incerto" (decisão do admin).
 */
export async function syncMagnusOrder(orderId: string, opts: { retry?: boolean; force?: boolean } = {}): Promise<{ ok: boolean; message: string }> {
  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data } = await supabaseAdmin.from("orders")
      .select("id, order_number, store_id, status, paid_at, quantity, unit_price, total, customer, address, product_snapshot")
      .eq("id", orderId).maybeSingle();
    const order = data as unknown as MagnusOrder | null;
    if (!order?.store_id) return { ok: false, message: "Pedido não encontrado." };
    if (order.status !== "pago") return { ok: false, message: "Só pedidos com pagamento confirmado são enviados." };
    const { data: cfg } = await supabaseAdmin.from("store_magnus_settings").select("enabled, api_token, api_endpoint, activated_at").eq("store_id", order.store_id).maybeSingle();
    if (!cfg?.enabled || !cfg.api_token) return { ok: false, message: "Magnus Frete desativada ou sem token nesta loja." };
    const endpoint = cfg.api_endpoint || MAGNUS_ENDPOINT;
    if (!endpoint) return { ok: false, message: 'Configure o endereço da API na integração Magnus.' };
    if (cfg.activated_at && !opts.retry && !opts.force) {
      const paid = Date.parse(order.paid_at ?? ''), activated = Date.parse(cfg.activated_at);
      if (!Number.isFinite(paid) || !Number.isFinite(activated) || paid < activated) return { ok: false, message: 'Pagamento anterior à ativação. O histórico não é enviado automaticamente.' };
    }

    // Trava atômica: um envio por pedido.
    const { data: inserted } = await supabaseAdmin.from("order_shipments")
      .upsert({ order_id: order.id, store_id: order.store_id, send_status: "enviando", attempts: 1 }, { onConflict: "order_id", ignoreDuplicates: true })
      .select("id").maybeSingle();
    let shipmentId = inserted?.id as string | undefined;
    if (!shipmentId) {
      const allowed = opts.force ? ["falhou", "incerto"] : opts.retry ? ["falhou"] : [];
      if (!allowed.length) return { ok: false, message: "Pedido já enviado ou em envio." };
      const { data: cur } = await supabaseAdmin.from("order_shipments").select("id, attempts, store_id").eq("order_id", order.id).maybeSingle();
      if (!cur || cur.store_id !== order.store_id) return { ok: false, message: "Envio vinculado a outra loja." };
      const { data: claimed } = await supabaseAdmin.from("order_shipments")
        .update({ send_status: "enviando", attempts: (cur.attempts ?? 0) + 1, error: null })
        .eq("id", cur.id).in("send_status", allowed).select("id").maybeSingle();
      if (!claimed) return { ok: false, message: "Este envio não pode ser reenviado agora." };
      shipmentId = claimed.id as string;
    }

    const r = await postMagnus(cfg.api_token, buildMagnusBody(order), fetch, endpoint);
    if (r.kind === "ok") {
      const { error } = await supabaseAdmin.from("order_shipments").update({
        send_status: "enviado", tracking_code: r.tracking, provider_order_id: r.pedidoId, provider_shipment_id: r.envioId,
        http_status: r.status, error: null, sent_at: new Date().toISOString(),
      }).eq("id", shipmentId);
      if (error) return { ok: false, message: 'A Magnus recebeu o envio, mas o registro local não foi confirmado. Confira no painel Magnus antes de reenviar.' };
      return { ok: true, message: `Rastreio ${r.tracking} gerado.` };
    }
    await supabaseAdmin.from("order_shipments").update({
      send_status: r.kind === "rejected" ? "falhou" : "incerto", http_status: r.status || null, error: r.error.slice(0, 500),
    }).eq("id", shipmentId);
    console.warn("[magnus] envio não concluído", order.order_number, r.kind, r.status);
    return { ok: false, message: r.error };
  } catch {
    console.warn("[magnus] erro inesperado no envio");
    return { ok: false, message: "Erro inesperado ao enviar para a Magnus Frete." };
  }
}
