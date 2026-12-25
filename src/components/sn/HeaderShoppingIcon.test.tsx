import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { HeaderShoppingIcon, HeaderMenuIcon, HeaderTrackingIcon } from './HeaderIcons';
import { ROOT_STOREFRONT_ID } from '@/lib/storefront-urls';
import { prepareVivellarHeader } from '@/lib/header-vivellar';
import { premiumHeaderConfig, premiumHeaderSchema } from '@/lib/header-premium';
import type { StoreSettings } from '@/lib/product-types';

afterEach(cleanup);
describe('Vivellar header shopping icon', () => {
  it('enlarges only the Vivellar cart from 21px to 24px', () => {
    const { container, rerender } = render(<HeaderShoppingIcon storeId={ROOT_STOREFRONT_ID} size={21} />);
    expect(container.querySelector('svg')).toHaveAttribute('width', '24');
    expect(container.querySelector('svg')).toHaveAttribute('height', '24');
    expect(container.querySelector('svg')).toHaveAttribute('data-vivellar-cart', 'true');
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelectorAll('circle')).toHaveLength(2);
    expect(container.querySelectorAll('path')).toHaveLength(2);
    expect(container.querySelector('rect')).toBeNull();
    rerender(<HeaderShoppingIcon storeId="another-store" size={21} />);
    expect(container.querySelector('rect')).not.toBeNull();
    expect(container.querySelector('svg')).toHaveAttribute('width', '21');
    expect(container.querySelector('svg')).not.toHaveAttribute('data-vivellar-cart');
    expect(container.querySelectorAll('circle')).toHaveLength(0);
  });
  it('uses three menu strokes for Vivellar and keeps the tracking artwork available', () => {
    const { container, rerender } = render(<HeaderMenuIcon />);
    expect(container.querySelectorAll('line')).toHaveLength(2);
    rerender(<HeaderMenuIcon storeId={ROOT_STOREFRONT_ID} />);
    expect(container.querySelectorAll('line')).toHaveLength(3);
    rerender(<HeaderTrackingIcon size={22} />);
    expect(container.querySelector('svg')).toHaveAttribute('width', '22');
    expect(container.querySelectorAll('path')).toHaveLength(3);
    expect(container.querySelectorAll('circle')).toHaveLength(2);
  });
  it('sets orange and hides only the tracking shortcut once, preserving later editor choices', () => {
    const store = { id: ROOT_STOREFRONT_ID, header: { premium: { color_version: 1, surface: 'classic', background: '#ffffff', cart_color: '#dc5700', icon_color: '#dc5700', show_tracking: true, show_cart: true, row_height: 56 }, logo_size: 28 } } as Pick<StoreSettings, 'id' | 'header'>;
    const before = structuredClone(store);
    const next = prepareVivellarHeader(store);
    expect(store).toEqual(before);
    expect(next).toEqual({ ...before, header: { ...before.header, premium: { ...before.header?.premium, cart_color: '#dc5700', cart_icon_version: 1, show_tracking: false } } });
    expect(premiumHeaderConfig(next.header, next.id).cart_color).toBe('#dc5700');
    const premium = premiumHeaderSchema.parse({ ...next.header?.premium, cart_color: '#123456', show_tracking: true });
    expect(premium.cart_icon_version).toBe(1);
    const edited = { ...next, header: { ...next.header, premium } };
    expect(prepareVivellarHeader(edited)).toBe(edited);
    expect(premiumHeaderConfig(edited.header, edited.id).cart_color).toBe('#123456');
    expect(premiumHeaderConfig(edited.header, edited.id).show_tracking).toBe(true);
    const other = { ...before, id: 'another-store' };
    expect(prepareVivellarHeader(other)).toBe(other);
  });
});
