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
import {
  preloadVivellarProductDescription,
  VivellarMantaLanding,
} from "@/components/sn/VivellarProductDescription";
const product = {
  id: "1c0c7a9b-a5d6-4fa7-8063-a0295c9d4670",
  slug: "manta-para-sofa-king-comfort",
};

it("isolates the landing and gallery to the exact live product", () => {
  expect(isVivellarMantaLanding(ROOT_STOREFRONT_ID, product.id, product.slug, false)).toBe(true);
  expect(galleryForProduct(ROOT_STOREFRONT_ID, product).resolveImage).toBe(
    vivellarMantaGalleryImage,
  );
  for (const candidate of [
    { ...product, id: "other" },
    { ...product, slug: "other" },
  ]) {
    expect(isVivellarMantaLanding(ROOT_STOREFRONT_ID, candidate.id, candidate.slug, false)).toBe(
      false,
    );
    expect(galleryForProduct(ROOT_STOREFRONT_ID, candidate).resolveImage).not.toBe(
      vivellarMantaGalleryImage,
    );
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
  expect(gallery.image.srcSet).toContain("galeria-capa-800.webp 800w");
  expect(gallery.image.srcSet).toContain("galeria-capa-1200.webp 1200w");
  for (const candidate of gallery.image.srcSet.split(", "))
    expect(statSync("public" + candidate.split(" ")[0]).size).toBeGreaterThan(0);
});

it("renders the 3m offer without advertising an uncatalogued smaller size", async () => {
  await preloadVivellarProductDescription(ROOT_STOREFRONT_ID, product);
  const html = renderToString(
    <Suspense fallback={<em>placeholder</em>}>
      <VivellarMantaLanding />
    </Suspense>,
  );
  expect(html).toContain("vivellar-manta-titulo");
  expect(html).not.toContain("placeholder");
  expect(html).not.toContain("180 × 230 cm");
  expect(html).not.toContain("11-guia-medidas-uso");
  expect(html).toContain("180 × 300 cm");
  expect(html).not.toMatch(/<button|<form|<script|fonts.googleapis/);
});

function description(showSmallSize = false) {
  return new DOMParser().parseFromString(
    renderToStaticMarkup(<Landing showSmallSize={showSmallSize} />),
    "text/html",
  );
}

it("keeps the approved content in order without duplicating storefront navigation or branding", () => {
  const doc = description(true);
  expect(doc.querySelector("header, footer, nav, a, h1, .kc-logo")).toBeNull();
  expect(doc.body.textContent).not.toMatch(/voltar ao topo|vivellar|king comfort|memórias/i);
  expect(doc.body.textContent).toContain("Manta para Sofá Protetora");
  expect(doc.querySelector("#vivellar-manta-titulo")?.textContent).toContain("Renove seu sofá");
  expect(doc.images[0]?.getAttribute("src")).toContain("01-antes-e-depois");
  expect(doc.querySelectorAll("#kc-pets .kc-benefits li")).toHaveLength(4);
  expect(
    Array.from(doc.querySelectorAll("article > section"), (section) => section.id).slice(1),
  ).toEqual(["kc-pets", "kc-faces", "kc-tecido", "kc-cuidado", "kc-medidas", "kc-faq"]);
  expect(doc.body.textContent?.match(/guia de medidas/gi)).toHaveLength(1);
  const guide = doc.querySelector("#kc-medidas");
  expect(guide?.textContent).toContain("180 × 230 cm");
  expect(guide?.textContent).toContain("180 × 300 cm");
});

it("keeps the four detail photos selectable and the five questions expandable", () => {
  const doc = description();
  const radios = doc.querySelectorAll<HTMLInputElement>('#kc-tecido input[type="radio"]');
  expect(radios).toHaveLength(4);
  expect(radios[0]?.checked).toBe(true);
  for (const radio of radios) {
    radio.click();
    expect(radio.checked).toBe(true);
    expect(doc.querySelectorAll("#kc-tecido input:checked")).toHaveLength(1);
  }
  expect(doc.querySelectorAll("#kc-tecido figure img")).toHaveLength(4);
  expect(doc.querySelectorAll("#kc-faq details > summary")).toHaveLength(5);
});

it("serves all eight description photos lazily with local responsive assets", () => {
  const photos = new Set<string>();
  const doc = description();
  const diagrams = doc.querySelectorAll<HTMLImageElement>("#kc-medidas img");
  expect(diagrams).toHaveLength(4);
  for (const diagram of diagrams) {
    expect(diagram.src).toMatch(/\/medir-[a-z-]+\.svg$/);
    expect(diagram.loading || diagram.getAttribute("loading")).toBe("lazy");
    expect(statSync("public" + diagram.getAttribute("src")).size).toBeGreaterThan(0);
  }
  for (const image of doc.images) {
    if (image.closest("#kc-medidas")) continue;
    const src = image.getAttribute("src")!;
    const base = src.replace(/-\d+\.webp$/, "");
    expect(base).toMatch(/^\/product-landings\/manta-sofa\/protetora\/[\w-]+$/);
    expect(image.getAttribute("loading")).toBe("lazy");
    expect(statSync("public" + src).size).toBeGreaterThan(0);
    if (image.closest("label")) {
      expect(src).toBe(base + "-160.webp");
      continue;
    }
    photos.add(base);
    expect(image.alt).toBeTruthy();
    expect(image.sizes).toBeTruthy();
    expect(image.getAttribute("fetchpriority")).toBe("low");
    const avif = image
      .closest("picture")
      ?.querySelector<HTMLSourceElement>('source[type="image/avif"]');
    expect(avif?.sizes).toBe(image.sizes);
    if (image.closest(".kc-view")) expect(image.sizes).not.toContain("auto");
    const candidates = new Map(
      avif!.srcset.split(", ").map((candidate) => {
        const [file, size] = candidate.split(" ");
        expect(file).toMatch(/^\/assets\/product-pages\/manta-v\d+\/[\w-]+\.avif$/);
        const bytes = statSync("public" + file).size;
        expect(bytes).toBeGreaterThan(0);
        return [size, bytes] as const;
      }),
    );
    expect(candidates.has("960w")).toBe(true);
    for (const width of [480, 720, 1200]) {
      const file = `${base}-${width}.webp`;
      expect(image.srcset).toContain(`${file} ${width}w`);
      expect(candidates.get(width + "w")).toBeLessThan(statSync("public" + file).size);
    }
  }
  expect(photos.size).toBe(8);
});
