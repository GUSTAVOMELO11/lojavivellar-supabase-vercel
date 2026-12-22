import { policyHead } from '@/lib/storefront-seo';
import { createFileRoute, notFound } from "@tanstack/react-router";
import { PolicyPage } from "@/components/store/PolicyPage";
import { getStoreSettings } from "@/lib/store.functions";
export const Route=createFileRoute("/politica-de-privacidade")({
 validateSearch:(search:Record<string,unknown>)=>({loja:typeof search["loja"]==="string"?search["loja"]:undefined}),
 loaderDeps:({search})=>({loja:search.loja}),
 loader:async({deps})=>{const store=await getStoreSettings(deps.loja?{data:{slug:deps.loja}}:undefined);if(!store)throw notFound();return store;},
 head: ({ loaderData }) => policyHead(loaderData, 'privacy'),
 component:()=>{const store=Route.useLoaderData();return <PolicyPage store={store} title="Política de Privacidade" content={store.policies.privacy}/>;}
});
