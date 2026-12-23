import { statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { sizedImage, imageSrcSet } from "./media-url";
import { vivellarJutaGalleryImage } from "./vivellar-juta-gallery";

describe("Vivellar Juta gallery", () => {
  const ids = [
    "8bb09a8c-584e-42dd-b6fa-1c5e8569e00d",
    "4757f516-8cbc-439a-bb9b-d1141a60e4f9",
    "61faafc4-8c7d-458c-8b8b-0ca4cbbde658",
    "0b6c9d4c-6612-4558-ac4f-43107203b0ca",
  ];

  it("maps each existing slide to its own responsive WebP and tiny thumbnail", () => {
    for (const [index, id] of ids.entries()) {
      const path = `/product-gallery/gaveteiro/slide-${index + 1}`;
      const resolved = vivellarJutaGalleryImage(`/api/public/media/${id}.png`);
      expect(resolved?.image.src).toBe(`${path}-720.webp`);
      expect(resolved?.thumb.src).toBe(`${path}-160.webp`);
      expect(statSync("public" + resolved!.thumb.src).size).toBeLessThan(5_000);
      expect(resolved?.image.srcSet).toBe([480, 720, 1080].map((w) => `${path}-${w}.webp ${w}w`).join(", "));
      for (const width of [480, 720, 1080]) {
        expect(statSync(`public${path}-${width}.webp`).size).toBeLessThan(200_000);
      }
    }
  });

  it("uses the new JPEG uploads as responsive WebP, including variant thumbnails", () => {
    for (const [index, id] of [
      "369d1139-0083-40c2-b44d-07c51b3377b0",
      "dbda05de-4f08-4f71-9476-620501d78708",
    ].entries()) {
      const path = `/product-gallery/gaveteiro/slide-${index + 5}`;
      const url = `/api/public/media/${id}.jpeg`;
      const resolved = vivellarJutaGalleryImage(url);
      expect(resolved?.image.src).toBe(`${path}-720.webp`);
      expect(resolved?.thumb.src).toBe(`${path}-160.webp`);
      expect(resolved?.image.srcSet).toBe([480, 720, 1024].map((w) => `${path}-${w}.webp ${w}w`).join(", "));
      expect(sizedImage(url, 160)).toBe(`${path}-160.webp`);
      expect(imageSrcSet(url)).toContain(`${path}-160.webp 160w`);
      expect(statSync("public" + resolved!.thumb.src).size).toBeLessThan(5_000);
      for (const width of [480, 720, 1024]) {
        expect(statSync(`public${path}-${width}.webp`).size).toBeLessThan(150_000);
      }
    }
  });

  it("retains fallback for a new upload or a media file of another product", () => {
    expect(vivellarJutaGalleryImage("/api/public/media/4232c28d-c9a4-430c-a679-61c1c0a066dc.webp")).toBeUndefined();
    expect(vivellarJutaGalleryImage("https://assets.example.invalid/new-color.png")).toBeUndefined();
  });
});
