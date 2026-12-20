import { Suspense } from "react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import { ROOT_STOREFRONT_ID } from "@/lib/storefront-urls";
import {
  preloadVivellarProductDescription, ProductCustomSections, ProductDetails, VivellarGrinderLanding, VivellarJutaLanding,
  VivellarProcessorLanding, VivellarSewingLanding,
} from "./VivellarProductDescription";

const GRINDER_SLUG = "maquina-de-moer-carne-eletrica-500w-multifuncional";

afterEach(() => vi.unstubAllEnvs());

it.each([
  ["", GRINDER_SLUG, VivellarGrinderLanding, "vivellar-moedor-titulo"],
  ["", "processador-eletrico-multifuncional-300w-inox", VivellarProcessorLanding, "vivellar-processador-titulo"],
  ["6bd51b60-cc82-4b61-a91a-81afc97ab835", "mini-maquina-de-costura", VivellarSewingLanding, "vivellar-costura-inicio"],
  ["1d6eba60-6374-4d8e-b150-5f45800c0286", "gaveteiro-organizador-multiuso-3-gavetas", VivellarJutaLanding, "vivellar-juta"],
] as const)("renders %s %s in the initial document", async (id, slug, Description, marker) => {
  vi.stubEnv("SSR", true);
  await preloadVivellarProductDescription(ROOT_STOREFRONT_ID, { id, slug });
  const html = renderToString(<Suspense fallback={<em>description placeholder</em>}><Description /></Suspense>);
  expect(html).toContain(marker);
  expect(html).not.toContain("description placeholder");
});

it("does not preload descriptions for a different store", () => {
  expect(preloadVivellarProductDescription("other-store", { id: "", slug: GRINDER_SLUG })).toBeUndefined();
});

it("includes a new product's description and custom sections in the HTML without a client request", async () => {
  vi.stubEnv("SSR", true);
  await preloadVivellarProductDescription(ROOT_STOREFRONT_ID, { id: "new", slug: "new-product" }, true);
  const html = renderToString(<Suspense fallback={<em>placeholder</em>}>
    <ProductCustomSections sections={[{ id: "new", type: "highlight", anchor: "description_start", title: "Nova seção" }]} />
    <ProductDetails product={{description: [], catalog: { description_html: "<p>Texto da loja</p>" }}} />
  </Suspense>);
  expect(html).toContain("Nova seção");
  expect(html).toContain("Texto da loja");
  expect(html).not.toContain("placeholder");
});
