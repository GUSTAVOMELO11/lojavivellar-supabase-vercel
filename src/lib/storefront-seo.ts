import { ROOT_STOREFRONT_ID, ROOT_STOREFRONT_SLUG } from './storefront-urls';
import type { StoreSettings } from './product-types';
import type { StorePage } from './store-pages';

// Use the production address on the server and in the browser, including ad landings.
export const SITE_ORIGIN = 'https://vivellar.vercel.app';
export const absolutePath = (path: string) => SITE_ORIGIN + path;
export const productPath = (slug: string) => '/produto/' + encodeURIComponent(slug);
export const customPagePath = (store: string, slug: string) =>
  '/loja/' + encodeURIComponent(store) + '/pagina/' + encodeURIComponent(slug);
export const cleanText = (text?: string | null) => (text ?? '').replace(/\s+/g, ' ').trim();

export function publicImage(src?: string | null) {
  if (!src || !/^(?:https:\/\/|\/(?!\/))/i.test(src)) return undefined;
  try {
    const url = new URL(src, SITE_ORIGIN);
    if (url.protocol !== 'https:' || url.username || url.password || url.searchParams.has('token'))
      return undefined;
    return url.href;
  } catch {
    return undefined;
  }
}

// Render data as a non-executable head script, escaping HTML delimiters even
// when the merchant supplies markup or a closing script tag in the catalog.
export function structuredData(value: object) {
  return { type: 'application/ld+json', children: JSON.stringify(value).replace(/</g, '\\u003c') };
}

export function pageHead({
  path,
  title,
  description,
  brand,
  image,
  imageAlt,
  product = false,
}: {
  path: string;
  title: string;
  description: string;
  brand: string;
  image?: string | undefined;
  imageAlt?: string | undefined;
  product?: boolean;
}) {
  const url = absolutePath(path);
  const name = cleanText(brand);
  const label = cleanText(title);
  const fullTitle = name && !label.toLowerCase().endsWith(name.toLowerCase()) ? label + ' | ' + name : label;
  const summary = cleanText(description);
  const photo = publicImage(image);
  const alt = cleanText(imageAlt) || label;
  return {
    links: [{ rel: 'canonical', href: url }],
    meta: [
      { title: fullTitle },
      { name: 'description', content: summary },
      { name: 'robots', content: 'index, follow, max-image-preview:large' },
      { property: 'og:locale', content: 'pt_BR' },
      { property: 'og:site_name', content: name },
      { property: 'og:url', content: url },
      { property: 'og:type', content: product ? 'product' : 'website' },
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: summary },
      { name: 'twitter:title', content: fullTitle },
      { name: 'twitter:description', content: summary },
      { name: 'twitter:card', content: photo ? 'summary_large_image' : 'summary' },
      ...(photo
        ? [
            { property: 'og:image', content: photo },
            { property: 'og:image:alt', content: alt },
            { name: 'twitter:image', content: photo },
            { name: 'twitter:image:alt', content: alt },
          ]
        : []),
    ],
  };
}

export function missingPageHead() {
  return { links: [], meta: [{ title: 'Página indisponível' }, { name: 'robots', content: 'noindex' }] };
}

export const policies = {
  privacy: [
    'politica-de-privacidade',
    'Política de Privacidade',
    'Saiba quais dados a loja coleta, para que são usados e como solicitar acesso, correção ou exclusão dos seus dados pessoais.',
  ],
  refund: [
    'politica-de-reembolso',
    'Política de Reembolso',
    'Consulte as condições de troca, devolução e reembolso, os prazos para solicitar atendimento e os canais de contato da loja.',
  ],
  shipping: [
    'politica-de-entrega',
    'Política de Entrega',
    'Veja as condições de envio, como acompanhar uma entrega e o que fazer se houver um problema no recebimento do pedido.',
  ],
  terms: [
    'termos-de-uso',
    'Termos de Uso',
    'Conheça as condições para navegar na loja, fazer compras e utilizar os serviços disponíveis no site.',
  ],
  tracking: [
    'rastrear-pedido',
    'Rastrear meu pedido',
    'Consulte o andamento da sua compra e acompanhe as etapas de envio e entrega do pedido com segurança.',
  ],
} as const;

export function policyHead(
  store: Pick<StoreSettings, 'name' | 'slug' | 'pages'> | undefined,
  id: keyof typeof policies,
) {
  if (!store) return missingPageHead();
  const [slug, title, description] = policies[id];
  const page = store.pages?.find((item) => item.id === id);
  const query = store.slug === ROOT_STOREFRONT_SLUG ? '' : '?loja=' + encodeURIComponent(store.slug);
  return pageHead({
    path: '/' + slug + query,
    brand: store.name,
    title: cleanText(page?.seo_title) || cleanText(page?.title) || title,
    description: cleanText(page?.seo_description) || description,
  });
}

const customDescriptions: Record<string, string> = {
  'nova-pagina-0762c4fe':
    'Conheça a Vivellar, loja online de eletrônicos, eletrodomésticos e utilidades para a casa. Saiba mais sobre o catálogo e o atendimento.',
  'nova-pagina-486b48f5':
    'Tire dúvidas sobre pagamentos por Pix e cartão, prazos de entrega, rastreamento e atendimento da Vivellar antes ou depois da compra.',
  'nova-pagina-e72f4993':
    'Veja onde encontrar o código de rastreio enviado por e-mail pela Vivellar e como usar o link para acompanhar a entrega do pedido.',
};
export function customPageHead(store: Pick<StoreSettings, 'id' | 'slug' | 'name'>, page: StorePage) {
  if (page.kind === 'policy' && Object.hasOwn(policies, page.id)) {
    return policyHead({ ...store, pages: [page] }, page.id as keyof typeof policies);
  }
  const title = cleanText(page.seo_title) || cleanText(page.title) || page.name;
  const preset = store.id === ROOT_STOREFRONT_ID ? customDescriptions[page.slug] : '';
  return pageHead({
    path: customPagePath(store.slug, page.slug),
    brand: store.name,
    title,
    description: cleanText(page.seo_description) || preset || title + ' | ' + store.name,
  });
}
