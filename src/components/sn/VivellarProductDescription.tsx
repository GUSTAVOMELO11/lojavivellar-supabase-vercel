import { lazy, type ComponentProps, type ComponentType } from "react";
import { ProductDetailsContent } from "./ProductDetailsContent";
import type { Product } from "@/lib/product-types";
import { ROOT_STOREFRONT_ID } from "@/lib/storefront-urls";
import { isVivellarMantaLanding, isVivellarJutaLanding, isVivellarJuta2Landing, isVivellarSewingLanding, isVivellarSokanyLanding } from "@/lib/vivellar-editorial-matches";
import { isVivellarGrinderLanding } from "@/lib/vivellar-grinder-landing";
import { isVivellarProcessor } from "@/lib/vivellar-processor";

// Cache only code, never product data. Hydration keeps the same Suspense
// boundary, while the document render can use the component already resolved
// by the route loader instead of streaming an empty description.
function preloadableDescription<Props extends object>(load: () => Promise<{ default: ComponentType<Props> }>) {
  let loaded: ComponentType<Props> | undefined;
  let pending: ReturnType<typeof load> | undefined;
  const preload = () => (pending ??= load().then((module) => {
    loaded = module.default;
    return module;
  }).catch((error: unknown) => {
    pending = undefined;
    throw error;
  }));
  const Lazy = lazy(preload);
  function Description({ renderPrepared = true, ...props }: Props & { renderPrepared?: boolean }) {
    const Component = renderPrepared && loaded ? loaded : Lazy;
    return <Component {...(props as Props)} />;
  }
  return { preload, Description };
}

const grinder = preloadableDescription<object>(() => import("./VivellarGrinderLanding").then((m) => ({ default: m.VivellarGrinderLanding })));
const processor = preloadableDescription<object>(() => import("./VivellarProcessorLanding").then((m) => ({ default: m.VivellarProcessorLanding })));
const sewing = preloadableDescription<object>(() => import("./VivellarSewingLanding").then((m) => ({ default: m.VivellarSewingLanding })));
const juta = preloadableDescription<object>(() => import("./VivellarJutaLanding").then((m) => ({ default: m.VivellarJutaLanding })));
const juta2 = preloadableDescription<object>(() => import("./VivellarJuta2Landing").then((m) => ({ default: m.VivellarJuta2Landing })));
const sokany = preloadableDescription<object>(() => import("./VivellarSokanyLanding").then((m) => ({ default: m.VivellarSokanyLanding })));
const manta = preloadableDescription<ComponentProps<typeof import("./VivellarMantaLanding").VivellarMantaLanding>>(() => import("./VivellarMantaLanding").then((m) => ({ default: m.VivellarMantaLanding })));
type StandardProps = ComponentProps<typeof import("./ProductDetails").ProductDetails>;
const standard = preloadableDescription<StandardProps>(() => import("./ProductDetails").then((m) => ({ default: m.ProductDetails })));

export const VivellarGrinderLanding = grinder.Description;
export const VivellarProcessorLanding = processor.Description;
export const VivellarSewingLanding = sewing.Description;
export const VivellarJutaLanding = juta.Description;
export const VivellarJuta2Landing = juta2.Description;
export const VivellarSokanyLanding = sokany.Description;
export const VivellarMantaLanding = manta.Description;
export function ProductDetails(props: StandardProps & { renderPrepared?: boolean }) {
  return props.sections?.length ? <standard.Description {...props} /> : <ProductDetailsContent product={props.product} />;
}

type SectionProps = ComponentProps<typeof import("./ProductCustomSections").ProductCustomSections>;
const custom = preloadableDescription<SectionProps>(() => import("./ProductCustomSections").then(m => ({ default: m.ProductCustomSections })));
export const ProductCustomSections = custom.Description;

/** Prepare only the applicable description on a public Vivellar document. */
export function preloadVivellarProductDescription(storeId: string, product: Pick<Product, "id" | "slug">, hasSections = false) {
  if (storeId !== ROOT_STOREFRONT_ID) return;
  return Promise.all([descriptionModule(storeId, product, hasSections), hasSections && custom.preload()]);
}

function descriptionModule(storeId: string, product: Pick<Product, "id" | "slug">, hasSections: boolean) {
  if (isVivellarGrinderLanding(storeId, product.slug)) return grinder.preload();
  if (isVivellarProcessor(storeId, product.slug)) return processor.preload();
  if (isVivellarSewingLanding(storeId, product.id, product.slug, false)) return sewing.preload();
  if (isVivellarJutaLanding(storeId, product.id, product.slug, false)) return juta.preload();
  if (isVivellarJuta2Landing(storeId, product.id, product.slug, false)) return juta2.preload();
  if (isVivellarSokanyLanding(storeId, product.id, product.slug, false)) return sokany.preload();
  if (isVivellarMantaLanding(storeId, product.id, product.slug, false)) return manta.preload();
  return hasSections ? standard.preload() : undefined;
}
