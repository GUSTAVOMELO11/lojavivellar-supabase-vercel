import { ROOT_STOREFRONT_ID, ROOT_STOREFRONT_SLUG, storeCollectionPath } from './storefront-urls';
import { absolutePath, customPagePath, policies, productPath } from './storefront-seo';

type Catalog = {
  id: string;
  slug: string;
  collections: { id: string; slug?: string; enabled: boolean }[] | null;
  products: { slug: string; active: boolean }[];
  pages: { slug: string; kind: string }[];
};

const validSlug = (slug: string) => typeof slug === 'string' && /^[a-z0-9][a-z0-9-]*$/.test(slug);

export function sitemapXml(store: Catalog) {
  if (store.id !== ROOT_STOREFRONT_ID || store.slug !== ROOT_STOREFRONT_SLUG)
    throw new Error('Unexpected storefront');
  const paths = new Set(['/']);
  for (const collection of store.collections ?? []) {
    if (collection.enabled && validSlug(collection.slug || collection.id))
      paths.add(storeCollectionPath(store.slug, collection));
  }
  for (const product of store.products) {
    // Match the public product loader. Legacy catalog labels may differ from products.active.
    if (product.active && validSlug(product.slug)) paths.add(productPath(product.slug));
  }
  for (const [slug] of Object.values(policies)) paths.add('/' + slug);
  for (const page of store.pages) {
    if (page.kind === 'custom' && validSlug(page.slug)) paths.add(customPagePath(store.slug, page.slug));
  }
  const rows = [...paths].sort().map((path) => '  <url><loc>' + absolutePath(path) + '</loc></url>');
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...rows,
    '</urlset>',
  ].join('\n');
}

/** Anonymous storefront access only. Do not cache an incomplete list on a database error. */
export async function sitemapResponse(method: string): Promise<Response> {
  if (method !== 'GET' && method !== 'HEAD')
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  try {
    const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
    const url = new URL('/rest/v1/store_settings', process.env['SUPABASE_URL']);
    if (!key) throw new Error('No public client');
    url.search = new URLSearchParams({
      select:
        'id,slug,collections:home->collections,products(slug,active),pages:store_pages(kind:content->>kind,slug:content->>slug)',
      id: 'eq.' + ROOT_STOREFRONT_ID,
      active: 'eq.true',
      'products.active': 'eq.true',
    }).toString();
    const headers = new Headers({ apikey: key, accept: 'application/json' });
    if (!key.startsWith('sb_')) headers.set('authorization', 'Bearer ' + key);
    const res = await fetch(url, { headers, signal: AbortSignal.timeout(8000), redirect: 'manual' });
    if (!res.ok) throw new Error('Catalog unavailable');
    const [store] = (await res.json()) as Catalog[];
    if (!store) throw new Error('Store unavailable');
    const body = sitemapXml(store);
    return new Response(method === 'HEAD' ? null : body, {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=0, s-maxage=300, stale-while-revalidate=60',
      },
    });
  } catch {
    return new Response(null, { status: 503, headers: { 'Cache-Control': 'no-store', 'Retry-After': '60' } });
  }
}
