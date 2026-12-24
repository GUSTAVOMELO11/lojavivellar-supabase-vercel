import { stableMediaUrl } from "./media-url";
import { GALLERY_IMAGE_SIZES } from "./product-gallery";
const BASE = "/product-landings/gaveteiro-juta-2";
export const JUTA2_GALLERY_PATHS = [
  "/api/public/media/78b2da75-ee0b-48c8-ab4e-3a44fa80b202.png",
  "/api/public/media/813ff922-637c-4104-baa6-f7df6421e728.png",
  "/api/public/media/ea2c311a-135d-40c9-998f-c2d79120bdce.png",
  "/api/public/media/fbc74c5c-8bd3-4d0c-996b-603cd19a5efa.png",
  "/api/public/media/c3568571-6996-4127-804d-e75954b850d9.jpeg",
  "/api/public/media/cc6b044d-9b48-4661-97e7-7cd7c899694c.jpeg",
] as const;
export function vivellarJuta2GalleryImage(url: string) {
  const index = JUTA2_GALLERY_PATHS.findIndex((path) => path === stableMediaUrl(url));
  if (index < 0) return undefined;
  const maxWidth = index < 4 ? 1254 : 1024;
  const file = (width: number) => `${BASE}/galeria-${index + 1}-${width}.webp`;
  return {
    image: {
      src: file(720),
      srcSet: [480, 720, maxWidth].map((w) => `${file(w)} ${w}w`).join(", "),
      sizes: GALLERY_IMAGE_SIZES,
    },
    thumb: { src: file(160), srcSet: `${file(160)} 160w`, sizes: "160px" },
  };
}
