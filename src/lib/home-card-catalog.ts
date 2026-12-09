import type { Product } from './product-types';
import { productPixPercent } from './payment-methods';

type CatalogRow = Pick<Product, 'id' | 'slug' | 'title' | 'price' | 'previous_price' | 'media'> & {
  rating: number | string | null;
  reviews_count: number | null;
  display: Product['display'] | null;
  pix_discount_percent: unknown;
};

/** Public home cards only. Product detail, search and purchase keep their existing reads. */
export function homeCardProduct(row: CatalogRow) {
  const image = Array.isArray(row.media) ? row.media.find(m => m?.type === 'image') : undefined;
  const pix = productPixPercent({ pix_discount_percent: row.pix_discount_percent });
  const display = row.display;
  return {
    id: row.id, slug: row.slug, title: row.title, price: row.price, previous_price: row.previous_price,
    media: image?.url ? [{ type: 'image' as const, url: image.url }] : [],
    rating: row.rating, reviews_count: row.reviews_count,
    display: display ? {
      ...(display.rating_source === undefined ? {} : { rating_source: display.rating_source }),
      ...(display.rating === undefined ? {} : { rating: display.rating }),
      ...(display.reviews_source === undefined ? {} : { reviews_source: display.reviews_source }),
      ...(display.reviews_count === undefined ? {} : { reviews_count: display.reviews_count }),
      ...(display.reviews_label === undefined ? {} : { reviews_label: display.reviews_label }),
    } : null,
    sections: pix === null ? null : { pix_discount_percent: pix },
  };
}
