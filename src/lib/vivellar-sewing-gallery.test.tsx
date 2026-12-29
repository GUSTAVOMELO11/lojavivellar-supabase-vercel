import { renderToStaticMarkup } from "react-dom/server";
import { statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SnGallery } from "@/components/sn/SnGallery";
import { vivellarSewingGalleryImage } from "./vivellar-sewing-gallery";

const urls = [
  "/api/public/media/4232c28d-c9a4-430c-a679-61c1c0a066dc.webp",
  "/api/public/media/3ed0a867-25ef-4e36-b15c-2899c1a16ed8.webp",
  "/api/public/media/3cf051dc-07ae-482d-911d-33892432fe63.webp",
  "/api/public/media/ae08820a-1b56-4147-87df-34c691975f1c.webp",
  "/api/public/media/74455a17-0dee-4d42-b0f1-be05df17254c.webp",
  "/api/public/media/b082ac85-ac6e-49e3-be1f-58990acc3e7d.webp",
];

describe("mini sewing public gallery", () => {
  it("uses small local thumbnails for only the known catalog URLs", () => {
    expect(vivellarSewingGalleryImage("/api/public/media/new.webp")).toBeUndefined();
    let total = 0;
    for (const url of urls) {
      const match = vivellarSewingGalleryImage(url)!;
      total += statSync("public" + match.thumb.src).size;
    }
    expect(total).toBeLessThan(30_000);
  });

  it("uses a shared thumbnail until the second kit is opened", () => {
    const kitUrls = [
      "/api/public/media/b6950c7d-45ea-4c5d-a702-80faec8d6fa6.webp",
      "/api/public/media/201a3ed7-fcdf-400d-ac6f-0609d1b5f989.webp",
    ] as const;
    const html = new DOMParser().parseFromString(
      renderToStaticMarkup(
        <SnGallery
          title="Mini máquina"
          media={kitUrls.map((url) => ({ type: "image", url }))}
          resolveImage={vivellarSewingGalleryImage}
          deferInactiveImages
        />,
      ),
      "text/html",
    );
    const slides = html.querySelectorAll("[data-gallery-card] img");
    const thumbs = html.querySelectorAll("[data-gallery-thumbs] img");
    const hero = vivellarSewingGalleryImage(kitUrls[0])!;
    expect(
      vivellarSewingGalleryImage("/api/public/media/68457c80-3350-46b0-9974-c7419d287a8e.webp"),
    ).toEqual(hero);
    expect(
      vivellarSewingGalleryImage("/api/public/media/ca497d27-dc1a-4714-9410-222b9d4fff09.webp"),
    ).toEqual(vivellarSewingGalleryImage(kitUrls[1]));
    for (const url of [...kitUrls, ...urls]) {
      const { image, thumb } = vivellarSewingGalleryImage(url)!;
      for (const record of [image, thumb]) {
        expect(record.srcSet).toContain(record.src);
        for (const candidate of record.srcSet.split(", ")) {
          const [file] = candidate.split(" ");
          expect(file).toMatch(/^\/product-gallery\/costura\/cacau\//);
          expect(statSync("public" + file).size).toBeLessThan(100_000);
        }
      }
    }
    expect(slides[0]?.getAttribute("srcset")).toBe(hero.image.srcSet);
    expect(hero.image.srcSet).toContain("kit-128-960.webp 960w");
    expect(slides[1]?.getAttribute("src")).toBe(thumbs[1]?.getAttribute("src"));
    expect(slides[1]?.getAttribute("src")).toContain("kit-42-160.webp");
    expect(statSync("public" + hero.thumb.src).size).toBeLessThan(10_000);
  });

  it("loads only the first slide at gallery resolution, keeping the six photos and buttons", () => {
    const data = urls.map((url) => ({ type: "image" as const, url }));
    const doc = new DOMParser().parseFromString(
      renderToStaticMarkup(
        <SnGallery
          title="Mini máquina"
          media={data}
          resolveImage={vivellarSewingGalleryImage}
          deferInactiveImages
        />,
      ),
      "text/html",
    );
    const slides = Array.from(doc.querySelectorAll("[data-gallery-card] img"));
    const thumbs = Array.from(doc.querySelectorAll("[data-gallery-thumbs] img"));
    expect(slides).toHaveLength(6);
    expect(thumbs).toHaveLength(6);
    expect(slides[0]!.getAttribute("srcset")).toBe(
      vivellarSewingGalleryImage(urls[0]!)?.image.srcSet,
    );
    expect(slides[0]!.getAttribute("loading")).toBe("eager");
    const hero = vivellarSewingGalleryImage(urls[0]!)!.image;
    expect(hero.srcSet).not.toContain("/api/public/media");
    expect(hero.srcSet).toContain("/product-gallery/costura/cacau/slide-1-1080.webp 1080w");
    expect(statSync("public/product-gallery/costura/cacau/slide-1-1080.webp").size).toBeLessThan(
      98_000,
    );
    for (let i = 1; i < slides.length; i++) {
      expect(slides[i]!.getAttribute("src")).toBe(thumbs[i]!.getAttribute("src"));
      expect(slides[i]!.getAttribute("loading")).toBe("lazy");
      expect(vivellarSewingGalleryImage(urls[i]!)?.image.src).toContain(`/cacau/slide-${i + 1}-`);
    }
  });
});
