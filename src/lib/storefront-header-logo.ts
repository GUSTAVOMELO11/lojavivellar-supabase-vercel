import logo from "@/assets/storefront-logos/vivellar-bicolor.svg?url&no-inline";
import { ROOT_STOREFRONT_ID } from "./storefront-urls";

// Only the two published uploads have local equivalents. Keep future uploads,
// editor changes and other stores on their original delivery path.
const filenames = {
  storefront: "3ca44ae5-d9e1-44ad-ab34-752138dcf3a2.webp",
  checkout: "0436fec3-bbcb-41bc-b691-34a01725bcbd.png",
};

export function isVivellarLogo(
  storeId: string | undefined,
  value: string | null | undefined,
  placement: keyof typeof filenames,
): boolean {
  if (storeId !== ROOT_STOREFRONT_ID || !value) return false;
  const filename = filenames[placement];
  if (value === `/api/public/media/${filename}`) return true;
  try {
    const url = new URL(value);
    return (
      url.origin === "https://vqmyqhkkyfunzzyanjft.supabase.co" &&
      url.pathname === `/storage/v1/object/sign/product-images/${filename}` &&
      [...url.searchParams.keys()].every((key) => key === "token")
    );
  } catch {
    return false;
  }
}

export function staticHeaderLogo(storeId: string, value: string | null | undefined) {
  return isVivellarLogo(storeId, value, "storefront") ? logo : undefined;
}
