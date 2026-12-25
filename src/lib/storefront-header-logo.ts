import logo from '@/assets/storefront-logos/3ca44ae5-d9e1-44ad-ab34-752138dcf3a2.webp?url&no-inline';
import { ROOT_STOREFRONT_ID } from './storefront-urls';

// Byte-identical copy of the already-public, immutable Vivellar header logo.
// A different upload or store retains the saved URL, including editor changes.
const filename = '3ca44ae5-d9e1-44ad-ab34-752138dcf3a2.webp';
export function staticHeaderLogo(storeId: string, value: string | null | undefined): string | undefined {
  if (storeId !== ROOT_STOREFRONT_ID || !value) return undefined;
  if (value === `/api/public/media/${filename}`) return logo;
  try {
    const url = new URL(value);
    if (url.origin === 'https://vqmyqhkkyfunzzyanjft.supabase.co'
      && url.pathname === `/storage/v1/object/sign/product-images/${filename}`
      && [...url.searchParams.keys()].every(key => key === 'token')) return logo;
  } catch { /* A different relative URL keeps the existing delivery path. */ }
  return undefined;
}
