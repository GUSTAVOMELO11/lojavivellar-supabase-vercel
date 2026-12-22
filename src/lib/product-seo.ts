import { cleanText, absolutePath, pageHead, productPath, publicImage, structuredData } from './storefront-seo';
import { firstSelection, sewingKitGroup } from './initial-product-selection';
import { variantPricing, type StoreSettings, type Product } from './product-types';
import { ROOT_STOREFRONT_ID } from './storefront-urls';
import { purchaseModelActive, purchaseModel } from './product-purchase';
import { sizedImage } from './media-url';
import { productDescriptions } from './vivellar-product-descriptions';
import { galleryForProduct } from './storefront-gallery';

// Clean only the two legacy descriptions on the public route. Leave the
// catalogue, rich text editor and headings in other storefronts untouched.
export function publicProductCopy(product: Product, storeId?: string): Product {
  const html = product.catalog?.description_html;
  if (!html || storeId !== ROOT_STOREFRONT_ID) return product;
  let copy = html;
  if (product.slug === 'kit-de-utensilios-de-cozinha-premium-19-pecas') {
    copy = html.replace(/<(\/?)h1(?=[\s>])/gi, '<$1h2');
  }
  if (product.slug === 'mini-ar-condicionado-portatil-3-em-1') {
    const note = '<p>Eu tinha feito uma versão curta porque você pediu um resumo. Para a página do produto, dá para explicar melhor como ele funciona e incluir as características principais.</p>';
    if (html.startsWith(note)) copy = html.slice(note.length);
  }
  return copy === html ? product : { ...product, catalog: { ...product.catalog, description_html: copy } };
}

export function productHead(product: Product, store: StoreSettings) {
  const { slug, catalog } = product;
  const name = cleanText(product.title) || cleanText(product.name);
  const path = productPath(slug);
  const url = absolutePath(path);
  const isVivellar = store.id === ROOT_STOREFRONT_ID;
  const title = cleanText(catalog?.seo_title) || name.replace(/ - compre 1 e leva 2$/i, '');
  const description =
    cleanText(catalog?.seo_description) ||
    (isVivellar && Object.hasOwn(productDescriptions, slug) && productDescriptions[slug]) ||
    cleanText(product.subtitle) ||
    `${name}. Veja as fotos, as características e as opções de compra na ${store.name}.`;
  const photo = product.media?.find((m) => m.type === 'image' && m.url)?.url;
  const gallery = galleryForProduct(store.id, product);
  const image = photo
    ? publicImage(gallery.resolveImage?.(photo)?.image.src || sizedImage(photo, 720))
    : undefined;

  // Mirror the displayed first available option, including the sewing kit order.
  const purchase = store.home?.product_purchase;
  const vision = purchaseModelActive(purchase) && purchaseModel(purchase) === 'vision';
  const selected = vision ? firstSelection(product, sewingKitGroup(store.id, product)) : {};
  const complete = (product.variants ?? []).every((g) => !g.options.length || selected[g.name]);
  const pricing = variantPricing(product, selected);
  const amount = Number(complete ? pricing.price : product.price);
  const price = amount.toFixed(2);
  const offer =
    amount > 0 && Number.isFinite(amount)
      ? {
          '@type': 'Offer',
          url,
          price,
          priceCurrency: 'BRL',
          availability:
            'https://schema.org/' + (pricing.available && (!vision || complete) ? 'InStock' : 'OutOfStock'),
          seller: { '@type': 'Organization', name: store.name },
        }
      : null;
  const head = pageHead({ path, title, description, brand: store.name, image, imageAlt: name, product: true });
  return {
    ...head,
    meta: [
      ...head.meta,
      ...(offer
        ? [
            { property: 'product:price:amount', content: price },
            { property: 'product:price:currency', content: 'BRL' },
          ]
        : []),
    ],
    scripts: [
      structuredData({
        '@context': 'https://schema.org',
        '@type': 'Product',
        name,
        description,
        url,
        ...(image ? { image: [image] } : {}),
        ...(pricing.sku ? { sku: pricing.sku } : {}),
        ...(offer ? { offers: offer } : {}),
      }),
      structuredData({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: store.name,
            item: absolutePath(isVivellar ? '/' : '/loja/' + encodeURIComponent(store.slug)),
          },
          { '@type': 'ListItem', position: 2, name, item: url },
        ],
      }),
    ],
  };
}
