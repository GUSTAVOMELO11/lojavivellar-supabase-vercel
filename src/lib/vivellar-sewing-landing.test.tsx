import { renderToStaticMarkup } from "react-dom/server";
import { statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { isVivellarSewingLanding } from "@/lib/vivellar-editorial-matches";
import { VivellarSewingLanding } from "@/components/sn/VivellarSewingLanding";
import { ROOT_STOREFRONT_ID } from "./storefront-urls";

describe("Vivellar sewing landing", () => {
  const id = "6bd51b60-cc82-4b61-a91a-81afc97ab835";
  const slug = "mini-maquina-de-costura";

  it("limits the landing to the public page of this exact product and store", () => {
    expect(isVivellarSewingLanding(ROOT_STOREFRONT_ID, id, slug, false)).toBe(true);
    expect(isVivellarSewingLanding(ROOT_STOREFRONT_ID, id, slug, true)).toBe(false);
    expect(isVivellarSewingLanding(ROOT_STOREFRONT_ID, id, "other-product", false)).toBe(false);
    expect(isVivellarSewingLanding(ROOT_STOREFRONT_ID, "other-id", slug, false)).toBe(false);
    expect(isVivellarSewingLanding("other-store", id, slug, false)).toBe(false);
  });

  it("keeps the atelier headline, five sections and five lightweight arts and a video that does not preload, with no checkout controls", () => {
    const doc = new DOMParser().parseFromString(
      renderToStaticMarkup(<VivellarSewingLanding />),
      "text/html",
    );
    expect(doc.querySelector("#vivellar-costura-inicio")?.textContent).toBe(
      "Faça pequenos reparos sem sair de casa.",
    );
    expect(doc.querySelectorAll(".kits b")).toHaveLength(2);
    expect(doc.querySelectorAll(".bullets dt")).toHaveLength(3);
    expect(doc.querySelector(".tags")?.textContent).toContain("2 velocidades");
    expect(doc.querySelectorAll(".vivellar-sewing-landing > section")).toHaveLength(5);
    expect(doc.querySelector("h1, a, button, form, script, iframe")).toBeNull();
    expect(doc.body.textContent).toContain("O que vem na caixa");
    expect(doc.images).toHaveLength(5);
    expect(doc.querySelector(".atelier img")?.getAttribute("width")).toBe("1080");
    const video = doc.querySelector(".chapter video");
    const videoSrc = "/product-landings/costura/demonstracao-costura.mp4";
    expect(video?.getAttribute("src")).toBe(videoSrc);
    expect(video?.getAttribute("preload")).toBe("none");
    expect(video?.getAttribute("width")).toBe("480");
    expect(video?.getAttribute("height")).toBe("480");
    expect(video?.hasAttribute("poster")).toBe(false);
    expect(video?.hasAttribute("controls")).toBe(true);
    expect(video?.hasAttribute("playsinline")).toBe(true);
    expect(statSync("public" + videoSrc).size).toBeLessThan(400_000);
    for (const image of doc.images) {
      const src = image.getAttribute("src")!;
      expect(src).toMatch(/^\/product-landings\/costura\/cacau-[a-z]+-(480|720)\.webp$/);
      expect(image.getAttribute("sizes")).toMatch(/^auto,/);
      const candidates = image.getAttribute("srcset")!.split(", ");
      expect(candidates).toHaveLength(3);
      let prior = 0;
      for (const candidate of candidates) {
        const [file, descriptor] = candidate.split(" ") as [string, string];
        const width = Number(descriptor.replace(/w$/, ""));
        expect(width).toBeGreaterThan(prior);
        expect(statSync("public" + file.split("?")[0]).size).toBeLessThan(
          width === 480 ? 48_000 : width === 720 ? 78_000 : 100_000,
        );
        prior = width;
      }
      expect(String(prior)).toBe(image.getAttribute("width"));
      expect(image.getAttribute("loading")).toBe("lazy");
      expect(image.alt).toBeTruthy();
    }
  });

  it("describes the repairs and presents one machine per alternative kit", () => {
    const doc = new DOMParser().parseFromString(
      renderToStaticMarkup(<VivellarSewingLanding />),
      "text/html",
    );
    const paragraphs = (selector: string) =>
      Array.from(doc.querySelectorAll(selector), (el) => el.textContent?.trim());
    expect(paragraphs(".atelier p")).toEqual([
      "A barra da calça ficou comprida? A manga da blusa precisa de ajuste? A costura da sua camisa abriu?",
      "Com a mini máquina de costura Vivellar, você mesma resolve tudo isso no conforto da sua casa.",
    ]);
    expect(paragraphs(".box-options > *")).toEqual([
      "Kit com 128 peças + 1 máquina de costura",
      "ou",
      "Kit com 42 peças + 1 máquina de costura",
    ]);
    expect(paragraphs(".box li span")).toEqual([
      "Pedal de acionamento",
      "Fonte de alimentação",
      "Manual do usuário",
    ]);
  });
});
