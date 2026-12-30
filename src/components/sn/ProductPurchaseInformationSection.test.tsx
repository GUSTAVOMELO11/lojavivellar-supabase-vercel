import { render } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ROOT_STOREFRONT_ID } from '@/lib/storefront-urls';
import { ProductPurchaseInformationSection } from './ProductPurchaseInformationSection';

describe('Vivellar product guarantee', () => {
  const guarantee = <ProductPurchaseInformationSection storeId={ROOT_STOREFRONT_ID} />;

  it('renders the terms and delivery steps as text independently of the illustrations', () => {
    const { container, getByRole } = render(guarantee);
    const section = getByRole('region', { name: /Nossa garantia/i });
    expect(getByRole('heading', { name: /Nossa garantia Risco zero/i })).toBeVisible();
    expect(getByRole('img', { name: 'Vivellar' })).toBeInTheDocument();
    expect(section).toHaveTextContent('Rastreio do pedido');
    expect(section).toHaveTextContent('7 dias corridos após o recebimento');
    expect(section).toHaveTextContent('Você pode acionar a garantia e solicitar a devolução.');
    const stages = getByRole('list', { name: /Etapas ilustrativas/i });
    expect(Array.from(stages.children, item => item.textContent)).toEqual(['Pedido confirmado', 'Em trânsito', 'Entregue']);
    expect(container.querySelectorAll('[data-product-purchase-information-divider]')).toHaveLength(1);
  });

  it('serves a lazy, square vector medal instead of the raster poster', () => {
    const markup = renderToStaticMarkup(guarantee);
    expect(markup).not.toMatch(/\.(avif|webp|png|jpe?g)|<picture|rel="preload"/i);
    const { container } = render(guarantee);
    const medal = container.querySelector('img');
    expect(medal?.getAttribute('src')).toContain('garantia-medalhao.svg');
    expect(medal).toHaveAttribute('alt', '');
    expect(medal).toHaveAttribute('loading', 'lazy');
    expect(medal).toHaveAttribute('width', '240');
    expect(medal).toHaveAttribute('height', '240');
  });

  it('leaves other storefronts untouched', () => {
    const { container } = render(<ProductPurchaseInformationSection storeId="other-store" />);
    expect(container).toBeEmptyDOMElement();
  });
});
