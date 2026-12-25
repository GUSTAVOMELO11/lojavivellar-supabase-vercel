import { stableMediaUrl } from "./media-url";
import { GALLERY_IMAGE_SIZES } from "./product-gallery";

export const MANTA_GALLERY_PATH = "/api/public/media/ec660501-dd37-4474-8492-0f7ea9979b47.jpeg";
const BASE = "/product-landings/manta-sofa/galeria-capa";
export function vivellarMantaGalleryImage(url: string) {
  if (stableMediaUrl(url) !== MANTA_GALLERY_PATH) return undefined;
  const file = (width: number) => `${BASE}-${width}.webp`;
  return {
    image: {
      src: file(720),
      srcSet: [480, 720, 1080, 1440].map(width => `${file(width)} ${width}w`).join(", "),
      sizes: GALLERY_IMAGE_SIZES,
    },
    thumb: { src: file(160), srcSet: `${file(160)} 160w`, sizes: "160px" },
  };
}
