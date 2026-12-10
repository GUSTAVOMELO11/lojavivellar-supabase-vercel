import { fireEvent, render } from "@testing-library/react";
import { statSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { SnGallery } from "@/components/sn/SnGallery";
import type { CustomSection } from "./product-custom-page";
import { ROOT_STOREFRONT_ID } from "./storefront-urls";
import {
  hasVivellarPetitImageAssets,
  optimizeVivellarPetitDescriptionImages,
  vivellarPetitGalleryImage,
} from "./vivellar-petit-images";

const urls = [
  "c5f1a0bb-6b36-4882-2f94-0a8eae970d47", "ec599bae-cb49-f5d8-881b-7c1828858972",
  "66498e25-0db3-c37e-4d1f-f819455abce2", "800a5f1d-dcb6-5e55-e526-3bd89e59f285",
  "026ff42a-82d4-1982-9696-0fa71cc6f80d", "e59148f9-69c8-9d48-1236-5ccc8715bab5",
].map(id => `/api/public/media/${id}.webp`);
const data = urls.map((url, i) => ({ type: "image" as const, url, alt: `Foto ${i + 1}` }));
const gallery = <SnGallery title="Mini máquina de lavar" media={data} resolveImage={vivellarPetitGalleryImage} deferInactiveImages />;

describe("Vivellar Petit public image assets", () => {
  const product = {
    id: "faf623c7-6db6-4f63-92f2-1cf0fcb98e75",
    slug: "mini-maquina-de-lavar-roupas-1-2-kg-5-programas",
  };
  it("limits changes to the exact published product; leaves new uploads unmapped", () => {
    expect(hasVivellarPetitImageAssets(ROOT_STOREFRONT_ID, product)).toBe(true);
    expect(hasVivellarPetitImageAssets(ROOT_STOREFRONT_ID, product, true)).toBe(false);
    expect(hasVivellarPetitImageAssets("other-store", product)).toBe(false);
    expect(hasVivellarPetitImageAssets(ROOT_STOREFRONT_ID, { ...product, id: "other-product" })).toBe(false);
    expect(hasVivellarPetitImageAssets(ROOT_STOREFRONT_ID, { ...product, slug: "other-slug" })).toBe(false);
    expect(vivellarPetitGalleryImage("/api/public/media/new.webp")).toBeUndefined();
  });

  it("preserves all six photos in order and defers larger gallery requests", () => {
    const doc = new DOMParser().parseFromString(renderToStaticMarkup(gallery), "text/html");
    const slides = [...doc.querySelectorAll("[data-gallery-card] img")];
    const thumbs = [...doc.querySelectorAll("[data-gallery-thumbs] img")];
    expect(slides.map(img => img.getAttribute("alt"))).toEqual(data.map(m => m.alt));
    expect(thumbs).toHaveLength(6);
    const hero = vivellarPetitGalleryImage(urls[0]!)!.image;
    expect(slides[0]!.getAttribute("srcset")).toBe(hero.srcSet);
    expect(slides[0]!.getAttribute("sizes")).toBe(hero.sizes);
    const preload = doc.querySelector('link[rel="preload"][as="image"]');
    expect(preload?.getAttribute("imagesizes")).toBe(hero.sizes);
    expect(preload?.getAttribute("imagesrcset")).toBe(hero.srcSet);
    for (let i = 1; i < slides.length; i++) {
      expect(slides[i]!.getAttribute("src")).toBe(thumbs[i]!.getAttribute("src"));
      expect(slides[i]!.getAttribute("loading")).toBe("lazy");
    }
    const initial = statSync("public" + hero.src).size +
      thumbs.reduce((sum, img) => sum + statSync("public" + img.getAttribute("src")).size, 0);
    expect(initial).toBeLessThan(65_000);
  });

  it("requests the larger photo when its thumbnail is selected", () => {
    const previous = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "scrollTo");
    Object.defineProperty(HTMLElement.prototype, "scrollTo", { configurable: true, value: vi.fn() });
    try {
      const { container } = render(gallery);
      const rail = container.querySelector("[data-gallery-card] > div")!;
      const secondSlide = rail.querySelectorAll("img")[1]!;
      expect(secondSlide.getAttribute("src")).toBe(vivellarPetitGalleryImage(urls[1]!)!.thumb.src);
      fireEvent.click(container.querySelectorAll("[data-gallery-thumbs] button")[1]!);
      expect(secondSlide.getAttribute("srcset")).toBe(vivellarPetitGalleryImage(urls[1]!)!.image.srcSet);
      expect(secondSlide.getAttribute("srcset")).not.toContain(urls[1]!);
      expect(secondSlide.getAttribute("loading")).toBe("eager");
    } finally {
      if (previous) Object.defineProperty(HTMLElement.prototype, "scrollTo", previous);
      else Reflect.deleteProperty(HTMLElement.prototype, "scrollTo");
    }
  });

  it("reuses identical images, replacing only the heavy description asset at render time", () => {
    expect(vivellarPetitGalleryImage(urls[2]!)!.image.src).toBe("/assets/product-pages/petit/4c1b236517e604ba44d0.webp");
    expect(vivellarPetitGalleryImage(urls[4]!)!.image.src).toBe("/assets/product-pages/petit/ff98a49b2e0b2ea820b6.webp");
    const section = { type: "image_text", image: "/assets/product-pages/petit/6e7cf5d8fc754ac4a244.webp", title: "Mesmo título" } as CustomSection;
    const other = { ...section, image: "/new.webp" };
    const result = optimizeVivellarPetitDescriptionImages([section, other]);
    expect(result).toEqual([{ ...section, image: "/product-gallery/petit/arte-6e7cf5d8-1254.webp" }, other]);
    expect(result[1]).toBe(other);
    expect(statSync("public" + result[0]!.image).size).toBeLessThan(100_000);
  });
});
