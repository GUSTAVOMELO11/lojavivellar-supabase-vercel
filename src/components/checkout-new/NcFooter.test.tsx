import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { ROOT_STOREFRONT_ID } from '@/lib/storefront-urls';
import { resolvePaymentMethods } from '@/lib/payment-methods';
import { NcFooter } from './NcFooter';

it('scopes the compact footer to Vivellar and keeps the policy dialog accessible', () => {
  const footer = (id: string) => <NcFooter store={{ id, name: 'Vivellar' } as never}
    payments={resolvePaymentMethods(undefined)}
    config={{ security_visible: false, company_visible: false,
      policies: ['privacidade','entrega','reembolso'].map(id => ({ id, visible: true, name: 'Política de '+id, text: 'Texto de '+id })),
    }} />;
  const { container, rerender } = render(footer('other'));
  expect(container.querySelector('[data-vivellar-footer]')).toBeNull();
  expect(screen.getByText(/Disponibilidade conforme/)).toBeVisible();
  rerender(footer(ROOT_STOREFRONT_ID));
  expect(container.querySelectorAll('[data-vivellar-footer] .nc-footer-brand')).toHaveLength(5);
  expect(screen.queryByText(/Disponibilidade conforme/)).toBeNull();
  expect(screen.getByRole('heading', { name: 'Formas de pagamento' }).querySelector('svg')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Política de entrega' }));
  expect(screen.getByRole('dialog')).toHaveTextContent('Texto de entrega');
});
