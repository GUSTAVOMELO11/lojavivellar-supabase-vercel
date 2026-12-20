import { ROOT_STOREFRONT_ID } from "@/lib/storefront-urls";

const SEWING_PRODUCT_ID = "6bd51b60-cc82-4b61-a91a-81afc97ab835";
const SEWING_SLUG = "mini-maquina-de-costura";

export function isVivellarSewingLanding(storeId: string, productId: string, slug: string, editorPreview: boolean) {
  return !editorPreview && storeId === ROOT_STOREFRONT_ID && productId === SEWING_PRODUCT_ID && slug === SEWING_SLUG;
}

const JUTA_PRODUCT_ID = "1d6eba60-6374-4d8e-b150-5f45800c0286";
const JUTA_SLUG = "gaveteiro-organizador-multiuso-3-gavetas";

export function isVivellarJutaLanding(
  storeId: string,
  productId: string,
  slug: string,
  editorPreview: boolean,
) {
  return (
    !editorPreview &&
    storeId === ROOT_STOREFRONT_ID &&
    productId === JUTA_PRODUCT_ID &&
    slug === JUTA_SLUG
  );
}
