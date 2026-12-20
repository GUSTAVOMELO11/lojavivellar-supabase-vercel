import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { ROOT_STOREFRONT_ID } from "@/lib/storefront-urls";
import { routeTree } from "./routeTree.gen";

type ProductDescriptionHydration = { vivellarDescription?: { id: string; slug: string } };

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    defaultPreload: "intent",
    dehydrate: (): ProductDescriptionHydration => {
      const match = router.state.matches.find((item) => item.routeId === "/produto/$slug");
      const data = match?.loaderData;
      if (data?.store?.id !== ROOT_STOREFRONT_ID || !data.product) return {};
      return { vivellarDescription: { id: data.product.id, slug: data.product.slug } };
    },
    async hydrate(data) {
      const product = (data as ProductDescriptionHydration | undefined)?.vivellarDescription;
      if (!product) return;
      // Only the displayed description's small module is needed; keep the
      // already-visible SSR content in place while preparing hydration.
      try {
        const { preloadVivellarProductDescription } = await import("@/components/sn/VivellarProductDescription");
        await preloadVivellarProductDescription(ROOT_STOREFRONT_ID, product);
      } catch {
        // If an asset fails, keep the application's normal lazy/error recovery.
      }
    },
  });

  return router;
};
