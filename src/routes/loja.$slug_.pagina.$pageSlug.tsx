import { customPageHead, missingPageHead } from '@/lib/storefront-seo';
import { createFileRoute, notFound } from '@tanstack/react-router';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';
import { getStoreSettings } from '@/lib/store.functions';
import { SnHeader } from '@/components/sn/SnHeader';
import { StoreFooter } from '@/components/store/StoreFooter';
import { StoreTypography } from '@/components/sn/StoreTypography';
import { StorePageContent } from '@/components/store/StorePageContent';
import { SideCartHost } from '@/components/sn/SideCartHost';
import { openSideCart } from '@/lib/cart-drawer';
import { PolicyModel } from '@/components/store/PolicyModel';
import { resolvePolicyPage } from '@/lib/policy-page';
function pageQuery(slug:string,pageSlug:string){return queryOptions({queryKey:['public-store-page',slug,pageSlug],queryFn:async()=>{const store=await getStoreSettings({data:{slug}});const page=store?.pages?.find(p=>p.slug===pageSlug&&p.kind!=='tracking');if(!store||!page)throw notFound();return {store,page};}});}
export const Route=createFileRoute('/loja/$slug_/pagina/$pageSlug')({
  loader:({params,context})=>context.queryClient.ensureQueryData(pageQuery(params.slug,params.pageSlug)),
  head: ({ loaderData }) => loaderData ? customPageHead(loaderData.store, loaderData.page) : missingPageHead(),
  component:StoreCustomPage,
});
function StoreCustomPage(){const {slug,pageSlug}=Route.useParams();const {data}=useSuspenseQuery(pageQuery(slug,pageSlug));return <div className="min-h-screen bg-background font-sn-body text-foreground" data-store-typography><StoreTypography typography={data.store.home?.typography} checkout={data.store.home?.new_checkout}/><SnHeader store={data.store} onCart={openSideCart}/>{(()=>{const model=data.page.kind==='policy'?resolvePolicyPage(data.store.home?.policy_page):null;return model?<main><PolicyModel store={data.store} config={model} title={data.page.title}><StorePageContent page={data.page} store={data.store} hideTitle/></PolicyModel></main>:<main className="mx-auto max-w-4xl px-4 py-8"><StorePageContent page={data.page} store={data.store}/></main>;})()}<StoreFooter store={data.store}/><SideCartHost store={data.store} config={data.store.home?.cart_drawer}/></div>;}