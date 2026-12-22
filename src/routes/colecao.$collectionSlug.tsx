import { createFileRoute } from '@tanstack/react-router';
import { PublicCollectionPage } from '@/components/store/CollectionPage';
import { publicCollectionQuery, collectionPageHead } from '@/lib/public-collection';
import { ROOT_STOREFRONT_SLUG } from '@/lib/storefront-urls';

export const Route=createFileRoute('/colecao/$collectionSlug')({
  loader:({params,context})=>context.queryClient.fetchQuery(publicCollectionQuery(ROOT_STOREFRONT_SLUG,params.collectionSlug)),
  headers:({loaderData})=>loaderData?.store?.id&&loaderData.collection?.id?{'X-Storefront-Document':'collection'}:{},
  head:({loaderData})=>collectionPageHead(loaderData),
  errorComponent:()=> <div className="grid min-h-screen place-items-center text-sm">Não foi possível carregar esta coleção.</div>,
  notFoundComponent:()=> <div className="grid min-h-screen place-items-center text-sm">Coleção não encontrada.</div>,
  component:CollectionPage,
});
function CollectionPage() {
  return <PublicCollectionPage data={Route.useLoaderData()} />;
}
