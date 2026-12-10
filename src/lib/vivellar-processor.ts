import { stableMediaUrl } from "./media-url";
import { ROOT_STOREFRONT_ID } from "./storefront-urls";

const SLUG = "processador-eletrico-multifuncional-300w-inox";
const DIRECTORY = "/product-landings/processador/v1";
const GALLERY_SIZES = "(min-width: 1200px) 587px, (min-width: 1024px) calc(54.55vw - 68px), calc(100vw - 40px)";
const THUMB_SIZES = "(min-width: 1024px) 74px, (min-width: 640px) 66px, 56px";

export function isVivellarProcessor(storeId: string, slug: string) {
  return storeId === ROOT_STOREFRONT_ID && slug === SLUG;
}

function variants(name: string, fullWidth = 800) {
  const thumb = `${DIRECTORY}/${name}-160.webp`;
  const medium = `${DIRECTORY}/${name}-480.webp`;
  const full = `${DIRECTORY}/${name}-${fullWidth}.webp`;
  return {
    image: { src: medium, srcSet: `${medium} 480w, ${full} ${fullWidth}w`, sizes: GALLERY_SIZES },
    thumb: { src: thumb, srcSet: `${thumb} 160w, ${medium} 480w`, sizes: THUMB_SIZES },
  };
}

const main = variants("principal", 900);
const prep = variants("preparos");
const entries: Array<[string, ReturnType<typeof variants>]> = [
  ["23b31560-a15b-4a64-ac89-e1062be3d94b", main],
  ["de96eccf-0bec-49fd-baa7-009d87adac7d", variants("possibilidades")],
  ["788c64bb-0348-4df4-bd7d-52fbab12de55", variants("dois-litros")],
  ["2a7afdc3-3294-4933-996a-b701f534c2ff", variants("tres-litros")],
  ["9563ad70-ed9e-4257-9e7b-44b7ec8b2f14", variants("ingredientes")],
  ["dabae5f1-a380-43ab-ad2d-bd4f476bc336", prep],
];
const gallery = new Map<string, ReturnType<typeof variants>>(entries.map(([id, image]) => [`/api/public/media/${id}.webp`, image] as const));

export function vivellarProcessorGalleryImage(url: string) {
  return gallery.get(stableMediaUrl(url));
}

const sectionSizes = "auto, (min-width: 1024px) 530px, calc(100vw - 64px)";
function art(name: string, original: string, width: number) {
  const src = `${DIRECTORY}/${name}-480.webp`;
  return { src, srcSet: `${src} 480w, /assets/product-pages/processador/${original}.webp ${width}w`, sizes: sectionSizes };
}
export const PROCESSOR_ART = {
  hero: { ...main.image, sizes: sectionSizes },
  prep: { ...prep.image, sizes: sectionSizes },
  assembly: art("uso", "b7ebc7281dd7a7a22f79", 1000),
  fit: art("encaixe", "8795fa1cfd91b70cff3e", 1000),
  cleaning: art("limpeza", "e148452bc23bdc170428", 820),
};
