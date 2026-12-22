import { pageHead, missingPageHead } from './storefront-seo';
import { sizedImage } from './media-url';
import { ROOT_STOREFRONT_ID } from './storefront-urls';
import { notFound } from '@tanstack/react-router';
import { queryOptions } from '@tanstack/react-query';
import { getStoreSettings, listActiveProducts } from './store.functions';
import { storeCollectionPath } from './storefront-urls';

export function publicCollectionQuery(slug: string, collectionSlug: string) {
  return queryOptions({
    staleTime: 30_000,
    queryKey: ['public-collection', slug, collectionSlug],
    queryFn: async () => {
      const store = await getStoreSettings({ data: { slug, storefrontOnly: true } });
      const collection = store?.home?.collections?.find((c) => c.enabled && (c.slug || c.id) === collectionSlug);
      if (!store || !collection) throw notFound();
      const products = await listActiveProducts({ data: { storeId: store.id } });
      const byId = new Map(products.map((p) => [p.id, p]));
      return {
        store,
        collection,
        products: collection.product_ids.flatMap((id) => {
          const p = byId.get(id);
          return p ? [p] : [];
        }),
      };
    },
  });
}

const descriptions: Record<string, string> = {
  'mais-vendidos':
    'Veja os produtos mais vendidos da Vivellar para a casa. Compare eletrodomésticos, organizadores e utensílios para escolher o que combina com a sua rotina.',
  cozinha:
    'Explore os utensílios e eletrodomésticos de cozinha da Vivellar. Compare moedores, processadores, panelas e acessórios para preparar suas receitas.',
  'casa-e-decoracao':
    'Encontre peças de decoração e organização para a casa. Veja os detalhes de vasos, bandejas, móveis e acessórios da Vivellar.',
};

export function collectionPageHead(
  data:
    | {
        store: NonNullable<Awaited<ReturnType<typeof getStoreSettings>>>;
        collection: import('./product-types').HomeCollection;
        products?: Awaited<ReturnType<typeof listActiveProducts>>;
      }
    | undefined,
) {
  if (!data) return missingPageHead();
  const { store, collection, products } = data;
  const path = storeCollectionPath(store.slug, collection);
  const photo = collection.image || products?.[0]?.media?.find((item) => item.type === 'image')?.url;
  const description =
    collection.description?.trim() ||
    (store.id === ROOT_STOREFRONT_ID && descriptions[collection.slug ?? '']) ||
    `Confira os produtos da coleção ${collection.title} na ${store.name}.`;
  return pageHead({
    path,
    title: collection.title,
    brand: store.name,
    description,
    image: photo ? sizedImage(photo, 720) : undefined,
  });
}
