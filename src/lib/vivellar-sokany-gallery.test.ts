import { statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { vivellarSokanyGalleryImage, SOKANY_GALLERY_ASSETS } from "./vivellar-sokany-gallery";
import { sizedImage } from "./media-url";
import { galleryForProduct } from "./storefront-gallery";
import { ROOT_STOREFRONT_ID } from "./storefront-urls";

describe("SOKANY 1500W gallery", () => {
  it("uses tiny thumbnails and responsive WebP copies for the five exact uploads", () => {
    for (const asset of SOKANY_GALLERY_ASSETS) {
      const base = `/product-landings/moedor-sokany-1500w/${asset.name}`;
      const resolved = vivellarSokanyGalleryImage(asset.path)!;
      expect(resolved.image.src).toBe(`${base}-720.webp`);
      expect(resolved.thumb.src).toBe(`${base}-160.webp`);
      expect(sizedImage(asset.path, 160)).toBe(resolved.thumb.src);
      expect(statSync("public" + resolved.thumb.src).size).toBeLessThan(7000);
      expect(resolved.image.srcSet).toBe([480, 720, asset.width].map(w => `${base}-${w}.webp ${w}w`).join(", "));
      for (const width of [480, 720, asset.width]) {
        expect(statSync(`public${base}-${width}.webp`).size).toBeLessThan(180000);
      }
    }
    expect(vivellarSokanyGalleryImage("/api/public/media/new-photo.webp")).toBeUndefined();
  });
  it("applies only to this product's public gallery", () => {
    const product = { id: "a1400423-2d3f-42db-9f15-8f51a2045d85", slug: "moedor-de-carne-eletrico-em-aco-inox-1500w-multifuncional" };
    expect(galleryForProduct(ROOT_STOREFRONT_ID, product).resolveImage).toBe(vivellarSokanyGalleryImage);
    expect(galleryForProduct(ROOT_STOREFRONT_ID, product, true).resolveImage).not.toBe(vivellarSokanyGalleryImage);
    expect(galleryForProduct("different-store", product).resolveImage).not.toBe(vivellarSokanyGalleryImage);
    expect(galleryForProduct(ROOT_STOREFRONT_ID, { ...product, id: "other" }).resolveImage).not.toBe(vivellarSokanyGalleryImage);
  });
});
