import type { SupabaseClient } from "@supabase/supabase-js";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type { Database, Json } from "@/integrations/supabase/types";
import { ROOT_STOREFRONT_ID } from "./storefront-urls";
import {
  REVIEW_BUCKET,
  REVIEW_IMAGE_MAX_BYTES,
  REVIEW_REQUEST_MAX_BYTES,
  REVIEW_SUCCESS,
  REVIEW_SUCCESS_DESCRIPTION,
  REVIEW_UNAVAILABLE,
  reviewSubmissionSchema,
  type ReviewSubmissionDetail,
  type ReviewSubmissionItem,
  type ReviewSubmissionList,
  type ReviewSubmissionStatus,
} from "./review-submissions";

export type ReviewQueueRow = {
  id: string;
  store_id: string;
  product_id: string;
  status: "uploading" | ReviewSubmissionStatus;
  name: string;
  email: string | null;
  title: string;
  body: string;
  rating: number;
  image_path: string | null;
  image_mime: string | null;
  photo_url: string | null;
  payload_hash: string;
  fingerprint: string;
  created_at: string;
  moderated_at: string | null;
  moderated_by: string | null;
  moderation_note: string;
};
type ReviewDatabase = {
  public: Omit<Database["public"], "Tables" | "Functions"> & {
    Tables: Database["public"]["Tables"] & {
      product_review_submissions: {
        Row: ReviewQueueRow;
        Insert: Partial<ReviewQueueRow>;
        Update: Partial<ReviewQueueRow>;
        Relationships: [];
      };
    };
    Functions: Database["public"]["Functions"] & {
      reserve_product_review_submission: {
        Args: {
          p_id: string;
          p_store_id: string;
          p_product_id: string;
          p_name: string;
          p_email: string | null;
          p_title: string;
          p_body: string;
          p_rating: number;
          p_payload_hash: string;
          p_fingerprint: string;
          p_image_mime: string | null;
        };
        Returns: Json;
      };
      complete_product_review_submission: {
        Args: { p_id: string; p_store_id: string; p_payload_hash: string };
        Returns: boolean;
      };
      moderate_product_review_submission: {
        Args: {
          p_id: string;
          p_store_id: string;
          p_decision: string;
          p_moderator: string;
          p_note: string;
        };
        Returns: Json;
      };
      approved_product_review_media: {
        Args: { p_id: string };
        Returns: { image_path: string; image_mime: string }[];
      };
    };
  };
};
const db = supabaseAdmin as unknown as SupabaseClient<ReviewDatabase>;
const privateHeaders = {
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
};
const json = (data: unknown, status = 200) =>
  Response.json(data, { status, headers: privateHeaders });
class ReviewInputError extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message);
  }
}

async function limitedBody(request: Request): Promise<ArrayBuffer> {
  const length = Number(request.headers.get("content-length"));
  if (Number.isFinite(length) && length > REVIEW_REQUEST_MAX_BYTES)
    throw new ReviewInputError("A imagem é muito grande. Escolha uma foto de até 2 MB.", 413);
  if (!request.body) throw new ReviewInputError("Confira os dados da avaliação.");
  const reader = request.body.getReader(),
    chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.length;
    if (total > REVIEW_REQUEST_MAX_BYTES) {
      await reader.cancel();
      throw new ReviewInputError("A imagem é muito grande. Escolha uma foto de até 2 MB.", 413);
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(total);
  let at = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, at);
    at += chunk.length;
  }
  return bytes.buffer;
}
const hex = (value: ArrayBuffer) =>
  [...new Uint8Array(value)].map((v) => v.toString(16).padStart(2, "0")).join("");
const digest = async (value: string | ArrayBuffer) =>
  hex(
    await crypto.subtle.digest(
      "SHA-256",
      typeof value === "string" ? new TextEncoder().encode(value) : value,
    ),
  );
