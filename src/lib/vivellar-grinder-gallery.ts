import main160 from "@/assets/storefront-images/moedor-principal-160.webp?url&no-inline";
import main360 from "@/assets/storefront-images/moedor-principal-360.webp?url&no-inline";
import main480 from "@/assets/storefront-images/moedor-principal-480.webp?url&no-inline";
import main720 from "@/assets/storefront-images/moedor-principal-720.webp?url&no-inline";
import detail160 from "@/assets/storefront-images/moedor-detalhe-160.webp?url&no-inline";
import detail360 from "@/assets/storefront-images/moedor-detalhe-360.webp?url&no-inline";
import detail480 from "@/assets/storefront-images/moedor-detalhe-480.webp?url&no-inline";
import detail720 from "@/assets/storefront-images/moedor-detalhe-720.webp?url&no-inline";
import slide3Thumb from "@/assets/storefront-images/moedor-galeria-02-disco-grosso-160.webp?url&no-inline";
import slide4Thumb from "@/assets/storefront-images/moedor-galeria-03-disco-fino-160.webp?url&no-inline";
import slide5Thumb from "@/assets/storefront-images/moedor-galeria-04-pecas-removiveis-160.webp?url&no-inline";
import slide6Thumb from "@/assets/storefront-images/moedor-galeria-06-lamina-de-inox-160.webp?url&no-inline";
import slide7Thumb from "@/assets/storefront-images/moedor-galeria-07-encaixe-da-lamina-160.webp?url&no-inline";

import { stableMediaUrl } from "./media-url";

const CHRISTMAS_URL = "/api/public/media/1c2bfa72-7540-4944-ad78-61adbfae3def.png";
const MAIN_URL = "/api/public/media/5c3f93f5-45e5-4936-bac0-19f7daa4a65f.webp";
const DETAIL_URL = "/api/public/media/70bbb737-4d14-4f6a-9466-c76e8a6e66d9.webp";
const COVER = "00-capa-moedor";
const DETAIL = "01-moedor-carne-e-linguica";
const asset = (slug: string, width: number) =>
  `/product-landings/moedor/${slug}${width === 1254 ? "" : `-${width}`}.webp?v=4`;
const sourceList = (slug: string, widths: readonly number[]) =>
  widths.map((width) => `${asset(slug, width)} ${width}w`).join(", ");
const EDITORIAL_SIZES = "auto, (min-width: 1024px) 550px, calc(100vw - 64px)";
const EDITORIAL_WIDTHS = [480, 640, 1080, 1254] as const;

export function vivellarGrinderEditorialImage(slug: string) {
  return { src: asset(slug, 640), srcSet: sourceList(slug, EDITORIAL_WIDTHS), sizes: EDITORIAL_SIZES };
}

// Match the product grid and the gallery padding. The hero preload uses the same sizes.
export const GRINDER_GALLERY_SIZES =
  "(min-width: 1200px) 587px, (min-width: 1024px) calc(54.55vw - 68px), calc(100vw - 40px)";
const GRINDER_THUMB_SIZES = "(min-width: 1024px) 74px, (min-width: 640px) 66px, 56px";

function variants(thumb: string, small: string, medium: string, large: string, slug: string) {
  return {
    image: { src: large, srcSet: `${small} 360w, ${medium} 480w, ${large} 720w, ${sourceList(slug, [1080, 1254])}`, sizes: GRINDER_GALLERY_SIZES },
    thumb: { src: thumb, srcSet: `${thumb} 160w, ${small} 360w`, sizes: GRINDER_THUMB_SIZES },
  };
}

const christmasCover = (width: number) => `/product-gallery/moedor/brinde-de-natal-${width}.webp`;
const christmas = {
  image: {
    src: christmasCover(720),
    srcSet: [360, 480, 720, 1080].map((w) => `${christmasCover(w)} ${w}w`).join(", "),
    sizes: GRINDER_GALLERY_SIZES,
  },
  thumb: { src: christmasCover(160), srcSet: `${christmasCover(160)} 160w`, sizes: GRINDER_THUMB_SIZES },
};

const main = variants(main160, main360, main480, main720, COVER);
const detail = variants(detail160, detail360, detail480, detail720, DETAIL);

// Share the edited images between the gallery and their sections in the description.
function editorialSlide(thumb: string, slug: string) {
  return {
    image: { ...vivellarGrinderEditorialImage(slug), sizes: GRINDER_GALLERY_SIZES },
    thumb: { src: thumb, srcSet: `${thumb} 160w`, sizes: GRINDER_THUMB_SIZES },
  };
}

const uploadedSlides = new Map([
  ["/api/public/media/d19e98e9-b15c-41b1-9b9b-d6eea4092d85.webp", detail],
  ["/api/public/media/9d5fccfe-b5b9-45bf-8d8c-e435f8dfd6fc.webp", editorialSlide(slide3Thumb, "02-disco-grosso")],
  ["/api/public/media/dc26e86c-fc95-481a-867c-6f1ade234819.webp", editorialSlide(slide4Thumb, "03-disco-fino")],
  ["/api/public/media/0efaafa2-2e29-4cfc-a128-b5f305dfae0f.webp", editorialSlide(slide5Thumb, "04-pecas-removiveis")],
  ["/api/public/media/807484e2-4620-4c54-a718-1b50feb11497.webp", editorialSlide(slide6Thumb, "06-lamina-de-inox")],
  ["/api/public/media/af0e88ed-7551-47a2-b164-89e9ecbf43aa.webp", editorialSlide(slide7Thumb, "07-encaixe-da-lamina")],
]);

export function vivellarGrinderGalleryImage(url: string) {
  const path = stableMediaUrl(url);
  switch (path) {
    case CHRISTMAS_URL: return christmas;
    case MAIN_URL: return main;
    case DETAIL_URL: return detail;
    default: return uploadedSlides.get(path);
  }
}
