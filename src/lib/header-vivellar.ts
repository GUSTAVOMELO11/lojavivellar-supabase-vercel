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
  if (store.id !== ROOT_STOREFRONT_ID) return store;
  const { premium, ticker } = store.header ?? {};
  const updateTicker = ticker && ticker.color_version !== 1;
  const updateCart = premium?.cart_icon_version !== 2;
  if (premium?.color_version === 1 && !updateTicker && !updateCart) return store;

  const header = { ...store.header };
  if (updateTicker) {
    const blackFriday = ticker.messages?.some((m) => m.enabled && m.text.trim() === 'PREÇOS ESPECIAIS DE BLACK FRIDAY');
    header.ticker = {
      ...ticker, color_version: 1, bg: VIVELLAR_ORANGE, border_color: VIVELLAR_ORANGE,
      animate: true, paused: false,
      ...(blackFriday && {
        separator: 'dot' as const, separator_gap: 6,
        messages: ticker.messages!.map((message) => {
          if (!message.enabled) return message;
          switch (message.text.trim()) {
            case 'PREÇOS ESPECIAIS DE BLACK FRIDAY':
              return { ...message, text: 'Frete grátis para todo o Brasil', icon: 'truck' as const };
            case 'SEU DESCONTO COMEÇA AQUI!':
              return { ...message, text: 'Acompanhe seu pedido por e-mail', icon: 'package' as const };
            default:
              return message;
          }
        }),
      }),
    };
  }
  if (premium?.color_version !== 1) {
    header.premium = {
      ...premium, color_version: 1, surface: 'classic', background: white, logo_glow: false,
      icon_color: VIVELLAR_ORANGE, cart_color: VIVELLAR_ORANGE,
      search_bg: white, search_button_bg: VIVELLAR_ORANGE, search_icon_color: white,
    };
    delete header.premium.background_end;
  }
  // Replace the account detour with direct tracking once, including v1 drafts.
  if (updateCart) {
    header.premium = {
      ...header.premium, cart_icon_version: 2, logo_position: 'center',
      show_tracking: true, show_account: false, show_cart: true,
      ...(header.premium?.surface === 'luminous' ? { luminous_cart_color: VIVELLAR_ORANGE } : { cart_color: VIVELLAR_ORANGE }),
    };
  }
  return { ...store, header };
}
