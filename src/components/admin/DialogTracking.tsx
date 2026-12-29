import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { dialogSettings } from "@/lib/dialog.functions";

const labels: Record<string, string> = {
  queued: "Na fila",
  sending: "Enviando",
  sent: "Aceito pela DiaLOG",
  failed: "Falha",
  retry: "Nova tentativa agendada",
  uncertain: "Conferir na DiaLOG",
  skipped: "Ignorado",
};
export function DialogTracking({ storeId }: { storeId: string }) {
  const action = useServerFn(dialogSettings);
  const query = useQuery({
    queryKey: ["dialog", storeId],
    queryFn: () => action({ data: { store_id: storeId } }),
  });
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const row = query.data;
  if (!row)
    return (
      <p className="mt-4 text-sm">
        {query.isError ? "Erro ao carregar a DiaLOG." : "Carregando DiaLOG…"}
      </p>
    );
  return (
    <section aria-label="DiaLOG" className="mt-4 space-y-3 rounded-xl border bg-card p-4 text-sm">
      <div className="flex justify-between">
        <h3 className="font-semibold">DiaLOG Rastreio</h3>
        <span>{row.enabled ? "Ativa" : "Desativada"}</span>
      </div>
      <p className="text-xs text-muted-foreground">
        Apenas novas vendas pagas. Configure os avisos por e-mail na DiaLOG. Ativar duas plataformas
        pode gerar rastreios em duplicidade.
      </p>
      <form
        key={String(row.enabled) + String(row.signed)}
        className="grid gap-3"
        onSubmit={async (event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const values = new FormData(form);
          setBusy(true);
          try {
            await action({
              data: {
                store_id: storeId,
                settings: {
                  enabled: values.has("enabled"),
                  webhook: String(values.get("webhook")),
                  key: String(values.get("key")),
                  clearKey: values.has("clear"),
                },
              },
            });
            form.reset();
            await query.refetch();
            setNotice("Configuração salva.");
          } catch {
            setNotice("Confira o webhook de vendas pagas e tente novamente.");
          } finally {
            setBusy(false);
          }
        }}
      >
        <label>
          Webhook de vendas pagas
          <input
            name="webhook"
            type="password"
            autoComplete="new-password"
            className="mt-1 w-full rounded-md border bg-background p-2"
            placeholder={
              row.configured ? "Salvo • preencha para substituir" : "Cole a URL da DiaLOG"
            }
          />
        </label>
        <label>
          Token para assinatura HMAC-SHA256 (opcional)
          <input
            type="password"
            name="key"
            autoComplete="new-password"
            className="mt-1 w-full rounded-md border bg-background p-2"
            placeholder={
              row.signed ? "Salvo • preencha para substituir" : "Mesmo token configurado na DiaLOG"
            }
          />
        </label>
        {row.signed && (
          <label>
            <input name="clear" type="checkbox" /> Remover assinatura
          </label>
        )}
        <label>
          <input name="enabled" type="checkbox" defaultChecked={row.enabled} /> Enviar pedidos pagos
          à DiaLOG
        </label>
        <Button type="submit" disabled={busy}>
          Salvar DiaLOG
        </Button>
        {notice && <p role="status">{notice}</p>}
      </form>
      <details>
        <summary className="cursor-pointer">Últimos envios da DiaLOG</summary>
        <Button
          className="my-2"
          size="sm"
          variant="outline"
          type="button"
          onClick={() => void query.refetch()}
        >
          Atualizar histórico
        </Button>
        {!row.history.length && <p>Nenhum pedido na fila.</p>}
        {row.history.map((item) => (
          <p className="border-t py-2 text-xs" key={item.order_number}>
            {item.order_number} · {labels[item.state]} · Tentativas {item.attempts}{" "}
            {item.http_status && "· HTTP " + item.http_status}
          </p>
        ))}
      </details>
    </section>
  );
}
