import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Check, ChevronLeft, ChevronRight, Image, Loader2, RefreshCw, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  getReviewSubmission,
  getReviewSubmissionImage,
  getReviewSubmissions,
  moderateReview,
} from "@/lib/review-moderation.functions";
import { REVIEW_STATUSES, type ReviewSubmissionStatus } from "@/lib/review-submissions";
const date = (v: string) => new Date(v).toLocaleString("pt-BR");
export function ReviewSubmissionsPanel({
  storeId,
  productId,
}: {
  storeId: string;
  productId?: string | undefined;
}) {
  const [status, setStatus] = useState<ReviewSubmissionStatus>("pending"),
    [page, setPage] = useState(0),
    [selected, setSelected] = useState(""),
    [note, setNote] = useState(""),
    [busy, setBusy] = useState(false),
    [actionError, setActionError] = useState(""),
    [imageUrl, setImageUrl] = useState("");
  const cache = useQueryClient(),
    list = useServerFn(getReviewSubmissions),
    detail = useServerFn(getReviewSubmission),
    image = useServerFn(getReviewSubmissionImage),
    moderate = useServerFn(moderateReview);
  const query = useQuery({
    queryKey: ["review-submissions", storeId, status, page, productId],
    queryFn: () =>
      list({
        data: { store_id: storeId, status, page, ...(productId ? { product_id: productId } : {}) },
      }),
  });
  const current = useQuery({
    queryKey: ["review-submission", storeId, selected],
    enabled: !!selected,
    queryFn: () => detail({ data: { store_id: storeId, id: selected } }),
  });
  const row = current.data?.id === selected ? current.data : undefined;
  const select = (id: string) => {
    if (busy) return;
    setSelected(id);
    setNote("");
    setActionError("");
    setImageUrl("");
  };
  async function decide(decision: "approved" | "rejected") {
    if (!row || busy) return;
    const id = row.id;
    setBusy(true);
    setActionError("");
    try {
      await moderate({ data: { store_id: storeId, id, decision, note } });
      await Promise.all([
        cache.invalidateQueries({ queryKey: ["review-submissions", storeId] }),
        cache.invalidateQueries({ queryKey: ["review-submission", storeId, id] }),
      ]);
      setSelected("");
      setImageUrl("");
      toast.success(
        decision === "approved"
          ? "Avaliação aprovada e publicada."
          : "Avaliação rejeitada. Ela não será exibida na loja.",
      );
    } catch (e) {
      setActionError(e instanceof Error ? e.message : "Não foi possível salvar a decisão.");
    } finally {
      setBusy(false);
    }
  }
  async function showImage() {
    if (!row || busy) return;
    const id = row.id;
    setBusy(true);
    setActionError("");
    try {
      const result = await image({ data: { store_id: storeId, id } });
      setImageUrl(result.url);
    } catch (e) {
      setActionError(e instanceof Error ? e.message : "Não foi possível abrir a imagem.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Avaliações recebidas</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Analise os comentários enviados pelos clientes. Somente as avaliações aprovadas aparecem
            na loja. O e-mail e as imagens pendentes são privados.
          </p>
        </div>
        <Button variant="outline" disabled={query.isFetching} onClick={() => void query.refetch()}>
          <RefreshCw size={16} />
          Atualizar
        </Button>
      </div>
      <div role="group" aria-label="Situação das avaliações" className="flex flex-wrap gap-2">
        {(Object.keys(REVIEW_STATUSES) as ReviewSubmissionStatus[]).map((s) => (
          <Button
            key={s}
            type="button"
            variant={status === s ? "default" : "outline"}
            aria-pressed={status === s}
            disabled={busy}
            onClick={() => {
              setStatus(s);
              setPage(0);
              select("");
            }}
          >
            {REVIEW_STATUSES[s]}
          </Button>
        ))}
      </div>
      {query.error && (
        <p role="alert" className="rounded-lg border border-destructive p-4 text-sm">
          {query.error.message}
        </p>
      )}
      {query.isFetching && !query.data && (
        <p role="status" className="flex items-center gap-2 text-sm">
          <Loader2 size={16} />
          Carregando avaliações…
        </p>
      )}
      {query.data && (
        <>
          {!query.data.items.length ? (
            <p className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
              Nenhuma avaliação{" "}
              {status === "pending" ? "pendente" : status === "approved" ? "aprovada" : "rejeitada"}{" "}
              nesta página.
            </p>
          ) : (
            <div className="grid gap-3">
              {query.data.items.map((item) => (
                <article key={item.id} className="rounded-xl border border-border bg-card p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <strong className="block break-words text-sm">{item.name}</strong>
                      <span className="mt-1 block text-xs text-muted-foreground">
                        {item.product_name} · {date(item.created_at)}
                      </span>
                      <span
                        className="mt-2 inline-block text-sm font-semibold"
                        aria-label={`Nota ${item.rating} de 5`}
                      >
                        {item.rating}/5 ★
                      </span>
                    </div>
                    <Button variant="outline" disabled={busy} onClick={() => select(item.id)}>
                      Analisar avaliação
                    </Button>
                  </div>
                  {item.title && (
                    <h2 className="mt-3 break-words text-sm font-semibold">{item.title}</h2>
                  )}
                  <p className="mt-2 whitespace-pre-line break-words text-sm text-muted-foreground">
                    {item.excerpt}
                  </p>
                </article>
              ))}
            </div>
          )}
          <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
            <span>
              {query.data.total} avaliação(ões) · página {page + 1}
            </span>
            <div className="flex gap-2">
              <Button
                size="icon"
                variant="outline"
                aria-label="Página anterior"
                disabled={!page || query.isFetching}
                onClick={() => setPage((p) => p - 1)}
              >
                <ChevronLeft size={16} />
              </Button>
              <Button
                size="icon"
                variant="outline"
                aria-label="Próxima página"
                disabled={(page + 1) * 20 >= query.data.total || query.isFetching}
                onClick={() => setPage((p) => p + 1)}
              >
                <ChevronRight size={16} />
              </Button>
            </div>
          </div>
        </>
      )}
      <Dialog
        open={!!selected}
        onOpenChange={(open) => {
          if (!open && !busy) select("");
        }}
      >
        <DialogContent
          closeLabel="Fechar"
          aria-describedby={undefined}
          className="max-h-[90svh] max-w-lg overflow-y-auto"
        >
          <DialogHeader>
            <DialogTitle>Analisar avaliação</DialogTitle>
          </DialogHeader>
          {current.isFetching && !row && <p role="status">Carregando avaliação…</p>}
          {current.error && <p role="alert">{current.error.message}</p>}
          {row && (
            <div className="space-y-4 text-sm">
              <dl className="grid gap-2">
                <div>
                  <dt className="font-semibold">Produto</dt>
                  <dd>{row.product_name}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Cliente</dt>
                  <dd className="break-words">{row.name}</dd>
                </div>
                <div>
                  <dt className="font-semibold">E-mail (privado)</dt>
                  <dd className="break-all">{row.email || "Não informado"}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Nota</dt>
                  <dd>{row.rating}/5</dd>
                </div>
                <div>
                  <dt className="font-semibold">Situação</dt>
                  <dd>{REVIEW_STATUSES[row.status]}</dd>
                </div>
              </dl>
              {row.title && <h3 className="break-words font-semibold">{row.title}</h3>}
              <p className="whitespace-pre-line break-words">{row.text}</p>
              {row.has_image &&
                (imageUrl ? (
                  <img
                    src={imageUrl}
                    alt="Imagem enviada com a avaliação"
                    className="mx-auto max-h-80 max-w-full rounded-md object-contain"
                  />
                ) : (
                  <Button variant="outline" disabled={busy} onClick={() => void showImage()}>
                    <Image size={16} />
                    Ver imagem privada
                  </Button>
                ))}
              {row.status === "pending" && (
                <>
                  <label className="block text-xs font-medium">
                    Observação interna (opcional)
                    <textarea
                      rows={2}
                      maxLength={500}
                      value={note}
                      disabled={busy}
                      onChange={(e) => setNote(e.target.value)}
                      className="mt-1 w-full rounded-md border border-input bg-background p-2 text-sm"
                    />
                  </label>
                  <p className="text-xs text-muted-foreground">
                    Aprovar publica o comentário e a imagem neste produto. Isso não atribui o selo
                    de compra confirmada.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Button disabled={busy} onClick={() => void decide("approved")}>
                      <Check size={16} />
                      Aprovar e publicar
                    </Button>
                    <Button
                      variant="outline"
                      disabled={busy}
                      onClick={() => void decide("rejected")}
                    >
                      <X size={16} />
                      Rejeitar avaliação
                    </Button>
                  </div>
                </>
              )}
              {row.status !== "pending" && row.moderation_note && (
                <p className="rounded-md bg-muted p-3 text-xs">
                  Observação interna: {row.moderation_note}
                </p>
              )}
              {actionError && (
                <p role="alert" className="text-destructive">
                  {actionError}
                </p>
              )}
              {busy && <p role="status">Salvando…</p>}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
