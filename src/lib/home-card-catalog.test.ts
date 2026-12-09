import { expect, it } from 'vitest';
import { homeCardProduct } from './home-card-catalog';
import { cardPricing } from './product-card';
import { shownRating, shownReviews } from './product-types';

const source = {
  id: '1', title: 'Produto', slug: 'produto', price: 100, previous_price: 150,
  media: [{ type: 'video' as const, url: '/video.mp4' }, { type: 'image' as const, url: '/cover.webp', alt: 'Capa' }, { type: 'image' as const, url: '/other.webp' }],
  rating: 4.2, reviews_count: 18,
  display: { rating_source: 'manual' as const, rating: 4.8, reviews_source: 'manual' as const, reviews_count: 64, reviews_label: 'opiniões' },
  pix_discount_percent: 0,
};
it('keeps the first image, review presentation and explicit zero Pix without sending gallery media', () => {
  const data = homeCardProduct(source);
  expect(data.media).toEqual([{ type: 'image', url: '/cover.webp' }]);
  expect(data.sections).toEqual({ pix_discount_percent: 0 });
  const metrics = { ...data, rating: Number(data.rating ?? 0), reviews_count: data.reviews_count ?? 0, display: data.display ?? {}, sold_count: 0, offer: {} };
  expect(shownRating(metrics)).toBe(4.8);
  expect(shownReviews(metrics)).toEqual({ count: 64, label: 'opiniões' });
  expect(cardPricing(data, undefined)).toEqual(cardPricing({ ...source, sections: { pix_discount_percent: 0 } }, undefined));
});
it('keeps legacy decimal discounts and leaves missing values to the storefront rules', () => {
  expect(homeCardProduct({ ...source, pix_discount_percent: '5,5' }).sections).toEqual({ pix_discount_percent: 5.5 });
  expect(homeCardProduct({ ...source, pix_discount_percent: null, media: [] })).toMatchObject({ sections: null, media: [] });
});