async function clientFingerprint(ip: string) {
  const secret = process.env["SUPABASE_SERVICE_ROLE_KEY"];
  if (!secret) throw new Error(REVIEW_UNAVAILABLE);
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return hex(
    await crypto.subtle.sign("HMAC", key, new TextEncoder().encode("product-review-v1:" + ip)),
  );
}
/** Inspect dimensions without decoding untrusted images or adding a server imaging dependency. */
export function reviewImageMetadata(
  bytes: Uint8Array,
): { mime: string; width: number; height: number } | null {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength),
    text = (start: number, end: number) => new TextDecoder().decode(bytes.slice(start, end));
  let mime = "",
    width = 0,
    height = 0;
  if (
    bytes.length >= 24 &&
    [137, 80, 78, 71, 13, 10, 26, 10].every((v, i) => bytes[i] === v) &&
    text(12, 16) === "IHDR"
  ) {
    mime = "image/png";
    width = view.getUint32(16);
    height = view.getUint32(20);
  } else if (bytes.length >= 30 && text(0, 4) === "RIFF" && text(8, 12) === "WEBP") {
    mime = "image/webp";
    const kind = text(12, 16);
    if (kind === "VP8X") {
      width = 1 + bytes[24]! + (bytes[25]! << 8) + (bytes[26]! << 16);
      height = 1 + bytes[27]! + (bytes[28]! << 8) + (bytes[29]! << 16);
    } else if (kind === "VP8L" && bytes[20] === 47) {
      const n = view.getUint32(21, true);
      width = (n & 0x3fff) + 1;
      height = ((n >>> 14) & 0x3fff) + 1;
    } else if (kind === "VP8 " && bytes[23] === 157 && bytes[24] === 1 && bytes[25] === 42) {
      width = view.getUint16(26, true) & 0x3fff;
      height = view.getUint16(28, true) & 0x3fff;
    }
  } else if (bytes.length >= 12 && bytes[0] === 255 && bytes[1] === 216) {
    mime = "image/jpeg";
    let at = 2;
    while (at + 3 < bytes.length) {
      if (bytes[at] !== 255) break;
      while (bytes[at] === 255) at++;
      const marker = bytes[at++]!;
      if (marker === 218 || marker === 217) break;
      if (marker === 1 || (marker >= 208 && marker <= 216)) continue;
      if (at + 2 > bytes.length) break;
      const length = view.getUint16(at);
      if (length < 2 || at + length > bytes.length) break;
      if (
        [192, 193, 194, 195, 197, 198, 199, 201, 202, 203, 205, 206, 207].includes(marker) &&
        length >= 8
      ) {
        height = view.getUint16(at + 3);
        width = view.getUint16(at + 5);
        break;
      }
      at += length;
    }
  }
  return mime &&
    width > 0 &&
    height > 0 &&
    width <= 12000 &&
    height <= 12000 &&
    width * height <= 20_000_000
    ? { mime, width, height }
    : null;
}
function databaseError(error: { message?: string } | null) {
  if (error?.message?.includes("review_rate_limited"))
    return new ReviewInputError(
      "Você já enviou várias avaliações recentemente. Aguarde um pouco e tente novamente.",
      429,
    );
  if (error?.message?.includes("review_product_unavailable"))
    return new ReviewInputError("Este produto não está disponível para receber avaliações.", 404);
  if (error?.message?.includes("review_request_conflict"))
    return new ReviewInputError(
      "Este envio já está em processamento. Confira os dados e tente novamente.",
      409,
    );
  return new Error(REVIEW_UNAVAILABLE);
}
export async function submitProductReviewRequest(request: Request): Promise<Response> {
  try {
    if (request.method !== "POST") return json({ ok: false, error: "Método não permitido." }, 405);
    const origin = request.headers.get("origin"),
      site = request.headers.get("sec-fetch-site");
    if (
      !origin ||
      origin !== new URL(request.url).origin ||
      (site && site !== "same-origin" && site !== "none")
    )
      return json(
        {
          ok: false,
          error: "Não foi possível validar o envio. Atualize a página e tente novamente.",
        },
        403,
      );
    const contentType = request.headers.get("content-type") ?? "";
    if (!contentType.toLowerCase().startsWith("multipart/form-data;") || contentType.length > 250)
      throw new ReviewInputError("Confira os dados da avaliação.");
    const form = await new Response(await limitedBody(request), {
      headers: { "content-type": contentType },
    }).formData();
    if (String(form.get("website") ?? "").trim())
      throw new ReviewInputError("Não foi possível validar o envio.");
    const parsed = reviewSubmissionSchema.safeParse(
      Object.fromEntries(
        ["request_id", "product_id", "name", "email", "rating", "title", "text"].map((key) => [
          key,
          form.get(key) ?? "",
        ]),
      ),
    );
    if (!parsed.success)
      throw new ReviewInputError(
        parsed.error.issues[0]?.message ?? "Confira os dados da avaliação.",
      );
    const fields = parsed.data,
      raw = form.get("image");
    let image: File | null = null,
      mime: string | null = null,
      imageHash: string | null = null;
    if (raw !== null) {
      if (typeof raw === "string" || !raw.size || raw.size > REVIEW_IMAGE_MAX_BYTES)
        throw new ReviewInputError("Escolha uma imagem JPG, PNG ou WebP de até 2 MB.");
      const bytes = await raw.arrayBuffer(),
        info = reviewImageMetadata(new Uint8Array(bytes));
      if (!info || (raw.type && raw.type !== info.mime))
        throw new ReviewInputError("Escolha uma imagem JPG, PNG ou WebP válida.");
      image = raw;
      mime = info.mime;
      imageHash = await digest(bytes);
    }
    const { request_id, ...payload } = fields;
    const payloadHash = await digest(
      JSON.stringify({ ...payload, image_mime: mime, image_hash: imageHash }),
    );
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("cf-connecting-ip") ||
      "unknown";
    const reserved = await db.rpc("reserve_product_review_submission", {
      p_id: request_id,
      p_store_id: ROOT_STOREFRONT_ID,
      p_product_id: fields.product_id,
      p_name: fields.name,
      p_email: fields.email || null,
      p_title: fields.title,
      p_body: fields.text,
      p_rating: fields.rating,
      p_payload_hash: payloadHash,
      p_fingerprint: await clientFingerprint(ip),
      p_image_mime: mime,
    });
    if (reserved.error) throw databaseError(reserved.error);
    const claim = reserved.data as { status?: string; image_path?: string | null } | null;
    if (!claim || !["uploading", "pending", "approved", "rejected"].includes(claim.status ?? ""))
      throw new Error(REVIEW_UNAVAILABLE);
    if (claim.status === "uploading") {
      if (image) {
        const path = claim.image_path;
        if (!path || !path.startsWith(`${ROOT_STOREFRONT_ID}/${fields.product_id}/${request_id}.`))
          throw new Error(REVIEW_UNAVAILABLE);
        const uploaded = await supabaseAdmin.storage
          .from(REVIEW_BUCKET)
          .upload(path, image, { contentType: mime!, upsert: true, cacheControl: "0" });
        if (uploaded.error) throw new Error(REVIEW_UNAVAILABLE);
      }
      const completed = await db.rpc("complete_product_review_submission", {
        p_id: request_id,
        p_store_id: ROOT_STOREFRONT_ID,
        p_payload_hash: payloadHash,
      });
      if (completed.error) throw databaseError(completed.error);
      if (completed.data !== true) throw new Error(REVIEW_UNAVAILABLE);
    }
    return json(
      { ok: true, message: REVIEW_SUCCESS, description: REVIEW_SUCCESS_DESCRIPTION },
      201,
    );
  } catch (error) {
    return json(
      { ok: false, error: error instanceof ReviewInputError ? error.message : REVIEW_UNAVAILABLE },
      error instanceof ReviewInputError ? error.status : 503,
    );
  }
}

