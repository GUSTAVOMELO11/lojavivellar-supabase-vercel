import { GRINDER_DEMO_PHOTO } from "@/lib/vivellar-grinder-gallery";
import { VivellarLazyDemo } from "./VivellarLazyDemo";

export function VivellarGrinderDemo() {
  return (
    <VivellarLazyDemo
      videoUrl="/product-landings/moedor/demo-moagem-e-linguica.mp4"
      videoLabel="Demonstração de moagem de carne e preparo de linguiça em um modelo semelhante"
      photo={GRINDER_DEMO_PHOTO}
      photoSize={480}
      photoAlt="Moedor elétrico prateado e preto, ao lado de uma porção de carne saindo pelo bocal."
    />
  );
}
