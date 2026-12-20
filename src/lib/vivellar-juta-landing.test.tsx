import { statSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { isVivellarJutaLanding, VivellarJutaLanding } from "@/components/sn/VivellarJutaLanding";
import { ROOT_STOREFRONT_ID } from "./storefront-urls";

describe("Vivellar Juta landing", () => {
  const id = "1d6eba60-6374-4d8e-b150-5f45800c0286";
  const slug = "gaveteiro-organizador-multiuso-3-gavetas";

  it("only replaces the public description for the approved product", () => {
    expect(isVivellarJutaLanding(ROOT_STOREFRONT_ID, id, slug, false)).toBe(true);
    expect(isVivellarJutaLanding(ROOT_STOREFRONT_ID, id, slug, true)).toBe(false);
    expect(isVivellarJutaLanding(ROOT_STOREFRONT_ID, id, "other", false)).toBe(false);
    expect(isVivellarJutaLanding(ROOT_STOREFRONT_ID, "other", slug, false)).toBe(false);
    expect(isVivellarJutaLanding("other", id, slug, false)).toBe(false);
  });

  it("shows the offer first and the six local images in order without purchase controls", () => {
    const doc = new DOMParser().parseFromString(
      renderToStaticMarkup(<VivellarJutaLanding />),
      "text/html",
    );
    expect(doc.querySelector("article")?.firstElementChild?.textContent).toBe("Compre 1 e leve 2");
    expect(doc.querySelector("img")?.alt).toContain("Compre 1 e leve 2");
    expect(doc.querySelectorAll("button,a,input,form,[role=button]")).toHaveLength(0);
    const images = Array.from(doc.querySelectorAll("img"));
    expect(images.map((img) => img.getAttribute("src"))).toEqual(
      ["oferta", "organizacao", "gavetas", "ambientes", "montagem", "medidas"].map(
        (name) => `/product-landings/gaveteiro/${name}-720.webp`,
      ),
    );
    for (const image of images) {
      expect(image.getAttribute("loading")).toBe("lazy");
      expect(image.alt).toBeTruthy();
      expect(image.sizes).toMatch(/^auto,/);
      expect(image.getAttribute("width")).toBe("1080");
      expect(image.getAttribute("height")).toBe("1080");
      const candidates = image.srcset.split(", ");
      expect(candidates.map((entry) => entry.split(" ")[1])).toEqual(["480w", "720w", "1080w"]);
      for (const candidate of candidates) {
        const file = candidate.split(" ")[0]!.split("?")[0]!;
        expect(statSync("public" + file).size).toBeLessThan(150_000);
      }
    }
  });
});
