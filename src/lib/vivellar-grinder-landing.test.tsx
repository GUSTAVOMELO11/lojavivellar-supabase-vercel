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

  it("renders accessible editorial content, with no CTA or video download on first render", () => {
    const html = renderToStaticMarkup(<VivellarGrinderLanding />);
    const doc = new DOMParser().parseFromString(html, "text/html");
    expect(doc.querySelector("h2#vivellar-moedor-titulo")?.textContent?.trim()).toBe("Do molho à linguiça toscana");
    expect(doc.querySelector("#vivellar-moedor-titulo br")).toBeNull();
    expect(doc.querySelector(".hero .lead")?.textContent?.replace(/\s+/g, " ").trim()).toBe(
      "Prepare carne moída para o molho do almoço e linguiça caseira para o churrasco. Use os discos para escolher a textura da moagem e o funil para rechear a tripa com a sua mistura.",
    );
    expect([...doc.querySelectorAll("h2:not(.headline)")].every((heading) => (heading.textContent?.trim().length ?? 0) <= 24)).toBe(true);
    expect(doc.querySelector("h1, button, a, form, script, iframe")).toBeNull();
    expect(doc.body.textContent).not.toMatch(/(?:500|1500)\s*W/i);
    expect(doc.querySelectorAll("video")).toHaveLength(1);
    const video = doc.querySelector("video")!;
    expect(video.getAttribute("preload")).toBe("none");
    expect(video.getAttribute("src")).toBeNull();
    expect(video.querySelector("source")).toBeNull();
    expect(video.getAttribute("width")).toBe("480");
    expect(video.getAttribute("height")).toBe("480");
    for (const attr of ["loop", "muted", "playsinline", "controls"]) {
      expect(video.hasAttribute(attr)).toBe(true);
    }
    expect(doc.body.textContent).toContain("Demonstração com um modelo semelhante.");
    expect(statSync("public/product-landings/moedor/demo-moagem-e-linguica.mp4").size).toBeLessThanOrEqual(208_092);
    expect(existsSync("public/product-landings/moedor/demo-moagem-sem-texto.mp4")).toBe(false);
    expect(existsSync("public/product-landings/moedor/demo-moagem-quadrado.mp4")).toBe(false);
    expect(existsSync("public/product-landings/moedor/demo-quadrado.mp4")).toBe(false);
    const images = [...doc.images];
    expect(images).toHaveLength(8);
    const paths = images.map((img) => img.getAttribute("src")!);
    expect(new Set(paths).size).toBe(8);
    expect(paths.filter(path => path.endsWith("-640.webp"))).toHaveLength(7);
    for (const img of images.slice(1)) {
      expect(img.getAttribute("srcset")).toContain("1000w");
      expect(img.getAttribute("sizes")).toMatch(/^auto,/);
    }
    expect(paths[0]).toContain("moedor-detalhe-480.webp");
    expect(images[0]?.getAttribute("loading")).toBe("lazy");
    expect(images[0]?.alt).toBeTruthy();
    for (const [i, path] of paths.entries()) {
      if (i === 0) continue;
      expect(path).toMatch(/^\/product-landings\/moedor\/.+\.webp$/);
      expect(existsSync("public" + path)).toBe(true);
      expect(statSync("public" + path).size).toBeLessThan(100_000);
      expect(images[i]?.alt).toBeTruthy();
      expect(images[i]?.getAttribute("loading")).toBe("lazy");
    }
  });
});
