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

  it("renders accessible editorial content, with no CTA, video cover, or video preload", () => {
    const html = renderToStaticMarkup(<VivellarGrinderLanding />);
    const doc = new DOMParser().parseFromString(html, "text/html");
    const title = doc.querySelector("h2#vivellar-moedor-titulo");
    expect(title?.textContent?.trim()).toBe("Da carne fresquinha à linguiça caseira!");
    expect(doc.querySelector(".hero .feature > :first-child")).toBe(title);
    expect(title?.children).toHaveLength(0);
    expect(doc.querySelector(".hero .lead")?.textContent?.replace(/\s+/g, " ").trim()).toBe(
      "Prepare carne moída do seu jeito e faça suas próprias linguiças em casa. Mais praticidade para suas receitas, churrascos e momentos especiais com a família.",
    );
    expect(doc.body.textContent).not.toMatch(/Da carne moída fresquinha|Escolha o corte e use os discos/);
    expect([...doc.querySelectorAll("h2:not(.hero-title)")].every((heading) => (heading.textContent?.trim().length ?? 0) <= 24)).toBe(true);
    expect(doc.querySelector("h1, button, a, form, script, iframe")).toBeNull();
    expect(doc.body.textContent).not.toMatch(/(?:500|1500)\s*W/i);
    expect(doc.querySelectorAll("video")).toHaveLength(1);
    const video = doc.querySelector("video")!;
    expect(video.getAttribute("preload")).toBe("none");
    expect(video.getAttribute("src")).toBe("/product-landings/moedor/demo-moagem-e-linguica.mp4");
    expect(video.getAttribute("poster")).toBeNull();
    expect(doc.querySelector(".hero-art img, .hero-art picture")).toBeNull();
    expect(video.querySelector("source")).toBeNull();
    expect(video.getAttribute("width")).toBe("480");
    expect(video.getAttribute("height")).toBe("480");
    for (const attr of ["loop", "muted", "playsinline", "controls"]) {
      expect(video.hasAttribute(attr)).toBe(true);
    }
    expect(doc.body.textContent).not.toContain("Demonstração com um modelo semelhante.");
    expect(statSync("public/product-landings/moedor/demo-moagem-e-linguica.mp4").size).toBeLessThanOrEqual(208_092);
    expect(existsSync("public/product-landings/moedor/demo-moagem-sem-texto.mp4")).toBe(false);
    expect(existsSync("public/product-landings/moedor/demo-moagem-quadrado.mp4")).toBe(false);
    expect(existsSync("public/product-landings/moedor/demo-quadrado.mp4")).toBe(false);
    const images = [...doc.images];
    expect(images).toHaveLength(7);
    expect(images.every((img) => img.getAttribute("src")?.endsWith("-640.webp?v=4"))).toBe(true);
    const paths = images.map((img) => img.getAttribute("src")!.split("?")[0]!);
    expect(paths.map(path => path.split("/").pop())).toEqual([
      "02-disco-grosso-640.webp",
      "03-disco-fino-640.webp",
      "01-moedor-carne-e-linguica-640.webp",
      "04-pecas-removiveis-640.webp",
      "06-lamina-de-inox-640.webp",
      "07-encaixe-da-lamina-640.webp",
      "00-capa-moedor-640.webp",
    ]);
    expect(paths.filter(path => path.endsWith("-640.webp"))).toHaveLength(7);
    expect(paths.reduce((bytes, path) => bytes + statSync("public" + path).size, 0)).toBeLessThan(240_000);
    for (const img of images) {
      const full = img.getAttribute("src")!.replace("-640.webp", ".webp");
      expect(img.getAttribute("srcset")).toContain(full + " 1254w");
      for (const [width, budget] of [[480, 30_000], [1080, 85_000], [1254, 105_000]]) {
        const candidate = width === 1254 ? full : full!.replace(".webp", `-${width}.webp`);
        expect(img.getAttribute("srcset")).toContain(`${candidate} ${width}w`);
        expect(statSync("public" + candidate!.split("?")[0]).size).toBeLessThan(budget!);
      }
      expect(existsSync("public" + full.split("?")[0])).toBe(true);
      expect(img.getAttribute("sizes")).toMatch(/^auto,/);
    }
    for (const [i, path] of paths.entries()) {
      expect(path).toMatch(/^\/product-landings\/moedor\/.+\.webp$/);
      expect(existsSync("public" + path)).toBe(true);
      expect(statSync("public" + path).size).toBeLessThan(100_000);
      expect(images[i]?.alt).toBeTruthy();
      expect(images[i]?.getAttribute("loading")).toBe("lazy");
    }
  });
});
