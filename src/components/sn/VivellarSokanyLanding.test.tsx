import { render } from "@testing-library/react";
import { expect, it } from "vitest";
import { VivellarSokanyLanding } from "./VivellarSokanyLanding";

it("renders the descriptive headline, existing optimized media, and accessible self-contained icons", () => {
  const { container, getByRole } = render(<VivellarSokanyLanding />);
  const headline = getByRole("heading", {
    name: "Prepare carnes frescas, peixes e receitas caseiras com mais praticidade e controle dos ingredientes na sua cozinha.",
    level: 2,
  });
  expect(headline.id).toBe("sokany-headline");
  expect(headline.querySelector("span")).toBeNull();
  expect(container.querySelector(".sokany-kicker")).toBeNull();
  expect(container.querySelector("article")).toHaveAttribute("aria-labelledby", headline.id);
  expect(container.querySelectorAll("article img")).toHaveLength(7);
  for (const image of container.querySelectorAll("article img")) {
    expect(image).toHaveAttribute("loading", "lazy");
    expect(image).toHaveAttribute("decoding", "async");
    expect(image.getAttribute("src")).toContain("/product-landings/moedor-sokany-1500w/");
  }
  const icons = [...container.querySelectorAll("svg.sokany-ic")];
  expect(icons.length).toBeGreaterThan(25);
  for (const icon of icons) {
    expect(icon).toHaveAttribute("aria-hidden", "true");
    expect(icon).toHaveAttribute("focusable", "false");
    const id = icon.querySelector("use")?.getAttribute("href")?.slice(1);
    expect(id && container.querySelector(`symbol[id="${id}"]`)).toBeTruthy();
  }
  expect(container.querySelector("button, input, form")).toBeNull();
});

it("uses a different illustration for each customer question", () => {
  const { container } = render(<VivellarSokanyLanding />);
  const icons = [...container.querySelectorAll(".sokany-faq use")];
  expect(icons.map((icon) => icon.getAttribute("href"))).toEqual([
    "#sokany-i-drop",
    "#sokany-i-rotate",
    "#sokany-i-plug",
  ]);
});
