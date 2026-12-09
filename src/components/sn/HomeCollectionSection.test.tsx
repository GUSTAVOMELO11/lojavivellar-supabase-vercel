import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { HomeCollectionSection } from './HomeCollectionSection';
import { createHomeSection } from '@/lib/home-sections';
import type { StoreSettings } from '@/lib/product-types';
import type { HomeProduct } from './SnHome';
vi.mock('embla-carousel-react', () => ({ default: () => [null, null] }));
vi.mock('./CompleteProductCard', () => ({ CompleteProductCard: ({ product }: { product: HomeProduct }) => <a href={'/produto/' + product.slug}>{product.title}</a> }));
afterEach(cleanup);
const products = Array.from({length: 8}, (_, i) => ({id: ''+i, title: 'Produto '+i, slug: 'p'+i, price: 20, previous_price: 30, media: []}));
const store = { slug: 'loja', home: { collections: [{ id:'c', title:'Cozinha', enabled:true, product_ids:products.map(p=>p.id) }] } } as StoreSettings;
const base = createHomeSection('featured-collection', 's1');
const section = {...base, collection_id:'c', product_limit:8, mobile:{ ...base.mobile, mode:'grid' as const, columns:2, rows:2 }, desktop:{ ...base.desktop, mode:'grid' as const, columns:4, rows:2 }};
it('server-safe card markup shares DOM while keeping desktop-only cards in order', () => {
  const {container} = render(<HomeCollectionSection section={section} products={products} store={store} shareHomeCards/>);
  expect(screen.getAllByRole('link').filter(a=>a.getAttribute('href')?.startsWith('/produto/'))).toHaveLength(8);
  expect([...container.querySelectorAll('[data-hide-mobile]')].map(e=>e.textContent)).toEqual(['Produto 4','Produto 5','Produto 6','Produto 7']);
  expect(container.querySelector('[data-shared-home-cards]')).toHaveAttribute('data-desktop-mode','grid');
});
it('preserves a mobile carousel with the same shared cards and leaves editor previews unchanged', () => {
  const layout = { ...section, mobile: { ...section.mobile, mode:'carousel' as const } };
  const {container, rerender} = render(<HomeCollectionSection section={layout} products={products} store={store} shareHomeCards/>);
  expect(container.querySelector('[data-shared-home-cards]')).toHaveAttribute('data-mobile-mode','carousel');
  expect(container.querySelectorAll('.collection-layout-slide')).toHaveLength(8);
  rerender(<HomeCollectionSection section={layout} products={products} store={store} shareHomeCards preview device="mobile"/>);
  expect(container.querySelector('[data-shared-home-cards]')).toBeNull();
  expect(container.querySelectorAll('.collection-layout-track')).toHaveLength(1);
});
