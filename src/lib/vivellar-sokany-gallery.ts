import { stableMediaUrl } from "./media-url";
import { GALLERY_IMAGE_SIZES } from "./product-gallery";

const BASE = "/product-landings/moedor-sokany-1500w";
// Match the immutable upload URLs only. Three gallery photos are shared
// with the description artwork and reuse those responsive WebP assets.
export const SOKANY_GALLERY_ASSETS = [
  {
    path: "/api/public/media/a05c1ce3-5136-46cc-ad94-974011f4fe33.webp",
    name: "capa-galeria",
    width: 1000,
  },
  {
    path: "/api/public/media/868ce97f-cfae-441a-be1c-2a247cdcf6d7.jpeg",
    name: "01-diferentes-ingredientes-v2",
    width: 1024,
  },
  {
    path: "/api/public/media/2eda28e2-4537-488b-9e44-3c444e201f8f.jpeg",
    name: "02-detalhes-aco-inox-v2",
    width: 1024,
  },
  {
    path: "/api/public/media/9520c36c-704c-4c39-b827-15b338b73e41.jpeg",
    name: "07-acessorio-enchidos",
    width: 1024,
  },
  {
    path: "/api/public/media/090b376b-7b2f-4b33-998c-78ab27ed708c.webp",
    name: "uso-pratico-galeria",
    width: 1024,
  },
] as const;

export function vivellarSokanyGalleryImage(url: string) {
  const asset = SOKANY_GALLERY_ASSETS.find((item) => item.path === stableMediaUrl(url));
  if (!asset) return undefined;
  const file = (width: number) => `${BASE}/${asset.name}-${width}.webp`;
  return {
    image: {
      src: file(720),
      srcSet: [480, 720, asset.width].map((width) => `${file(width)} ${width}w`).join(", "),
      sizes: GALLERY_IMAGE_SIZES,
    },
    thumb: { src: file(160), srcSet: `${file(160)} 160w`, sizes: "160px" },
  };
}
