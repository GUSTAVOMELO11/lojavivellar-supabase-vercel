import { stableMediaUrl } from "./media-url";

export const MANTA_GALLERY_PATH = "/api/public/media/ec660501-dd37-4474-8492-0f7ea9979b47.jpeg";
// /assets is immutable in production. Use a new folder when replacing the files.
const MANTA_ASSETS = "/assets/product-pages/manta-v1";
const BASE = "/product-landings/manta-sofa/galeria-capa";
const widths = [480, 640, 720, 800, 960, 1080, 1200, 1280, 1440];
const sizes =
  "(min-width: 1280px) 624px, (min-width: 1024px) calc(54.55vw - 74px), calc(100vw - 42px)";

export function vivellarMantaGalleryImage(url: string) {
  if (stableMediaUrl(url) !== MANTA_GALLERY_PATH) return undefined;
  // Reuse the catalog versions and fill the gaps for high-density screens.
  const file = (width: number) =>
    [160, 480, 720, 1080, 1440].includes(width)
      ? `${BASE}-${width}.webp`
      : `${MANTA_ASSETS}/galeria-capa-${width}.webp`;
  return {
    image: {
      src: file(720),
      srcSet: widths.map((width) => `${file(width)} ${width}w`).join(", "),
      sizes,
    },
    thumb: { src: file(160), srcSet: `${file(160)} 160w`, sizes: "160px" },
  };
}
