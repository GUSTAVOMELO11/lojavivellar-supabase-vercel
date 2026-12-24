import { statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { VivellarJuta2Landing } from "@/components/sn/VivellarJuta2Landing";
import { isVivellarJuta2Landing } from "./vivellar-editorial-matches";
import { JUTA2_GALLERY_PATHS, vivellarJuta2GalleryImage } from "./vivellar-juta2-gallery";
import { galleryForProduct } from "./storefront-gallery";
import { ROOT_STOREFRONT_ID } from "./storefront-urls";
import { sizedImage } from "./media-url";
const product = {
  id: "5b4e7aff-f02f-4c2a-aea5-4c58dcaf43d7",
  slug: "gaveteiro-organizador-multiuso-3-gavetas-2",
};
describe("second Juta product artwork", () => {
  it("scopes the description and gallery to the exact storefront and product", () => {
    expect(isVivellarJuta2Landing(ROOT_STOREFRONT_ID, product.id, product.slug, false)).toBe(true);
    expect(galleryForProduct(ROOT_STOREFRONT_ID, product).resolveImage).toBe(
      vivellarJuta2GalleryImage,
    );
    for (const candidate of [
      { ...product, id: "other" },
      { ...product, slug: "gaveteiro-organizador-multiuso-3-gavetas" },
    ]) {
      expect(galleryForProduct(ROOT_STOREFRONT_ID, candidate).resolveImage).not.toBe(
        vivellarJuta2GalleryImage,
      );
    }
    expect(galleryForProduct(ROOT_STOREFRONT_ID, product, true).resolveImage).not.toBe(
      vivellarJuta2GalleryImage,
    );
    expect(galleryForProduct("other", product).resolveImage).not.toBe(vivellarJuta2GalleryImage);
  });
  it("uses responsive WebP variants and lightweight thumbnails", () => {
    for (const path of JUTA2_GALLERY_PATHS) {
      const gallery = vivellarJuta2GalleryImage(path)!;
      expect(sizedImage(path, 160)).toBe(gallery.thumb.src);
      expect(statSync("public" + gallery.thumb.src).size).toBeLessThan(7000);
      expect(statSync("public" + gallery.image.src).size).toBeLessThan(100000);
      for (const variant of gallery.image.srcSet.split(", ")) {
        expect(statSync("public" + variant.split(" ")[0]).size).toBeGreaterThan(0);
      }
    }
    expect(vivellarJuta2GalleryImage("/api/public/media/new.png")).toBeUndefined();
  });
  it("renders five deferred images and a silent demonstration without eager video transfer", () => {
    const html = renderToStaticMarkup(<VivellarJuta2Landing />);
    expect(html.match(/loading="lazy"/g)).toHaveLength(5);
    expect(html).toContain("data-editorial-section");
    expect(html.match(/<video\b/g)).toHaveLength(1);
    expect(html).toContain('preload="none"');
    expect(html).toContain('muted=""');
    expect(html).toContain('loop=""');
    expect(html).toContain('playsInline=""');
    expect(html).not.toContain("autoplay");
    expect(html).toContain("01-gaveteiro-juta-480.webp");
    expect(
      statSync("public/product-landings/gaveteiro-juta-2/video-demonstracao.mp4").size,
    ).toBeLessThan(1500000);
    expect(html).not.toMatch(/<button|<form|<script|fonts.googleapis/);
    expect(html).toContain("Quantidade de gaveteiros conforme o kit escolhido acima");
  });
});
