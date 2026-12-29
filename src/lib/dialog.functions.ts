import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireAdminAuth } from "./admin-auth-middleware";

const input = z.object({
  store_id: z.uuid(),
  settings: z
    .object({
      enabled: z.boolean(),
      webhook: z.string().trim().max(500),
      key: z.string().trim().max(256),
      clearKey: z.boolean(),
    })
    .optional(),
});

export const dialogSettings = createServerFn({ method: "POST" })
  .middleware([requireAdminAuth])
  .inputValidator((value: unknown) => input.parse(value))
  .handler(async ({ context, data }) => {
    const { data: admin, error } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (error || !admin) throw new Error("Acesso restrito.");
    const { data: store } = await context.supabase
      .from("store_settings")
      .select("id")
      .eq("id", data.store_id)
      .single();
    if (!store) throw new Error("Loja indisponível.");
    const { dialogDb: db, webhookPattern } = await import("./dialog.server");
    const current = await db
      .from("dialog_settings")
      .select("*")
      .eq("store_id", store.id)
      .maybeSingle();
    if (current.error) throw new Error("Erro de leitura.");
    let row = current.data;
    if (data.settings) {
      const { enabled, webhook, key, clearKey } = data.settings;
      const url = webhook || row?.webhook;
      if (!url || !webhookPattern.test(url))
        throw new Error("Confira a URL de vendas pagas da DiaLOG.");
      const saved = await db
        .from("dialog_settings")
        .upsert({
          store_id: store.id,
          enabled,
          webhook: url,
          signing_key: clearKey ? null : key || row?.signing_key || null,
          activated_at:
            row?.enabled && row.webhook === url ? row.activated_at : new Date().toISOString(),
        })
        .select("*")
        .single();
      if (saved.error) throw new Error("Erro ao salvar.");
      row = saved.data;
    }
    const history = await db
      .from("dialog_jobs")
      .select("order_number,state,attempts,http_status")
      .eq("store_id", store.id)
      .order("created_at", { ascending: false })
      .limit(20);
    if (history.error) throw new Error("Erro no histórico.");
    return {
      enabled: Boolean(row?.enabled),
      configured: Boolean(row?.webhook),
      signed: Boolean(row?.signing_key),
      history: history.data,
    };
  });
