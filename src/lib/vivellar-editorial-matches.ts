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

const SOKANY_PRODUCT_ID = "a1400423-2d3f-42db-9f15-8f51a2045d85";
const SOKANY_SLUG = "moedor-de-carne-eletrico-em-aco-inox-1500w-multifuncional";

export function isVivellarSokanyLanding(storeId: string, productId: string, slug: string, editorPreview: boolean) {
  return !editorPreview && storeId === ROOT_STOREFRONT_ID && productId === SOKANY_PRODUCT_ID && slug === SOKANY_SLUG;
}

const JUTA2_PRODUCT_ID = "5b4e7aff-f02f-4c2a-aea5-4c58dcaf43d7";
const JUTA2_SLUG = "gaveteiro-organizador-multiuso-3-gavetas-2";
export function isVivellarJuta2Landing(storeId: string, productId: string, slug: string, editorPreview: boolean) {
  return !editorPreview && storeId === ROOT_STOREFRONT_ID && productId === JUTA2_PRODUCT_ID && slug === JUTA2_SLUG;
}

const MANTA_PRODUCT_ID = "1c0c7a9b-a5d6-4fa7-8063-a0295c9d4670";
const MANTA_SLUG = "manta-para-sofa-king-comfort";
export function isVivellarMantaLanding(storeId: string, productId: string, slug: string, editorPreview: boolean) {
  return !editorPreview && storeId === ROOT_STOREFRONT_ID && productId === MANTA_PRODUCT_ID && slug === MANTA_SLUG;
}
