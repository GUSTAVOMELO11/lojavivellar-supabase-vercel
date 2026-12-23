import { stableMediaUrl } from "./media-url";

const BASE = "/product-gallery/gaveteiro";
const originalIds = [
  "8bb09a8c-584e-42dd-b6fa-1c5e8569e00d",
  "4757f516-8cbc-439a-bb9b-d1141a60e4f9",
  "61faafc4-8c7d-458c-8b8b-0ca4cbbde658",
  "0b6c9d4c-6612-4558-ac4f-43107203b0ca",
];
const originals = [
  ...originalIds.map((id) => ({ url: `/api/public/media/${id}.png`, maxWidth: 1080 })),
  { url: "/api/public/media/369d1139-0083-40c2-b44d-07c51b3377b0.jpeg", maxWidth: 1024 },
  { url: "/api/public/media/dbda05de-4f08-4f71-9476-620501d78708.jpeg", maxWidth: 1024 },
];

// Match the initial preload to the gallery's displayed width.
const sizes = "(min-width: 1280px) 630px, (min-width: 1024px) calc(54.55vw - 75px), calc(100vw - 42px)";

export function vivellarJutaGalleryImage(url: string) {
  const index = originals.findIndex((original) => original.url === stableMediaUrl(url));
  // Future replacements and unmapped variant photos use the original media path.
  const original = originals[index];
  if (!original) return undefined;
  const path = (width: number) => `${BASE}/slide-${index + 1}-${width}.webp`;
  const thumb = path(160);
  return {
    image: {
      src: path(720),
      srcSet: [480, 720, original.maxWidth].map((width) => `${path(width)} ${width}w`).join(", "),
      sizes,
    },
    thumb: { src: thumb, srcSet: `${thumb} 160w`, sizes: "160px" },
  };
}
