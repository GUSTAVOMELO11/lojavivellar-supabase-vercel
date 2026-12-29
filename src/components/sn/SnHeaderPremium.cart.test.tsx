import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import type { ReactNode } from 'react';
import type { StoreSettings } from '@/lib/product-types';
import { ROOT_STOREFRONT_ID } from '@/lib/storefront-urls';
import { prepareVivellarHeader } from '@/lib/header-vivellar';
import { SnHeaderPremium } from './SnHeaderPremium';

const state = vi.hoisted(() => ({ count: 0 }));
vi.mock('@tanstack/react-router', () => ({ Link: ({ to, children, search, ...props }: { to: string; children: ReactNode; search?: unknown }) => <a href={to} {...props}>{children}</a> }));
vi.mock('@tanstack/react-start', () => ({ useServerFn: () => vi.fn() }));
vi.mock('@tanstack/react-query', () => ({ useQuery: () => ({ data: [] }) }));
vi.mock('@/lib/store.functions', () => ({ listActiveProducts: vi.fn() }));
vi.mock('@/lib/checkout-store', () => ({ useCartCount: () => state.count }));
vi.mock('@/lib/pix-orders', () => ({ useMarkActiveStore: vi.fn() }));
vi.mock('@/components/store/StoreBranding', () => ({ StoreHomeLink: ({ children }: { children: ReactNode }) => <a href="/">{children}</a> }));
vi.mock('@/components/ui/dialog', () => ({ Dialog: () => null, DialogContent: () => null, DialogTitle: () => null, DialogDescription: () => null }));
vi.mock('./HeaderLogo', () => ({ HeaderLogo: () => <span>Vivellar</span> }));
vi.mock('./HeaderGradientLine', () => ({ HeaderGradientLine: () => null }));
vi.mock('./SnMenuDrawer', () => ({ SnMenuDrawer: () => null }));
vi.mock('./SnDesktopNavigation', () => ({ SnDesktopNavigation: () => null }));

it('links directly to tracking instead of the account and keeps the bag and count functional', () => {
  const store = prepareVivellarHeader({
    id: ROOT_STOREFRONT_ID, slug: 'praxy', name: 'Vivellar', header: { premium: { color_version: 1, surface: 'classic', background: '#ffffff', icon_color: '#dc5700', cart_color: '#dc5700', show_search: false, cart_icon_version: 1, show_tracking: false, show_cart: true, show_account: true } },
  } as StoreSettings);
  const click = vi.fn();
  const { rerender } = render(<SnHeaderPremium store={store} onCart={click} />);
  const cart = screen.getByRole('button', { name: 'Carrinho' });
  expect(cart.style.getPropertyValue('--premium-cart-ink')).toBe('#dc5700');
  expect(cart.querySelector('svg[data-vivellar-cart] path[fill="currentColor"]')).not.toBeNull();
  expect(cart.querySelector('.premium-cart-count')).toBeNull();
  fireEvent.click(cart);
  expect(click).toHaveBeenCalledTimes(1);
  expect(screen.queryByRole('button', { name: 'Minha conta' })).toBeNull();
  const tracking = screen.getByRole('link', { name: 'Rastrear pedido' });
  expect(tracking).toHaveAttribute('href', '/rastrear-pedido');
  expect(tracking.nextElementSibling).toBe(cart);
  expect(cart.closest('.premium-header-row')).toHaveAttribute('data-balanced-logo', 'true');
  expect(screen.getByRole('button', { name: 'Menu' }).querySelectorAll('line')).toHaveLength(3);
  state.count = 2;
  rerender(<SnHeaderPremium store={store} onCart={click} />);
  expect(screen.getByRole('button', { name: 'Carrinho' }).querySelector('.premium-cart-count')).toHaveTextContent('2');
  state.count = 0;
  const restored = { ...store, header: { ...store.header, premium: { ...store.header?.premium, show_tracking: false, show_account: true } } };
  rerender(<SnHeaderPremium store={restored} onCart={click} />);
  expect(screen.queryByRole('link', { name: 'Rastrear pedido' })).toBeNull();
  expect(screen.getByRole('button', { name: 'Minha conta' })).toBeVisible();
});
