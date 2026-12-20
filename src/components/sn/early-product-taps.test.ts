import { afterEach, expect, it } from "vitest";
import { earlyProductTaps, resumeProductTaps, type ProductMain } from "./early-product-taps";

afterEach(() => {
  window.dispatchEvent(new Event("pagehide"));
  document.body.replaceChildren();
});

function fixture() {
  const root = document.createElement("main") as ProductMain;
  root.innerHTML = `
    <script></script>
    <div data-editor-section="variants"><button>42</button></div>
    <div data-editor-section="quantity"><button>+</button></div>
    <button data-product-cart-action="main"><span>Adicionar</span></button>
    <button>Outra ação</button>
  `;
  document.body.appendChild(root);
  const clicks: string[] = [];
  root.addEventListener("click", (e) => clicks.push((e.target as HTMLElement).textContent!));
  new Function("document", earlyProductTaps)({ currentScript: root.querySelector("script") });
  return { root, clicks, buttons: root.querySelectorAll("button") };
}

it("replays early taps in order once, preserving the kit and quantity before adding", async () => {
  const { root, clicks, buttons } = fixture();
  buttons[3]!.click();
  buttons[0]!.click();
  buttons[1]!.click();
  root.querySelector("span")!.click();
  buttons[2]!.click();
  expect(clicks).toEqual(["Outra ação"]);
  resumeProductTaps(root);
  resumeProductTaps(root);
  await Promise.resolve();
  expect(clicks).toEqual(["Outra ação", "42", "+", "Adicionar"]);
  buttons[1]!.click();
  expect(clicks.at(-1)).toBe("+");
});

it("does not add a different selection if the tapped option becomes unavailable", async () => {
  const { root, clicks, buttons } = fixture();
  buttons[0]!.click();
  buttons[2]!.click();
  buttons[0]!.setAttribute("aria-disabled", "true");
  resumeProductTaps(root);
  await Promise.resolve();
  expect(clicks).toEqual([]);
});

it("discards pending actions when leaving the product", async () => {
  const { root, clicks, buttons } = fixture();
  buttons[2]!.click();
  window.dispatchEvent(new Event("pagehide"));
  resumeProductTaps(root);
  await Promise.resolve();
  expect(clicks).toEqual([]);
});
