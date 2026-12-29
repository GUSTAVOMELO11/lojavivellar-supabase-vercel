import { renderToString } from 'react-dom/server';
import { render, screen, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { HeaderLogo } from './HeaderLogo';
import { StoreLogo } from '@/components/store/StoreBranding';
import { ROOT_STOREFRONT_ID } from '@/lib/storefront-urls';
import { staticHeaderLogo } from '@/lib/storefront-header-logo';
import type { StoreSettings } from '@/lib/product-types';

vi.mock('@/lib/store-favicon', () => ({ useStoreFavicon: vi.fn() }));
vi.mock('@/lib/utm-tracking', () => ({ useUtmifyScripts: vi.fn() }));
vi.mock('../../assets/storefront-logos/vivellar-bicolor.svg?url&no-inline', () => ({ default: '/assets/vivellar-bicolor.svg' }));
const filename = '3ca44ae5-d9e1-44ad-ab34-752138dcf3a2.webp';
const path = `/api/public/media/${filename}`;
const signed = `https://vqmyqhkkyfunzzyanjft.supabase.co/storage/v1/object/sign/product-images/${filename}?token=test`;
const store = { id: ROOT_STOREFRONT_ID, name: 'Vivellar', logo_url: path, header: { logo_width_mobile: 126, logo_width_desktop: 232 } } as StoreSettings;
afterEach(cleanup);

describe('Vivellar storefront header logo delivery', () => {
  it.each([path, signed])('only maps the known public asset: %s', url => {
    expect(staticHeaderLogo(ROOT_STOREFRONT_ID, url)).toBe('/assets/vivellar-bicolor.svg');
  });
  it.each([null, '', '/new-logo.webp', path + '?w=480', signed + '&width=480', signed.replace('vqmyqhkkyfunzzyanjft.supabase.co','other.supabase.co')])('leaves new, missing, transformed or other-host images untouched', url => {
    expect(staticHeaderLogo(ROOT_STOREFRONT_ID, url)).toBeUndefined();
  });
  it('does not map other stores', () => {
    expect(staticHeaderLogo('another-store', path)).toBeUndefined();
  });
  it('renders the static source on server and client with priority and original sizing', () => {
    const server = renderToString(<HeaderLogo store={store} />);
    expect(server).toContain('rel="preload"');
    expect(server).toContain('/assets/vivellar-bicolor.svg');
    expect(server).not.toContain(path);
    render(<HeaderLogo store={store} />);
    const img = screen.getByRole('img', { name: 'Vivellar' });
    expect(img).toHaveAttribute('src', '/assets/vivellar-bicolor.svg');
    expect(img).toHaveAttribute('fetchpriority', 'high');
    expect(img).toHaveAttribute('loading', 'eager');
    expect(img).toHaveAttribute("width", "480");
    expect(img).toHaveAttribute("height", "97");
    expect(img).not.toHaveAttribute('srcset');
    expect(img.parentElement?.style.getPropertyValue('--header-logo-mobile')).toBe('126px');
    expect(img.parentElement?.style.getPropertyValue('--header-logo-desktop')).toBe('232px');
    expect(store.logo_url).toBe(path);
  });
  it('keeps checkout StoreLogo callers and future uploads on their original delivery path', () => {
    const { rerender } = render(<StoreLogo store={store} />);
    expect(screen.getByRole('img')).toHaveAttribute('src', path + '?w=480');
    expect(screen.getByRole('img')).not.toHaveAttribute('fetchpriority');
    rerender(<HeaderLogo store={{ ...store, logo_url: '/new-logo.webp' }} />);
    expect(screen.getByRole('img')).toHaveAttribute('src', '/new-logo.webp');
    expect(screen.getByRole("img")).not.toHaveAttribute("width");
    expect(screen.getByRole("img")).not.toHaveAttribute("height");
    rerender(<HeaderLogo store={{ ...store, logo_url: null }} />);
    expect(screen.queryByRole('img')).toBeNull();
    expect(screen.getByText('Vivellar')).toBeInTheDocument();
  });
});
