import { absolutePath, missingPageHead, pageHead, structuredData } from '@/lib/storefront-seo';
import { sizedImage } from '@/lib/media-url';
import { createFileRoute } from "@tanstack/react-router";

import { SnHome } from "@/components/sn/SnHome";
import { getStoreSettings, listHomeCardProducts } from "@/lib/store.functions";
import { ROOT_STOREFRONT_ID } from "@/lib/storefront-urls";

export const Route = createFileRoute("/")({
  loader: async () => {
    const [settings, catalog] = await Promise.all([
      getStoreSettings({ data: { storefrontOnly: true } }),
      listHomeCardProducts({ data: { storeId: ROOT_STOREFRONT_ID } }),
    ]);
    const store = settings!;
    // Never expose a catalog when the installation's store is unavailable.
    const products = store?.id === ROOT_STOREFRONT_ID ? catalog : [];
    return { store, products };
  },
  headers: ({ loaderData }) => loaderData?.store?.id ? { 'X-Storefront-Document': 'home' } : {},
  head: ({ loaderData }) => {
    const store = loaderData?.store;
    if (!store?.id) return missingPageHead();
    const banner = store.home?.banners?.[0];
    const photo = banner?.desktop_image || banner?.mobile_image || banner?.image;
    const head = pageHead({
      path: '/', brand: store.name, title: 'Utilidades para casa, cozinha e decoração',
      description: 'Conheça a Vivellar e encontre eletrodomésticos, organizadores, câmeras e utensílios de cozinha. Veja os produtos mais vendidos e as opções de pagamento.',
      image: photo ? sizedImage(photo, 1080) : undefined, imageAlt: store.name,
    });
    return { ...head, scripts: [structuredData({
      '@context': 'https://schema.org', '@type': 'WebSite', name: store.name, url: absolutePath('/'), inLanguage: 'pt-BR',
    })] };
  },
  errorComponent: () => (
    <div className="grid min-h-screen place-items-center px-6 text-center">
      <p className="text-[14px] text-muted-foreground">
        Não conseguimos carregar a loja agora. Atualize a página.
      </p>
    </div>
  ),
  component: Home,
});

function Home() {
  const { store, products } = Route.useLoaderData();
  return <SnHome store={store} products={products} shareHomeCards />;
}
