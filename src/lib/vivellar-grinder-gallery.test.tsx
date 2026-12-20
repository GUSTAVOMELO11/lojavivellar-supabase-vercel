import { statSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SnGallery } from "@/components/sn/SnGallery";
import { GRINDER_GALLERY_SIZES, vivellarGrinderGalleryImage } from "./vivellar-grinder-gallery";

const mainUrl = "/api/public/media/5c3f93f5-45e5-4936-bac0-19f7daa4a65f.webp";
const detailUrl = "/api/public/media/70bbb737-4d14-4f6a-9466-c76e8a6e66d9.webp";
const media = [{ type: "image" as const, url: mainUrl }, { type: "image" as const, url: detailUrl }];

describe("Vivellar grinder gallery", () => {
  it("serves small thumbnails and exact responsive sizes without media redirects", () => {
    for (const { url } of media) {
      const copy = vivellarGrinderGalleryImage(url)!;
      expect(copy.thumb.src).toContain("-160.webp");
      expect(copy.image.src).toContain("-720.webp");
      expect(copy.image.srcSet).toMatch(/360w, .*480w, .*720w, .*1080w, .*1254w$/);
      expect(copy.image.srcSet).not.toContain("/api/public/media/");
      expect(copy.image.sizes).toBe(GRINDER_GALLERY_SIZES);
    }
  });

  it("uses the exact current Christmas cover and thumbnail without redirect", () => {
    const url = "/api/public/media/1c2bfa72-7540-4944-ad78-61adbfae3def.png";
    const asset = vivellarGrinderGalleryImage(url)!;
    expect(asset.image.sizes).toBe(GRINDER_GALLERY_SIZES);
    expect(asset.image.srcSet.split(", ").map((item) => item.split(" ")[1])).toEqual(["360w", "480w", "720w", "1080w"]);
    expect(asset.thumb.src).toBe("/product-gallery/moedor/brinde-de-natal-160.webp");
    for (const src of [asset.thumb.src, ...asset.image.srcSet.split(", ").map((candidate) => candidate.split(" ")[0]!)]) {
      expect(src).toMatch(/^\/product-gallery\/moedor\/brinde-de-natal-\d+\.webp$/);
      expect(statSync("public" + src).size).toBeLessThan(130_000);
    }
  });

  it("preserves unknown or updated gallery photos", () => {
    expect(vivellarGrinderGalleryImage("/api/public/media/new.webp")).toBeUndefined();
  });

  it("keeps all six uploaded slides in order and defers their large copies", () => {
    const uploaded = [
      "/api/public/media/d19e98e9-b15c-41b1-9b9b-d6eea4092d85.webp",
      "/api/public/media/9d5fccfe-b5b9-45bf-8d8c-e435f8dfd6fc.webp",
      "/api/public/media/dc26e86c-fc95-481a-867c-6f1ade234819.webp",
      "/api/public/media/0efaafa2-2e29-4cfc-a128-b5f305dfae0f.webp",
      "/api/public/media/807484e2-4620-4c54-a718-1b50feb11497.webp",
      "/api/public/media/af0e88ed-7551-47a2-b164-89e9ecbf43aa.webp",
    ].map((url) => ({ type: "image" as const, url }));
    const doc = new DOMParser().parseFromString(renderToStaticMarkup(
      <SnGallery title="Moedor" media={[media[0]!, ...uploaded]} resolveImage={vivellarGrinderGalleryImage} deferInactiveImages />,
    ), "text/html");
    const slides = [...doc.querySelectorAll("[data-gallery-card] img")];
    const thumbs = [...doc.querySelectorAll("[data-gallery-thumbs] img")];
    expect(slides).toHaveLength(7);
    expect(thumbs).toHaveLength(7);
    uploaded.forEach(({ url }, i) => {
      const resolved = vivellarGrinderGalleryImage(url)!;
      expect(resolved.image.srcSet).toContain("1254w");
      expect(slides[i + 1]?.getAttribute("src")).toBe(resolved.thumb.src);
      expect(slides[i + 1]?.getAttribute("srcset")).toBe(thumbs[i + 1]?.getAttribute("srcset"));
      expect(thumbs[i + 1]?.getAttribute("src")).toBe(resolved.thumb.src);
    });
  });

  it("applies the files only when opted into the grinder gallery and retains navigation", () => {
    const html = renderToStaticMarkup(<SnGallery title="Moedor" media={media} resolveImage={vivellarGrinderGalleryImage} />);
    expect(html).toContain(vivellarGrinderGalleryImage(mainUrl)?.thumb.src);
    expect(html).toContain(vivellarGrinderGalleryImage(detailUrl)?.thumb.src);
    expect(html).not.toContain("/api/public/media/");
    expect(html).toContain("Próxima imagem");
    expect(html).toContain("Ver imagem 2");

    const normal = renderToStaticMarkup(<SnGallery title="Outro produto" media={media} />);
    expect(normal).toContain(`${mainUrl}?w=240`);
    expect(normal).not.toContain("moedor-principal-160.webp");
  });
});
