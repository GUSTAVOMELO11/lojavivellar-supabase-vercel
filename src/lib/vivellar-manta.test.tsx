import { statSync } from "node:fs";
import { Suspense } from "react";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { expect, it } from "vitest";
import { ROOT_STOREFRONT_ID } from "./storefront-urls";
import { isVivellarMantaLanding } from "./vivellar-editorial-matches";
import { galleryForProduct } from "./storefront-gallery";
import { MANTA_GALLERY_PATH, vivellarMantaGalleryImage } from "./vivellar-manta-gallery";
import { sizedImage } from "./media-url";
import { VivellarMantaLanding as Landing } from "@/components/sn/VivellarMantaLanding";
import { preloadVivellarProductDescription, VivellarMantaLanding } from "@/components/sn/VivellarProductDescription";
const product = { id: "1c0c7a9b-a5d6-4fa7-8063-a0295c9d4670", slug: "manta-para-sofa-king-comfort" };

it("isolates the landing and gallery to the exact live product", () => {
  expect(isVivellarMantaLanding(ROOT_STOREFRONT_ID, product.id, product.slug, false)).toBe(true);
  expect(galleryForProduct(ROOT_STOREFRONT_ID, product).resolveImage).toBe(vivellarMantaGalleryImage);
  for (const candidate of [{ ...product, id: "other" }, { ...product, slug: "other" }]) {
    expect(isVivellarMantaLanding(ROOT_STOREFRONT_ID, candidate.id, candidate.slug, false)).toBe(false);
    expect(galleryForProduct(ROOT_STOREFRONT_ID, candidate).resolveImage).not.toBe(vivellarMantaGalleryImage);
  }
  expect(isVivellarMantaLanding(ROOT_STOREFRONT_ID, product.id, product.slug, true)).toBe(false);
  expect(isVivellarMantaLanding("other-store", product.id, product.slug, false)).toBe(false);
  expect(vivellarMantaGalleryImage("/api/public/media/other.jpeg")).toBeUndefined();
});

it("uses light responsive local gallery assets matching the preload", () => {
  const gallery = vivellarMantaGalleryImage(MANTA_GALLERY_PATH)!;
  expect(gallery.thumb.src).toBe(sizedImage(MANTA_GALLERY_PATH, 160));
  expect(statSync("public" + gallery.thumb.src).size).toBeLessThan(10000);
  expect(statSync("public" + gallery.image.src).size).toBeLessThan(160000);
  for (const candidate of gallery.image.srcSet.split(", ")) expect(statSync("public" + candidate.split(" ")[0]).size).toBeGreaterThan(0);
});

it("renders the 3m offer without advertising an uncatalogued smaller size", async () => {
  await preloadVivellarProductDescription(ROOT_STOREFRONT_ID, product);
  const html = renderToString(<Suspense fallback={<em>placeholder</em>}><VivellarMantaLanding /></Suspense>);
  expect(html).toContain("vivellar-manta-titulo");
  expect(html).not.toContain("placeholder");
  expect(html).not.toContain("180 × 230 cm");
  expect(html).not.toContain("11-guia-medidas-uso");
  expect(html.match(/loading="lazy"/g)).toHaveLength(10);
  expect(html).toContain("180 × 300 cm");
  expect(html).not.toMatch(/<button|<form|<script|fonts.googleapis/);
});

it("shows the two-size artwork only when the smaller size is offered", () => {
  const html = renderToStaticMarkup(<Landing showSmallSize />);
  expect(html).toContain("180 × 230 cm");
  expect(html.match(/loading="lazy"/g)).toHaveLength(11);
  for (const match of html.matchAll(/(\/product-landings\/manta-sofa\/[\w-]+\.webp)/g)) {
    expect(statSync("public" + match[1]).size).toBeGreaterThan(0);
  }
});
