import type { StoreSettings } from './product-types';
import { ROOT_STOREFRONT_ID } from './storefront-urls';

export const VIVELLAR_ORANGE = '#dc5700';
const white = '#ffffff';

export function isVivellarWhiteHeader(id?: string, background?: string) {
  return id === ROOT_STOREFRONT_ID && background?.toLowerCase() === white;
}

/** Apply the storefront colours once, including restored drafts. Keep the existing
 * divider, logo dimensions and navigation. Subsequent editor changes take priority. */
export function prepareVivellarHeader<T extends Pick<StoreSettings, 'id' | 'header'>>(store: T): T {
  const premium = store.header?.premium;
  if (store.id !== ROOT_STOREFRONT_ID || premium?.color_version === 1) return store;
  const next = { ...premium };
  delete next.background_end;
  return { ...store, header: { ...store.header, premium: {
    ...next, color_version: 1, surface: 'classic', background: white, logo_glow: false,
    icon_color: VIVELLAR_ORANGE, cart_color: VIVELLAR_ORANGE,
    search_bg: white, search_button_bg: VIVELLAR_ORANGE, search_icon_color: white,
  } } };
}
