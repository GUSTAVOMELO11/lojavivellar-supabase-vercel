import { imageSrcSet, sizedImage, stableMediaUrl } from "./media-url";

const BASE = "/product-gallery/costura";
const originals = [
  "/api/public/media/4232c28d-c9a4-430c-a679-61c1c0a066dc.webp",
  "/api/public/media/3ed0a867-25ef-4e36-b15c-2899c1a16ed8.webp",
  "/api/public/media/3cf051dc-07ae-482d-911d-33892432fe63.webp",
  "/api/public/media/ae08820a-1b56-4147-87df-34c691975f1c.webp",
  "/api/public/media/74455a17-0dee-4d42-b0f1-be05df17254c.webp",
  "/api/public/media/b082ac85-ac6e-49e3-be1f-58990acc3e7d.webp",
];

// Use the same effective slot for the rendered hero and its early preload.
const sizes = "(min-width: 1280px) 630px, (min-width: 1024px) calc(54.55vw - 75px), calc(100vw - 42px)";

export function vivellarSewingGalleryImage(url: string) {
  const original = stableMediaUrl(url);
  const index = originals.indexOf(original);
  if (index < 0) return undefined;

  const thumbnail = `${BASE}/slide-${index + 1}-160.webp`;
  const thumb = { src: thumbnail, srcSet: `${thumbnail} 160w`, sizes: "160px" };
  // Serve this known cover locally at every size, including high-density phones.
  // Other catalog photos retain the original source when actively selected.
  const image = index === 0 ? {
    src: `${BASE}/slide-1-720.webp?v=2`,
    srcSet: `${BASE}/slide-1-360.webp?v=2 360w, ${BASE}/slide-1-480.webp?v=2 480w, ${BASE}/slide-1-720.webp?v=2 720w, ${BASE}/slide-1-1080.webp?v=2 1080w`,
    sizes,
  } : {
    src: sizedImage(original, 720),
    srcSet: imageSrcSet(original)!,
    sizes,
  };
  return { image, thumb };
}
