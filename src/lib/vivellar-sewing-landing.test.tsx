import { renderToStaticMarkup } from "react-dom/server";
import { statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { isVivellarSewingLanding, VivellarSewingLanding } from "@/components/sn/VivellarSewingLanding";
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

  it("keeps the approved headline, five sections and all six lightweight arts, with no checkout controls", () => {
    const doc = new DOMParser().parseFromString(renderToStaticMarkup(<VivellarSewingLanding />), "text/html");
    expect(doc.querySelector("#vivellar-costura-inicio")?.textContent).toBe("Pequenos consertos, grandes facilidades!");
    expect(doc.querySelectorAll(".vivellar-sewing-landing > section")).toHaveLength(5);
    expect(doc.querySelector("h1, a, button, form, script, iframe")).toBeNull();
    expect(doc.body.textContent).toContain("O que vem na caixa");
    expect(doc.images).toHaveLength(6);
    for (const image of doc.images) {
      const src = image.getAttribute("src")!;
      expect(src).toMatch(/^\/product-landings\/costura\/[a-z]+\.webp$/);
      expect(statSync("public" + src).size).toBeLessThan(100_000);
      expect(image.getAttribute("loading")).toBe("lazy");
      expect(image.alt).toBeTruthy();
    }
    expect(doc.images[0]?.getAttribute("srcset")).toContain("maquina-520.webp 520w");
  });
});
