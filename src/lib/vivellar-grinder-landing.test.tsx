import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { existsSync, statSync } from "node:fs";
import { VivellarGrinderLanding } from "@/components/sn/VivellarGrinderLanding";
import { ROOT_STOREFRONT_ID } from "./storefront-urls";
import { isVivellarGrinderLanding } from "./vivellar-grinder-landing";

describe("Vivellar's electric grinder description", () => {
  const slug = "maquina-de-moer-carne-eletrica-500w-multifuncional";

  it("matches only this storefront and product", () => {
    expect(isVivellarGrinderLanding(ROOT_STOREFRONT_ID, slug)).toBe(true);
    expect(
      isVivellarGrinderLanding(ROOT_STOREFRONT_ID, "processador-eletrico-multifuncional-600w-inox"),
    ).toBe(false);
    expect(isVivellarGrinderLanding("other-store", slug)).toBe(false);
  });

  it("renders accessible editorial content, with no CTA or unverified video", () => {
    const html = renderToStaticMarkup(<VivellarGrinderLanding />);
    const doc = new DOMParser().parseFromString(html, "text/html");
    expect(doc.querySelector("h2#vivellar-moedor-titulo")?.textContent).toContain("Moa em casa.");
    expect(doc.querySelector("h1, button, a, form, script, iframe, video")).toBeNull();
    expect(doc.body.textContent).not.toMatch(/(?:500|1500)\s*W/i);
    const images = [...doc.images];
    expect(images).toHaveLength(8);
    const paths = images.map((img) => img.getAttribute("src")!);
    expect(new Set(paths).size).toBe(8);
    for (const [i, path] of paths.entries()) {
      expect(path).toMatch(/^\/product-landings\/moedor\/.+\.webp$/);
      expect(existsSync("public" + path)).toBe(true);
      expect(statSync("public" + path).size).toBeLessThan(100_000);
      expect(images[i]?.alt).toBeTruthy();
      expect(images[i]?.getAttribute("loading")).toBe("lazy");
    }
  });
});
