import { vivellarMantaGalleryImage } from "./vivellar-manta-gallery";
import { isVivellarMantaLanding, isVivellarJuta2Landing, isVivellarJutaLanding, isVivellarSewingLanding, isVivellarSokanyLanding } from '@/lib/vivellar-editorial-matches';
import { isVivellarProcessor, vivellarProcessorGalleryImage } from '@/lib/vivellar-processor';
import { vivellarGrinderGalleryImage } from '@/lib/vivellar-grinder-gallery';
import { hasVivellarPetitImageAssets, vivellarPetitGalleryImage } from '@/lib/vivellar-petit-images';
import { vivellarJuta2GalleryImage } from "@/lib/vivellar-juta2-gallery";
import { vivellarJutaGalleryImage } from '@/lib/vivellar-juta-gallery';
import { vivellarSokanyGalleryImage } from "@/lib/vivellar-sokany-gallery";
import { vivellarSewingGalleryImage } from '@/lib/vivellar-sewing-gallery';
import { isVivellarGrinderLanding } from '@/lib/vivellar-grinder-landing';

/** Use the actual first gallery artwork in social cards and product markup. */
export function galleryForProduct(storeId: string, product: { id: string; slug: string }, editorPreview = false) {
  const isProcessor = isVivellarProcessor(storeId, product.slug);
  const isGrinder = isVivellarGrinderLanding(storeId, product.slug);
  const isJuta2 = isVivellarJuta2Landing(storeId, product.id, product.slug, editorPreview);
  const isJuta = isVivellarJutaLanding(storeId, product.id, product.slug, editorPreview);
  const isSewing = isVivellarSewingLanding(storeId, product.id, product.slug, editorPreview);
  const isSokany = isVivellarSokanyLanding(storeId, product.id, product.slug, editorPreview);
  const isManta = isVivellarMantaLanding(storeId, product.id, product.slug, editorPreview);
  const petitImages = hasVivellarPetitImageAssets(storeId, product, editorPreview);
  const resolveImage = isProcessor
    ? vivellarProcessorGalleryImage
    : isGrinder
      ? vivellarGrinderGalleryImage
      : isSewing
        ? vivellarSewingGalleryImage
        : isJuta
          ? vivellarJutaGalleryImage
          : isJuta2
            ? vivellarJuta2GalleryImage
            : isSokany
              ? vivellarSokanyGalleryImage
              : isManta
                ? vivellarMantaGalleryImage
                : petitImages
                  ? vivellarPetitGalleryImage
                  : undefined;
  return { isProcessor, isGrinder, isJuta, isSewing, petitImages, resolveImage };
}