const scopeStore = (storeId: string) => {
  if (storeId !== ROOT_STOREFRONT_ID)
    throw new Error("O recebimento de avaliações não está disponível nesta loja.");
};
async function productNames(storeId: string, ids: string[]) {
  if (!ids.length) return new Map<string, string>();
  const result = await supabaseAdmin
    .from("products")
    .select("id,title,name")
    .eq("store_id", storeId)
    .in("id", ids);
  if (result.error) throw new Error("Não foi possível carregar os produtos.");
  return new Map((result.data ?? []).map((p) => [p.id, p.title || p.name]));
}
function item(row: ReviewQueueRow, names: Map<string, string>): ReviewSubmissionItem {
  return {
    id: row.id,
    product_id: row.product_id,
    product_name: names.get(row.product_id) || "Produto",
    name: row.name,
    rating: row.rating,
    title: row.title,
    excerpt: row.body.slice(0, 160),
    status: row.status as ReviewSubmissionStatus,
    created_at: row.created_at,
    moderated_at: row.moderated_at,
  };
}
export async function listReviewSubmissions(
  storeId: string,
  status: ReviewSubmissionStatus,
  page: number,
  productId?: string,
): Promise<ReviewSubmissionList> {
  scopeStore(storeId);
  let query = db
    .from("product_review_submissions")
    .select("id,product_id,name,rating,title,body,status,created_at,moderated_at", {
      count: "exact",
    })
    .eq("store_id", storeId)
    .eq("status", status);
  if (productId) query = query.eq("product_id", productId);
  const result = await query
    .order("created_at", { ascending: false })
    .order("id")
    .range(page * 20, page * 20 + 19);
  if (result.error) throw new Error("Não foi possível carregar as avaliações recebidas.");
  const rows = result.data ?? [],
    names = await productNames(storeId, [...new Set(rows.map((r) => r.product_id))]);
  return {
    items: rows.map((r) => item(r as ReviewQueueRow, names)),
    total: result.count ?? 0,
    page,
    page_size: 20,
  };
}
async function privateReview(storeId: string, id: string): Promise<ReviewQueueRow> {
  scopeStore(storeId);
  const result = await db
    .from("product_review_submissions")
    .select("*")
    .eq("store_id", storeId)
    .eq("id", id)
    .neq("status", "uploading")
    .maybeSingle();
  if (result.error || !result.data) throw new Error("Avaliação não encontrada nesta loja.");
  return result.data;
}
export async function readReviewSubmission(
  storeId: string,
  id: string,
): Promise<ReviewSubmissionDetail> {
  const row = await privateReview(storeId, id),
    names = await productNames(storeId, [row.product_id]);
  return {
    ...item(row, names),
    email: row.email,
    text: row.body,
    has_image: !!row.image_path,
    moderation_note: row.moderation_note,
  };
}
export async function reviewSubmissionImageUrl(storeId: string, id: string) {
  const row = await privateReview(storeId, id);
  if (!row.image_path || !row.image_path.startsWith(`${storeId}/${row.product_id}/${id}.`))
    throw new Error("Esta avaliação não tem imagem.");
  const signed = await supabaseAdmin.storage
    .from(REVIEW_BUCKET)
    .createSignedUrl(row.image_path, 120);
  if (signed.error || !signed.data?.signedUrl) throw new Error("Não foi possível abrir a imagem.");
  return { url: signed.data.signedUrl };
}
export async function moderateReviewSubmission(
  storeId: string,
  id: string,
  decision: "approved" | "rejected",
  moderator: string,
  note: string,
) {
  scopeStore(storeId);
  const result = await db.rpc("moderate_product_review_submission", {
    p_store_id: storeId,
    p_id: id,
    p_decision: decision,
    p_moderator: moderator,
    p_note: note,
  });
  if (result.error) {
    if (result.error.message.includes("review_catalog_limit"))
      throw new Error("Este produto atingiu o limite de avaliações cadastradas.");
    if (result.error.message.includes("review_already_moderated"))
      throw new Error("Esta avaliação já foi analisada. Atualize a lista.");
    throw new Error("Não foi possível salvar a decisão. Tente novamente.");
  }
  return { ok: true as const };
}
export async function approvedReviewImageResponse(filename: string): Promise<Response> {
  const match = filename.match(
    /^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\.(jpg|png|webp)$/i,
  );
  const notFound = () =>
    new Response("Imagem não encontrada.", {
      status: 404,
      headers: { "Cache-Control": "no-store" },
    });
  if (!match) return notFound();
  const result = await db.rpc("approved_product_review_media", { p_id: match[1]! });
  const row = result.data?.[0];
  const extension: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
  };
  if (
    result.error ||
    !row ||
    !row.image_path.startsWith(ROOT_STOREFRONT_ID + "/") ||
    extension[row.image_mime] !== match[2]?.toLowerCase()
  )
    return notFound();
  const file = await supabaseAdmin.storage.from(REVIEW_BUCKET).download(row.image_path);
  if (file.error || !file.data) return notFound();
  return new Response(await file.data.arrayBuffer(), {
    headers: {
      "Content-Type": row.image_mime,
      "Cache-Control": "private, max-age=300",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
    },
  });
}
