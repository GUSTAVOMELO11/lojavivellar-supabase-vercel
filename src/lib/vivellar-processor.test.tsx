import { existsSync, statSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SnGallery } from "@/components/sn/SnGallery";
import { VivellarProcessorLanding } from "@/components/sn/VivellarProcessorLanding";
import { ROOT_STOREFRONT_ID } from "./storefront-urls";
import { isVivellarProcessor, PROCESSOR_ART, vivellarProcessorGalleryImage } from "./vivellar-processor";

const slug = "processador-eletrico-multifuncional-300w-inox";
const primary = "/api/public/media/23b31560-a15b-4a64-ac89-e1062be3d94b.webp";
const prep = "/api/public/media/dabae5f1-a380-43ab-ad2d-bd4f476bc336.webp";

describe("Vivellar processor product page", () => {
  it("leaves other product pages and unknown media on the usual path", () => {
    expect(isVivellarProcessor(ROOT_STOREFRONT_ID, slug)).toBe(true);
    expect(isVivellarProcessor("another-store", slug)).toBe(false);
    expect(isVivellarProcessor(ROOT_STOREFRONT_ID, "processador-eletrico-multifuncional-600w-inox")).toBe(false);
    expect(vivellarProcessorGalleryImage("/different.webp")).toBeUndefined();
  });

  it("serves a small thumbnail and shares gallery images with the landing", () => {
    for (const url of [primary, prep]) {
      const gallery = vivellarProcessorGalleryImage(url)!;
      expect(statSync("public" + gallery.thumb.src).size).toBeLessThan(15_000);
      expect(gallery.image.srcSet).not.toContain("/api/public/media/");
    }
    expect(vivellarProcessorGalleryImage(prep)?.image.srcSet).toBe(PROCESSOR_ART.prep.srcSet);
    const media = [{ type: "image" as const, url: primary }, { type: "image" as const, url: prep }];
    const gallery = renderToStaticMarkup(<SnGallery title="Processador" media={media} resolveImage={vivellarProcessorGalleryImage} />);
    expect(gallery).toContain("principal-160.webp");
    expect(gallery).toContain("Próxima imagem");
    const catalog = renderToStaticMarkup(<SnGallery title="Processador" media={media} />);
    expect(catalog).toContain("principal-160.webp");
    expect(catalog).toContain(prep + "?w=240");
  });

  it("keeps full-size offscreen photos out of the initial product gallery", () => {
    const media = [{ type: "image" as const, url: primary }, { type: "image" as const, url: prep }];
    const page = renderToStaticMarkup(<SnGallery title="Processador" media={media}
      resolveImage={vivellarProcessorGalleryImage} deferInactiveImages />);
    expect(page).toContain("principal-360.webp 360w");
    expect(page).toContain("principal-720.webp 720w");
    expect(page).toContain("principal-900.webp 900w");
    expect(page).toContain("preparos-160.webp");
    expect(page).not.toContain("preparos-800.webp");
    const unchanged = renderToStaticMarkup(<SnGallery title="Processador" media={media}
      resolveImage={vivellarProcessorGalleryImage} />);
    expect(unchanged).toContain("preparos-800.webp");
  });

  it("renders the opening with only a video and no photo or video preload", () => {
    const source = renderToStaticMarkup(<VivellarProcessorLanding />);
    expect(source).toContain("A receita pede tudo picado.");
    expect(source).toContain("Carne sem osso");
    expect(source).toContain("Como usar o processador");
    expect(source).not.toMatch(/<(button|a|h1|script|iframe|form)\b|40\s*dB|5 velocidades|8 segundos/i);
    expect(source.match(/loading="lazy"/g)).toHaveLength(4);
    const video = source.match(/<video[^>]+>/)?.[0];
    expect(video).toContain('preload="none"');
    expect(video).toContain('width="480" height="480"');
    expect(video).toContain('src="/product-landings/processador/v1/demonstracao-quadrada.mp4"');
    expect(video).not.toMatch(/\s(poster|autoplay)=/i);
    expect(source.match(/<figure class="art hero-art">.*?<\/figure>/)?.[0]).not.toContain("<img");
    expect(source).not.toContain("principal-480.webp");
    expect(statSync("public/product-landings/processador/v1/demonstracao-quadrada.mp4").size).toBeLessThan(360_000);
    for (const item of Object.values(PROCESSOR_ART)) {
      expect(existsSync("public" + item.src)).toBe(true);
      for (const src of item.srcSet.split(", ").map((part) => part.split(" ")[0]!)) {
        expect(existsSync("public" + src)).toBe(true);
      }
    }
  });
});
