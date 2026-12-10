import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { ReviewSubmissionsPanel } from "@/components/admin/ReviewSubmissionsPanel";
export const Route = createFileRoute("/_authenticated/admin/avaliacoes")({
  validateSearch: (s) =>
    z
      .object({
        store_id: z.string().uuid().optional().catch(undefined),
        product_id: z.string().uuid().optional().catch(undefined),
      })
      .parse(s),
  head: () => ({
    meta: [
      { title: "Avaliações recebidas | Administração" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ReviewModerationPage,
});
function ReviewModerationPage() {
  const { store_id, product_id } = Route.useSearch();
  return (
    <main className="mx-auto max-w-5xl space-y-5 px-4 py-6 sm:px-6">
      {store_id ? (
        <>
          <Link
            to="/admin/loja/$storeId"
            params={{ storeId: store_id }}
            className="inline-block text-sm text-muted-foreground"
          >
            ← Voltar à loja
          </Link>
          {product_id && (
            <Link
              to="/admin/avaliacoes"
              search={{ store_id }}
              className="ml-4 text-sm text-primary"
            >
              Todos os produtos
            </Link>
          )}
          <ReviewSubmissionsPanel
            key={`${store_id}:${product_id ?? "all"}`}
            storeId={store_id}
            productId={product_id}
          />
        </>
      ) : (
        <>
          <h1 className="text-2xl font-semibold">Avaliações recebidas</h1>
          <p>Selecione uma loja para analisar as avaliações.</p>
          <Link to="/admin" className="inline-block text-primary">
            Selecionar loja
          </Link>
        </>
      )}
    </main>
  );
}
