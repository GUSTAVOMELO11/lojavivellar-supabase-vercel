/** Precomputed responsive copies of immutable, already-public product images. Originals stay untouched. */
import image0 from "@/assets/storefront-images/01b7814a-6162-3442-3c88-bb9e0cef0a20-240.webp?url&no-inline";
import image1 from "@/assets/storefront-images/01b7814a-6162-3442-3c88-bb9e0cef0a20-360.webp?url&no-inline";
import image2 from "@/assets/storefront-images/01b7814a-6162-3442-3c88-bb9e0cef0a20-480.webp?url&no-inline";
import image3 from "@/assets/storefront-images/3ed0a867-25ef-4e36-b15c-2899c1a16ed8-240.webp?url&no-inline";
import image4 from "@/assets/storefront-images/3ed0a867-25ef-4e36-b15c-2899c1a16ed8-360.webp?url&no-inline";
import image5 from "@/assets/storefront-images/3ed0a867-25ef-4e36-b15c-2899c1a16ed8-480.webp?url&no-inline";
import image6 from "@/assets/storefront-images/93da1665-5ad4-9255-7ac5-decf4f3b1f64-240.webp?url&no-inline";
import image7 from "@/assets/storefront-images/93da1665-5ad4-9255-7ac5-decf4f3b1f64-360.webp?url&no-inline";
import image8 from "@/assets/storefront-images/93da1665-5ad4-9255-7ac5-decf4f3b1f64-480.webp?url&no-inline";
import image9 from "@/assets/storefront-images/93da1665-5ad4-9255-7ac5-decf4f3b1f64-720.webp?url&no-inline";
import image10 from "@/assets/storefront-images/b43b43a1-a394-4c04-b81f-25f7a4ce3618-240.webp?url&no-inline";
import image11 from "@/assets/storefront-images/b43b43a1-a394-4c04-b81f-25f7a4ce3618-360.webp?url&no-inline";
import image12 from "@/assets/storefront-images/b43b43a1-a394-4c04-b81f-25f7a4ce3618-480.webp?url&no-inline";
import image13 from "@/assets/storefront-images/bd74db0b-747a-4b1d-a45e-f26abf4a5b76-240.webp?url&no-inline";
import image14 from "@/assets/storefront-images/bd74db0b-747a-4b1d-a45e-f26abf4a5b76-360.webp?url&no-inline";
import image15 from "@/assets/storefront-images/bd74db0b-747a-4b1d-a45e-f26abf4a5b76-480.webp?url&no-inline";
import image16 from "@/assets/storefront-images/c5f1a0bb-6b36-4882-2f94-0a8eae970d47-240.webp?url&no-inline";
import image17 from "@/assets/storefront-images/c5f1a0bb-6b36-4882-2f94-0a8eae970d47-360.webp?url&no-inline";
import image18 from "@/assets/storefront-images/c5f1a0bb-6b36-4882-2f94-0a8eae970d47-480.webp?url&no-inline";
import image19 from "@/assets/storefront-images/c5f1a0bb-6b36-4882-2f94-0a8eae970d47-720.webp?url&no-inline";
import image20 from "@/assets/storefront-images/ec61970e-0177-4a15-a7fd-3450a7369c8c-240.webp?url&no-inline";
import image21 from "@/assets/storefront-images/ec61970e-0177-4a15-a7fd-3450a7369c8c-360.webp?url&no-inline";
import image22 from "@/assets/storefront-images/ec61970e-0177-4a15-a7fd-3450a7369c8c-480.webp?url&no-inline";

import petitGallery0 from "@/assets/storefront-images/ec599bae-cb49-f5d8-881b-7c1828858972-240.webp?url&no-inline";
import petitGallery1 from "@/assets/storefront-images/ec599bae-cb49-f5d8-881b-7c1828858972-360.webp?url&no-inline";
import petitGallery2 from "@/assets/storefront-images/ec599bae-cb49-f5d8-881b-7c1828858972-480.webp?url&no-inline";
import petitGallery3 from "@/assets/storefront-images/ec599bae-cb49-f5d8-881b-7c1828858972-720.webp?url&no-inline";
import petitGallery4 from "@/assets/storefront-images/ec599bae-cb49-f5d8-881b-7c1828858972-1080.webp?url&no-inline";

import petitAngle240 from "@/assets/storefront-images/66498e25-0db3-c37e-4d1f-f819455abce2-240.webp?url&no-inline";

import petitAngle360 from "@/assets/storefront-images/66498e25-0db3-c37e-4d1f-f819455abce2-360.webp?url&no-inline";

