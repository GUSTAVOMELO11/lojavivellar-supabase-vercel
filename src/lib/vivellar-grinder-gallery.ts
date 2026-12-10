import main160 from "@/assets/storefront-images/moedor-principal-160.webp?url&no-inline";
import main360 from "@/assets/storefront-images/moedor-principal-360.webp?url&no-inline";
import main480 from "@/assets/storefront-images/moedor-principal-480.webp?url&no-inline";
import main720 from "@/assets/storefront-images/moedor-principal-720.webp?url&no-inline";
import main1000 from "@/assets/storefront-images/moedor-principal-1000.webp?url&no-inline";
import detail160 from "@/assets/storefront-images/moedor-detalhe-160.webp?url&no-inline";
import detail360 from "@/assets/storefront-images/moedor-detalhe-360.webp?url&no-inline";
import detail480 from "@/assets/storefront-images/moedor-detalhe-480.webp?url&no-inline";
import detail720 from "@/assets/storefront-images/moedor-detalhe-720.webp?url&no-inline";

import { stableMediaUrl } from "./media-url";

const MAIN_URL = "/api/public/media/5c3f93f5-45e5-4936-bac0-19f7daa4a65f.webp";
const DETAIL_URL = "/api/public/media/70bbb737-4d14-4f6a-9466-c76e8a6e66d9.webp";
const detail1000 = "/product-landings/moedor/01-moedor-carne-e-linguica.webp";

// Match the product grid and the gallery padding. The hero preload uses the same sizes.
export const GRINDER_GALLERY_SIZES =
  "(min-width: 1200px) 587px, (min-width: 1024px) calc(54.55vw - 68px), calc(100vw - 40px)";
const GRINDER_THUMB_SIZES = "(min-width: 1024px) 74px, (min-width: 640px) 66px, 56px";

function variants(thumb: string, small: string, medium: string, large: string, full: string) {
  return {
    image: { src: large, srcSet: `${small} 360w, ${medium} 480w, ${large} 720w, ${full} 1000w`, sizes: GRINDER_GALLERY_SIZES },
    thumb: { src: thumb, srcSet: `${thumb} 160w, ${small} 360w`, sizes: GRINDER_THUMB_SIZES },
  };
}

const main = variants(main160, main360, main480, main720, main1000);
const detail = variants(detail160, detail360, detail480, detail720, detail1000);

// Reuse only the smaller gallery copies while the video waits to play.
export const GRINDER_DEMO_PHOTO = {
  src: detail480,
  srcSet: `${detail360} 360w, ${detail480} 480w`,
  sizes: "auto, (min-width: 1024px) 540px, calc(100vw - 64px)",
};

export function vivellarGrinderGalleryImage(url: string) {
  switch (stableMediaUrl(url)) {
    case MAIN_URL: return main;
    case DETAIL_URL: return detail;
    default: return undefined;
  }
}
