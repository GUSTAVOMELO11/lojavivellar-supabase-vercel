import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { xcodeSettings } from "@/lib/xcode.functions";

const labels: Record<string, string> = {
  queued: "Na fila",
  sending: "Enviando",
  sent: "Aceito pela Xcode Track",
  failed: "Falha",
  retry: "Nova tentativa agendada",
  uncertain: "Conferir na Xcode Track",
  skipped: "Ignorado",
};
export function XcodeTracking({ storeId }: { storeId: string }) {
  const action = useServerFn(xcodeSettings);
  const query = useQuery({
    queryKey: ["xcode", storeId],
    queryFn: () => action({ data: { store_id: storeId } }),
  });
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const row = query.data;
  if (!row)
    return (
      <p className="mt-4 text-sm">
        {query.isError ? "Erro ao carregar a Xcode Track." : "Carregando Xcode Track…"}
      </p>
    );
  return (
    <section
      aria-label="Xcode Track"
      className="mt-4 space-y-3 rounded-xl border bg-card p-4 text-sm"
    >
      <div className="flex justify-between">
        <h3 className="font-semibold">Xcode Track Rastreio</h3>
        <span>{row.enabled ? "Ativa" : "Desativada"}</span>
      </div>
      <p className="text-xs text-muted-foreground">
        Apenas novas vendas pagas. Configure os avisos na Xcode Track. Ativar duas plataformas pode
        gerar rastreios em duplicidade.
      </p>
      <form
        key={String(row.enabled)}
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
              row.configured ? "Salvo • preencha para substituir" : "Cole a URL da Xcode Track"
            }
          />
        </label>
        <label>
          <input name="enabled" type="checkbox" defaultChecked={row.enabled} /> Enviar pedidos pagos
          à Xcode Track
        </label>
        <Button type="submit" disabled={busy}>
          Salvar Xcode Track
        </Button>
        {notice && <p role="status">{notice}</p>}
      </form>
      <details>
        <summary className="cursor-pointer">Últimos envios da Xcode Track</summary>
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
