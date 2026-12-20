import { stableMediaUrl } from "./media-url";

const BASE = "/product-gallery/gaveteiro";
const originalIds = [
  "8bb09a8c-584e-42dd-b6fa-1c5e8569e00d",
  "4757f516-8cbc-439a-bb9b-d1141a60e4f9",
  "61faafc4-8c7d-458c-8b8b-0ca4cbbde658",
  "0b6c9d4c-6612-4558-ac4f-43107203b0ca",
];
const originals = originalIds.map((id) => `/api/public/media/${id}.png`);

// Match the initial preload to the gallery's displayed width.
const sizes = "(min-width: 1280px) 630px, (min-width: 1024px) calc(54.55vw - 75px), calc(100vw - 42px)";

export function vivellarJutaGalleryImage(url: string) {
  const index = originals.indexOf(stableMediaUrl(url));
  // Future replacements and unmapped variant photos use the original media path.
  if (index < 0) return undefined;
  const path = (width: number) => `${BASE}/slide-${index + 1}-${width}.webp`;
  const thumb = path(160);
  return {
    image: {
      src: path(720),
      srcSet: [480, 720, 1080].map((width) => `${path(width)} ${width}w`).join(", "),
      sizes,
    },
    thumb: { src: thumb, srcSet: `${thumb} 160w`, sizes: "160px" },
  };
}
