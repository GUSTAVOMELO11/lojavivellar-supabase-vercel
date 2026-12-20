import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ProductBadges, ProductSoldCount } from './ProductBadges';
import { productBadgeSchema } from '@/lib/product-catalog';

const badge = { text: 'Mais vendido', icon: 'star', color: '#ffffff', bg: '#652541', visible: true };
describe('per-product icon badges', () => {
  it('validates and preserves the background when saved, including legacy badges without it', () => {
    expect(productBadgeSchema.parse(badge)).toEqual(badge);
    expect(productBadgeSchema.parse({ text: 'Antigo', icon: 'truck', color: '#16a34a', visible: true }).bg).toBeUndefined();
    expect(productBadgeSchema.safeParse({ ...badge, bg: 'invalid' }).success).toBe(false);
  });
  it('renders only visible non-empty badges in the saved order', () => {
    const { container } = render(<ProductBadges catalog={{ badges: [badge, { ...badge, text: 'Oculto', visible: false }, { ...badge, text: ' ' }, { ...badge, text: 'Black Friday', icon: 'none' }] }} />);
    expect(container.textContent).toBe('Mais vendidoBlack Friday');
    expect(container.querySelectorAll('[role="listitem"]')).toHaveLength(2);
    expect(container.querySelectorAll('svg')).toHaveLength(1);
    expect(renderToStaticMarkup(<ProductBadges catalog={{ badges: [badge] }} />)).toContain('background:#652541');
  });
  it('does not inherit another product’s badges and does not seed example promotions', () => {
    const { container, rerender } = render(<ProductBadges catalog={{ badges: [badge] }} />);
    expect(container.textContent).toContain('Mais vendido');
    rerender(<ProductBadges catalog={{}} />);
    expect(container.innerHTML).toBe('');
  });
  it('renders user-entered markup as text instead of executing it', () => {
    const { container } = render(<ProductBadges catalog={{ badges: [{ ...badge, text: '<script>alert(1)</script>' }] }} />);
    expect(container.querySelector('script')).toBeNull();
    expect(container.textContent).toContain('<script>');
  });
});

describe('product sales line', () => {
  it('renders a plain count and updates singular and thousands in pt-BR', () => {
    const { container, rerender } = render(<ProductSoldCount count={987} />);
    expect(container.textContent).toBe('Novo | 987 vendidos');
    expect(container.querySelector('svg')).toBeNull();
    rerender(<ProductSoldCount count={1} />);
    expect(container.textContent).toBe('Novo | 1 vendido');
    rerender(<ProductSoldCount count={1500} />);
    expect(container.textContent).toBe('Novo | 1.500 vendidos');
    rerender(<ProductSoldCount count={0} />);
    expect(container.textContent).toBe('Novo | 0 vendidos');
  });

  it('omits invalid counts', () => {
    for (const count of [-1, 1.5, NaN]) {
      expect(renderToStaticMarkup(<ProductSoldCount count={count} />)).toBe('');
    }
  });
});

it('places sales beside the first visible badge, with later badges after the count', () => {
  const catalog = { show_sold_count: true, badges: [
    { ...badge, text: 'Oculto', visible: false }, { ...badge, text: 'Oferta' }, { ...badge, text: 'Envio' },
  ] };
  const { container, rerender } = render(<ProductBadges catalog={catalog} soldCount={5900} />);
  const row = container.querySelector('[data-product-highlights]')!;
  expect(Array.from(row.children, el => el.textContent)).toEqual(['Oferta', 'Novo | 5.900 vendidos', 'Envio']);
  rerender(<ProductBadges catalog={{ show_sold_count: true }} soldCount={1} />);
  expect(container.textContent).toBe('Novo | 1 vendido');
  rerender(<ProductBadges catalog={{ ...catalog, show_sold_count: false }} soldCount={1} />);
  expect(container.textContent).toBe('OfertaEnvio');
});
