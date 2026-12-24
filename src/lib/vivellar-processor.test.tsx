import { existsSync, statSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SnGallery } from "@/components/sn/SnGallery";
import { VivellarProcessorLanding } from "@/components/sn/VivellarProcessorLanding";
import { ROOT_STOREFRONT_ID } from "./storefront-urls";
import { isVivellarProcessor, vivellarProcessorGalleryImage } from "./vivellar-processor";

const slug = "processador-eletrico-multifuncional-300w-inox";
const primary = "/api/public/media/23b31560-a15b-4a64-ac89-e1062be3d94b.webp";
const prep = "/api/public/media/dabae5f1-a380-43ab-ad2d-bd4f476bc336.webp";

describe("Vivellar processor product page", () => {
  it("leaves other product pages and unknown media on the usual path", () => {
    expect(isVivellarProcessor(ROOT_STOREFRONT_ID, slug)).toBe(true);
    expect(isVivellarProcessor("another-store", slug)).toBe(false);
    expect(
      isVivellarProcessor(ROOT_STOREFRONT_ID, "processador-eletrico-multifuncional-600w-inox"),
    ).toBe(false);
    expect(vivellarProcessorGalleryImage("/different.webp")).toBeUndefined();
  });

  it("serves small thumbnails without changing the gallery", () => {
    for (const url of [primary, prep]) {
      const gallery = vivellarProcessorGalleryImage(url)!;
      expect(statSync("public" + gallery.thumb.src).size).toBeLessThan(15_000);
      expect(gallery.image.srcSet).not.toContain("/api/public/media/");
    }
    expect(vivellarProcessorGalleryImage(prep)?.image.srcSet).toContain("preparos-800.webp");
    const media = [
      { type: "image" as const, url: primary },
      { type: "image" as const, url: prep },
    ];
    const gallery = renderToStaticMarkup(
      <SnGallery title="Processador" media={media} resolveImage={vivellarProcessorGalleryImage} />,
    );
    expect(gallery).toContain("principal-160.webp");
    expect(gallery).toContain("Próxima imagem");
    const catalog = renderToStaticMarkup(<SnGallery title="Processador" media={media} />);
    expect(catalog).toContain("principal-160.webp");
    expect(catalog).toContain(prep + "?w=240");
  });

  it("keeps full-size offscreen photos out of the initial product gallery", () => {
    const media = [
      { type: "image" as const, url: primary },
      { type: "image" as const, url: prep },
    ];
    const page = renderToStaticMarkup(
      <SnGallery
        title="Processador"
        media={media}
        resolveImage={vivellarProcessorGalleryImage}
        deferInactiveImages
      />,
    );
    expect(page).toContain("principal-360.webp 360w");
    expect(page).toContain("principal-720.webp 720w");
    expect(page).toContain("principal-900.webp 900w");
    expect(page).toContain("preparos-160.webp");
    expect(page).not.toContain("preparos-800.webp");
    const unchanged = renderToStaticMarkup(
      <SnGallery title="Processador" media={media} resolveImage={vivellarProcessorGalleryImage} />,
    );
    expect(unchanged).toContain("preparos-800.webp");
  });

  it("renders only the new description with six deferred responsive images", () => {
    const source = renderToStaticMarkup(<VivellarProcessorLanding />);
    expect(source).toContain("Triture carnes, legumes e temperos");
    expect(source).toContain("600 W");
    expect(source).toContain("2L ou 3L");
    expect(source).toContain("vivellar-processador-titulo");
    expect(source).not.toContain("A receita pede tudo picado");
    expect(source).not.toMatch(/<(button|a|h1|script|iframe|form|video)\b/);
    expect(source).not.toContain("/product-landings/processador/v1/");
    expect(source.match(/loading="lazy"/g)).toHaveLength(6);
    for (const src of source.matchAll(
      /(?:src="|, |srcSet=")(\/product-landings\/processador\/v2\/[^" ,]+\.webp)/gi,
    )) {
      expect(existsSync("public" + src[1])).toBe(true);
    }
    expect(existsSync("public/product-landings/processador/v1/demonstracao-quadrada.mp4")).toBe(
      false,
    );
  });
});
