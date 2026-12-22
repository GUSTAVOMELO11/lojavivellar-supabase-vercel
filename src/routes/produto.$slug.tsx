import { productHead, publicProductCopy } from '@/lib/product-seo';
import { missingPageHead } from '@/lib/storefront-seo';
import { resolveProductDetailsStarter } from "@/lib/product-details-starters";
import { normalizeProductDetailsPage } from "@/lib/product-custom-page";
import { createFileRoute, notFound } from "@tanstack/react-router";

import { preloadVivellarProductDescription } from "@/components/sn/VivellarProductDescription";
import { SnProductPage as ProductPage } from "@/components/sn/SnProductPage";
import { getProductBySlug, getStoreSettings } from "@/lib/store.functions";
import { retryOnNetworkError } from "@/lib/retry-fetch";
import { ProductLoadError } from "@/components/sn/ProductLoadError";

export const Route = createFileRoute("/produto/$slug")({
  loader: async ({ params }) => {
    const [product, store] = await Promise.all([
      retryOnNetworkError(() => getProductBySlug({ data: { slug: params.slug } })),
      retryOnNetworkError(() => getStoreSettings({ data: { productSlug: params.slug } })),
    ]);
    if (!product) throw notFound();
    if (import.meta.env.SSR && store?.id) {
      // Embed the published landing, including editor sections, in this HTML.
      // React can hydrate its Suspense boundaries independently of the buy controls.
      const page = normalizeProductDetailsPage(resolveProductDetailsStarter(store.home?.product_pages, store.id, product));
      await preloadVivellarProductDescription(store.id, product, page?.mode === "custom" && page.sections.length > 0)?.catch(() => undefined);
    }
    return { product: publicProductCopy(product, store?.id), store: store! };
  },
  staleTime: 30_000,
  headers: ({ loaderData }) => loaderData?.product?.id && loaderData.store?.id ? { 'X-Storefront-Document': 'product' } : {},
  head: ({ loaderData }) => loaderData?.product && loaderData.store?.id
    ? productHead(loaderData.product, loaderData.store)
    : missingPageHead(),
  notFoundComponent: () => (
    <div className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <h1 className="text-[20px] font-extrabold">Produto não encontrado</h1>
        <p className="mt-2 text-[13.5px] text-muted-foreground">
          Este produto saiu do ar ou o endereço está incorreto.
        </p>
      </div>
    </div>
  ),
  errorComponent: ({ reset }) => <ProductLoadError reset={reset} />,
  component: ProductRoute,
});

function ProductRoute() {
  const { product, store } = Route.useLoaderData();
  return <ProductPage product={product} store={store} />;
}
