import { ROOT_STOREFRONT_ID } from "./storefront-urls";

const GRINDER_SLUG = "maquina-de-moer-carne-eletrica-500w-multifuncional";

export function isVivellarGrinderLanding(storeId: string, productSlug: string): boolean {
  return storeId === ROOT_STOREFRONT_ID && productSlug === GRINDER_SLUG;
}
