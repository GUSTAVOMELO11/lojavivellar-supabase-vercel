import { createServerFn } from "@tanstack/react-start";
import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
import { requireAdminAuth } from "./admin-auth-middleware";
import { ROOT_STOREFRONT_ID } from "./storefront-urls";
const scope = z.object({ store_id: z.string().uuid() });
const target = scope.extend({ id: z.string().uuid() });
async function authorize(
  context: { userId: string; supabase: SupabaseClient<Database> },
  storeId: string,
) {
  if (storeId !== ROOT_STOREFRONT_ID) throw new Error("Avaliações não disponíveis nesta loja.");
  const role = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
  if (role.error || !role.data) throw new Error("Acesso restrito ao administrador.");
  const store = await context.supabase
    .from("store_settings")
    .select("id")
    .eq("id", storeId)
    .maybeSingle();
  if (store.error || !store.data) throw new Error("Loja não encontrada.");
}
export const getReviewSubmissions = createServerFn({ method: "POST" })
  .middleware([requireAdminAuth])
  .inputValidator((d: unknown) =>
    scope
      .extend({
        status: z.enum(["pending", "approved", "rejected"]),
        page: z.number().int().min(0).max(10000).default(0),
        product_id: z.string().uuid().optional(),
      })
      .parse(d),
  )
  .handler(async ({ data, context }) => {
    await authorize(context, data.store_id);
    const { listReviewSubmissions } = await import("./review-submissions.server");
    return listReviewSubmissions(data.store_id, data.status, data.page, data.product_id);
  });
export const getReviewSubmission = createServerFn({ method: "POST" })
  .middleware([requireAdminAuth])
  .inputValidator((d: unknown) => target.parse(d))
  .handler(async ({ data, context }) => {
    await authorize(context, data.store_id);
    const { readReviewSubmission } = await import("./review-submissions.server");
    return readReviewSubmission(data.store_id, data.id);
  });
export const getReviewSubmissionImage = createServerFn({ method: "POST" })
  .middleware([requireAdminAuth])
  .inputValidator((d: unknown) => target.parse(d))
  .handler(async ({ data, context }) => {
    await authorize(context, data.store_id);
    const { reviewSubmissionImageUrl } = await import("./review-submissions.server");
    return reviewSubmissionImageUrl(data.store_id, data.id);
  });
export const moderateReview = createServerFn({ method: "POST" })
  .middleware([requireAdminAuth])
  .inputValidator((d: unknown) =>
    target
      .extend({
        decision: z.enum(["approved", "rejected"]),
        note: z.string().trim().max(500).default(""),
      })
      .parse(d),
  )
  .handler(async ({ data, context }) => {
    await authorize(context, data.store_id);
    const { moderateReviewSubmission } = await import("./review-submissions.server");
    return moderateReviewSubmission(
      data.store_id,
      data.id,
      data.decision,
      context.userId,
      data.note,
    );
  });
