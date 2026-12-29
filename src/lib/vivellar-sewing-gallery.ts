import { stableMediaUrl } from "./media-url";

const BASE = "/product-gallery/costura/cacau";
const sizes =
  "(min-width: 1280px) 630px, (min-width: 1024px) calc(54.55vw - 75px), calc(100vw - 42px)";

function photo(name: string, maxWidth: 600 | 960 | 1080) {
  const file = (width: number) => `${BASE}/${name}-${width}.webp`;
  const widths = maxWidth === 600 ? [360, 480, 600] : [360, 480, 720, maxWidth];
  return {
    image: {
      src: file(Math.min(720, maxWidth)),
      srcSet: widths.map((w) => `${file(w)} ${w}w`).join(", "),
      sizes,
    },
    thumb: { src: file(160), srcSet: `${file(160)} 160w`, sizes: "160px" },
  };
}

// Both editions of each kit use the same artwork. Keep the real media URLs
// for variant selection and leave unrecognized uploads on the catalog path.
const large = photo("kit-128", 960);
const small = photo("kit-42", 960);
const photos = new Map([
  ["/api/public/media/b6950c7d-45ea-4c5d-a702-80faec8d6fa6.webp", large],
  ["/api/public/media/201a3ed7-fcdf-400d-ac6f-0609d1b5f989.webp", small],
  ["/api/public/media/68457c80-3350-46b0-9974-c7419d287a8e.webp", large],
  ["/api/public/media/ca497d27-dc1a-4714-9410-222b9d4fff09.webp", small],
  ["/api/public/media/4232c28d-c9a4-430c-a679-61c1c0a066dc.webp", photo("slide-1", 1080)],
  ["/api/public/media/3ed0a867-25ef-4e36-b15c-2899c1a16ed8.webp", photo("slide-2", 600)],
  ["/api/public/media/3cf051dc-07ae-482d-911d-33892432fe63.webp", photo("slide-3", 600)],
  ["/api/public/media/ae08820a-1b56-4147-87df-34c691975f1c.webp", photo("slide-4", 600)],
  ["/api/public/media/74455a17-0dee-4d42-b0f1-be05df17254c.webp", photo("slide-5", 1080)],
  ["/api/public/media/b082ac85-ac6e-49e3-be1f-58990acc3e7d.webp", photo("slide-6", 600)],
]);

export function vivellarSewingGalleryImage(url: string) {
  return photos.get(stableMediaUrl(url));
}
