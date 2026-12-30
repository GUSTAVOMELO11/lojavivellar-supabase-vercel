import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ROOT_STOREFRONT_ID } from '@/lib/storefront-urls';
import { ProductPurchaseInformationSection } from './ProductPurchaseInformationSection';

describe('Vivellar product guarantee', () => {
  it('reserves the artwork size and provides the terms independently of the image', () => {
    const { container, getByRole } = render(<ProductPurchaseInformationSection storeId={ROOT_STOREFRONT_ID} />);
    const section = getByRole('region', { name: /Nossa garantia/i });
    expect(section.querySelectorAll('img')).toHaveLength(1);
    const image = section.querySelector('img');
    expect(image).toHaveAttribute('loading', 'lazy');
    expect(image).toHaveAttribute('width', '941');
    expect(image).toHaveAttribute('height', '1672');
    expect(section).toHaveTextContent('Rastreio do pedido');
    expect(section).toHaveTextContent('7 dias corridos após o recebimento');
    expect(section).toHaveTextContent('Você pode acionar a garantia e solicitar a devolução.');
    expect(getByRole('list', { name: /Etapas ilustrativas/i }).children).toHaveLength(3);
    expect(container.querySelectorAll('[data-product-purchase-information-divider]')).toHaveLength(1);
  });

  it('leaves other storefronts untouched', () => {
    const { container } = render(<ProductPurchaseInformationSection storeId="other-store" />);
    expect(container).toBeEmptyDOMElement();
  });
});