import petitAngle480 from "@/assets/storefront-images/66498e25-0db3-c37e-4d1f-f819455abce2-480.webp?url&no-inline";

import petitDetail240 from "@/assets/storefront-images/026ff42a-82d4-1982-9696-0fa71cc6f80d-240.webp?url&no-inline";

import petitDetail360 from "@/assets/storefront-images/026ff42a-82d4-1982-9696-0fa71cc6f80d-360.webp?url&no-inline";

import petitDetail480 from "@/assets/storefront-images/026ff42a-82d4-1982-9696-0fa71cc6f80d-480.webp?url&no-inline";

import { catalogPhotos } from "./catalog-photos";
import main160 from "@/assets/storefront-images/moedor-principal-160.webp?url&no-inline";
import main360 from "@/assets/storefront-images/moedor-principal-360.webp?url&no-inline";
import main480 from "@/assets/storefront-images/moedor-principal-480.webp?url&no-inline";
import main720 from "@/assets/storefront-images/moedor-principal-720.webp?url&no-inline";

type ImageVariants = { width: number; variants: ReadonlyArray<{ width: number; url: string }> };
export const STOREFRONT_IMAGE_VARIANTS: Readonly<Record<string, ImageVariants>> = {
  ...catalogPhotos,
  "/api/public/media/ec660501-dd37-4474-8492-0f7ea9979b47.jpeg": {
    width: 2048,
    variants: [160, 480, 720, 1080, 1440].map((width) => ({
      width,
      url: `/product-landings/manta-sofa/galeria-capa-${width}.webp`,
    })),
  },
  "/api/public/media/c3568571-6996-4127-804d-e75954b850d9.jpeg": {
    width: 1024,
    variants: [160, 480, 720, 1024].map((width) => ({
      width,
      url: `/product-landings/gaveteiro-juta-2/galeria-5-${width}.webp`,
    })),
  },
  "/api/public/media/cc6b044d-9b48-4661-97e7-7cd7c899694c.jpeg": {
    width: 1024,
    variants: [160, 480, 720, 1024].map((width) => ({
      width,
      url: `/product-landings/gaveteiro-juta-2/galeria-6-${width}.webp`,
    })),
  },

  "/api/public/media/78b2da75-ee0b-48c8-ab4e-3a44fa80b202.png": {
    width: 1254,
    variants: [160, 480, 720, 1254].map((width) => ({
      width,
      url: `/product-landings/gaveteiro-juta-2/galeria-1-${width}.webp`,
    })),
  },
  "/api/public/media/813ff922-637c-4104-baa6-f7df6421e728.png": {
    width: 1254,
    variants: [160, 480, 720, 1254].map((width) => ({
      width,
      url: `/product-landings/gaveteiro-juta-2/galeria-2-${width}.webp`,
    })),
  },
  "/api/public/media/ea2c311a-135d-40c9-998f-c2d79120bdce.png": {
    width: 1254,
    variants: [160, 480, 720, 1254].map((width) => ({
      width,
      url: `/product-landings/gaveteiro-juta-2/galeria-3-${width}.webp`,
    })),
  },
  "/api/public/media/fbc74c5c-8bd3-4d0c-996b-603cd19a5efa.png": {
    width: 1254,
    variants: [160, 480, 720, 1254].map((width) => ({
      width,
      url: `/product-landings/gaveteiro-juta-2/galeria-4-${width}.webp`,
    })),
  },

  "/api/public/media/a05c1ce3-5136-46cc-ad94-974011f4fe33.webp": {
    width: 1000,
    variants: [160, 480, 720].map((width) => ({
      width,
      url: `/product-landings/moedor-sokany-1500w/capa-galeria-${width}.webp`,
    })),
  },
  "/api/public/media/868ce97f-cfae-441a-be1c-2a247cdcf6d7.jpeg": {
    width: 1024,
    variants: [160, 480, 720].map((width) => ({
      width,
      url: `/product-landings/moedor-sokany-1500w/01-diferentes-ingredientes-v2-${width}.webp`,
    })),
  },
  "/api/public/media/2eda28e2-4537-488b-9e44-3c444e201f8f.jpeg": {
    width: 1024,
    variants: [160, 480, 720].map((width) => ({
      width,
      url: `/product-landings/moedor-sokany-1500w/02-detalhes-aco-inox-v2-${width}.webp`,
    })),
  },
  "/api/public/media/9520c36c-704c-4c39-b827-15b338b73e41.jpeg": {
    width: 1024,
    variants: [160, 480, 720].map((width) => ({
      width,
      url: `/product-landings/moedor-sokany-1500w/07-acessorio-enchidos-${width}.webp`,
    })),
  },
  "/api/public/media/090b376b-7b2f-4b33-998c-78ab27ed708c.webp": {
    width: 1024,
    variants: [160, 480, 720].map((width) => ({
      width,
      url: `/product-landings/moedor-sokany-1500w/uso-pratico-galeria-${width}.webp`,
    })),
  },
  "/api/public/media/369d1139-0083-40c2-b44d-07c51b3377b0.jpeg": {
    width: 1024,
    variants: [160, 480, 720].map((width) => ({
      width,
      url: `/product-gallery/gaveteiro/slide-5-${width}.webp`,
    })),
  },
  "/api/public/media/dbda05de-4f08-4f71-9476-620501d78708.jpeg": {
    width: 1024,
    variants: [160, 480, 720].map((width) => ({
      width,
      url: `/product-gallery/gaveteiro/slide-6-${width}.webp`,
    })),
  },
  "/api/public/media/8bb09a8c-584e-42dd-b6fa-1c5e8569e00d.png": {
    width: 1254,
    variants: [160, 480, 720, 1080].map((width) => ({
      width,
      url: `/product-gallery/gaveteiro/slide-1-${width}.webp`,
    })),
  },
  "/api/public/media/23b31560-a15b-4a64-ac89-e1062be3d94b.webp": {
    width: 900,
    variants: [160, 360, 480, 720].map((width) => ({
      width,
      url: `/product-landings/processador/v1/principal-${width}.webp`,
    })),
  },
  "/api/public/media/5c3f93f5-45e5-4936-bac0-19f7daa4a65f.webp": {
    width: 1000,
    variants: [
      { width: 160, url: main160 },
      { width: 360, url: main360 },
      { width: 480, url: main480 },
      { width: 720, url: main720 },
    ],
  },
  "/api/public/media/01b7814a-6162-3442-3c88-bb9e0cef0a20.webp": {
    width: 1254,
    variants: [
      { width: 240, url: image0 },
      { width: 360, url: image1 },
      { width: 480, url: image2 },
    ],
  },
  "/api/public/media/3ed0a867-25ef-4e36-b15c-2899c1a16ed8.webp": {
    width: 950,
    variants: [
      { width: 240, url: image3 },
      { width: 360, url: image4 },
      { width: 480, url: image5 },
    ],
  },
  "/api/public/media/93da1665-5ad4-9255-7ac5-decf4f3b1f64.webp": {
    width: 1254,
    variants: [
      { width: 240, url: image6 },
      { width: 360, url: image7 },
      { width: 480, url: image8 },
      { width: 720, url: image9 },
    ],
  },
  "/api/public/media/b43b43a1-a394-4c04-b81f-25f7a4ce3618.webp": {
    width: 1024,
    variants: [
      { width: 240, url: image10 },
      { width: 360, url: image11 },
      { width: 480, url: image12 },
    ],
  },
  "/api/public/media/bd74db0b-747a-4b1d-a45e-f26abf4a5b76.webp": {
    width: 1024,
    variants: [
      { width: 240, url: image13 },
      { width: 360, url: image14 },
      { width: 480, url: image15 },
    ],
  },
  "/api/public/media/c5f1a0bb-6b36-4882-2f94-0a8eae970d47.webp": {
    width: 1254,
    variants: [
      { width: 240, url: image16 },
      { width: 360, url: image17 },
      { width: 480, url: image18 },
      { width: 720, url: image19 },
    ],
  },
  "/api/public/media/ec61970e-0177-4a15-a7fd-3450a7369c8c.webp": {
    width: 1024,
    variants: [
      { width: 240, url: image20 },
      { width: 360, url: image21 },
      { width: 480, url: image22 },
    ],
  },
  "/api/public/media/ec599bae-cb49-f5d8-881b-7c1828858972.webp": {
    width: 1254,
    variants: [
      { width: 240, url: petitGallery0 },
      { width: 360, url: petitGallery1 },
      { width: 480, url: petitGallery2 },
      { width: 720, url: petitGallery3 },
      { width: 1080, url: petitGallery4 },
    ],
  },
  "/api/public/media/66498e25-0db3-c37e-4d1f-f819455abce2.webp": {
    width: 1254,
    variants: [
      { width: 240, url: petitAngle240 },
      { width: 360, url: petitAngle360 },
      { width: 480, url: petitAngle480 },
    ],
  },
  "/api/public/media/026ff42a-82d4-1982-9696-0fa71cc6f80d.webp": {
    width: 1254,
    variants: [
      { width: 240, url: petitDetail240 },
      { width: 360, url: petitDetail360 },
      { width: 480, url: petitDetail480 },
    ],
  },
};
