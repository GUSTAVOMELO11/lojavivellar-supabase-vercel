import identity from '../../standalone/identity.json';

/** Runtime, cache and installation share the identity of the existing catalog. */
export const ROOT_STOREFRONT_ID = identity.store_id;
export const ROOT_STOREFRONT_SLUG = identity.store_slug;
// The empty installation's old address remains a bookmark, not a second home.
const rootAliases = new Set([ROOT_STOREFRONT_SLUG, 'principal', 'nova-loja']);
export function storeHomePath(slug?: string | null): string {
  return !slug || rootAliases.has(slug) ? '/' : `/loja/${encodeURIComponent(slug)}`;
}
export function storeCollectionPath<T extends { id: string; slug?: string }>(slug: string, collection: T): string {
  const home = storeHomePath(slug);
  return `${home === '/' ? '' : home}/colecao/${encodeURIComponent(collection.slug || collection.id)}`;
}

/** The installed storefront is implicit; other stores retain their selector. */
export function storeTrackingSearch(slug?: string | null) {
  return { loja: slug && slug !== ROOT_STOREFRONT_SLUG ? slug : undefined };
}
export function storeTrackingPath(slug?: string | null): string {
  const { loja } = storeTrackingSearch(slug);
  return `/rastrear-pedido${loja ? `?loja=${encodeURIComponent(loja)}` : ''}`;
}

function rootTrackingAliasHref(url: URL): string | null {
  if (url.pathname !== '/rastrear-pedido' && url.pathname !== '/rastrear-pedido/') return null;
  const stores = url.searchParams.getAll('loja');
  if (!stores.length || stores.some(slug => slug !== ROOT_STOREFRONT_SLUG)) return null;
  // Retain the original campaign encoding and repeated values byte for byte.
  const query = url.search.slice(1).split('&').filter(part => !new URLSearchParams(part).has('loja')).join('&');
  return `/rastrear-pedido${query ? `?${query}` : ''}${url.hash}`;
}

/** Only aliases owned by the root storefront are redirected. */
export function canonicalStorefrontPath(path: string): string | null {
  if (/^\/loja\/?$/.test(path)) return '/';
  const alias = path.match(/^\/loja\/([^/]+)(?:\/colecao\/([^/]+))?\/?$/);
  if (!alias || !rootAliases.has(alias[1]!)) return null;
  return alias[2] ? `/colecao/${alias[2]}` : '/';
}

/** Router locations belong to this app, including its Vercel and custom domains. */
export function storefrontAliasHref(href: string): string | null {
  const url = new URL(href, 'https://store.invalid');
  const tracking = rootTrackingAliasHref(url);
  if (tracking) return tracking;
  const path = canonicalStorefrontPath(url.pathname);
  return path ? `${path}${url.search}${url.hash}` : null;
}
export function canonicalStorefrontHref(href: string): string {
  try {
    const relative = href.startsWith('/') && !href.startsWith('//');
    const url = new URL(href, 'https://www.vivellar.com');
    const own = relative || ['vivellar.com', 'www.vivellar.com', 'vivellar.lovable.app', 'vitrinebrasil.lovable.app'].includes(url.hostname);
    const tracking = rootTrackingAliasHref(url);
    if (tracking && (own || url.hostname === 'vivellar.vercel.app')) return `${relative ? '' : url.origin}${tracking}`;
    if (!own) return href;
    const path = canonicalStorefrontPath(url.pathname);
    if (!path) return href;
    return `${relative ? '' : url.origin}${path}${url.search}${url.hash}`;
  } catch { return href; }
}
export function legacyStorefrontRedirect(request: Request): Response | null {
  if (request.method !== 'GET' && request.method !== 'HEAD') return null;
  const href = storefrontAliasHref(request.url);
  return href ? new Response(null, { status: 308, headers: { Location: href } }) : null;
}
