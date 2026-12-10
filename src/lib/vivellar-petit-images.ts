import { imageSrcSet, sizedImage, stableMediaUrl } from "./media-url";
import type { CustomSection } from "./product-custom-page";
import { ROOT_STOREFRONT_ID } from "./storefront-urls";

const BASE = "/product-gallery/petit";
const DESCRIPTION = "/assets/product-pages/petit";
const ORIGINALS = [
  "/api/public/media/c5f1a0bb-6b36-4882-2f94-0a8eae970d47.webp",
  "/api/public/media/ec599bae-cb49-f5d8-881b-7c1828858972.webp",
  "/api/public/media/66498e25-0db3-c37e-4d1f-f819455abce2.webp",
  "/api/public/media/800a5f1d-dcb6-5e55-e526-3bd89e59f285.webp",
  "/api/public/media/026ff42a-82d4-1982-9696-0fa71cc6f80d.webp",
  "/api/public/media/e59148f9-69c8-9d48-1236-5ccc8715bab5.webp",
];

export function hasVivellarPetitImageAssets(storeId: string, product: { id: string; slug: string }, preview = false) {
  return !preview &&
    storeId === ROOT_STOREFRONT_ID &&
    product.id === "faf623c7-6db6-4f63-92f2-1cf0fcb98e75" &&
    product.slug === "mini-maquina-de-lavar-roupas-1-2-kg-5-programas";
}

// Match the public gallery slot, including its fixed mobile side gutters.
const sizes = "(min-width: 1200px) 590px, (min-width: 1024px) calc(54.55vw - 67px), calc(100vw - 42px)";

export function vivellarPetitGalleryImage(url: string) {
  const original = stableMediaUrl(url);
  const index = ORIGINALS.indexOf(original);
  if (index < 0) return undefined;
  const thumbnail = `${BASE}/foto-${index + 1}-160.webp`;
  const thumb = { src: thumbnail, srcSet: `${thumbnail} 160w`, sizes: "160px" };

  if (index === 0) {
    return {
      thumb,
      image: {
        src: `${BASE}/foto-1-720.webp`,
        srcSet: `${BASE}/foto-1-360.webp 360w, ${BASE}/foto-1-480.webp 480w, ${BASE}/foto-1-720.webp 720w, ${original} 1254w`,
        sizes,
      },
    };
  }
  if (index === 1) {
    const full = `${BASE}/foto-2-1254.webp`;
    const candidates = imageSrcSet(original)?.replace(original, full);
    return {
      thumb,
      image: { src: sizedImage(original, 720), srcSet: candidates ?? `${full} 1254w`, sizes },
    };
  }
  // For these two photos the description already serves byte-identical copies.
  const src = index === 2 ? `${DESCRIPTION}/4c1b236517e604ba44d0.webp`
    : index === 4 ? `${DESCRIPTION}/ff98a49b2e0b2ea820b6.webp`
    : original;
  return { thumb, image: { src, srcSet: `${src} 1254w`, sizes } };
}

export function optimizeVivellarPetitDescriptionImages(sections: CustomSection[]) {
  return sections.map(section =>
    section.type === "image_text" && section.image === `${DESCRIPTION}/6e7cf5d8fc754ac4a244.webp`
      ? { ...section, image: `${BASE}/arte-6e7cf5d8-1254.webp` }
      : section,
  );
}
