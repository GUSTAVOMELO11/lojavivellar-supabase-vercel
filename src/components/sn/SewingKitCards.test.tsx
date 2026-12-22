import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { ROOT_STOREFRONT_ID } from "@/lib/storefront-urls";
import type { Product, StoreSettings } from "@/lib/product-types";
import { VisionPurchaseBlock } from "./VisionPurchaseBlock";
import { sewingKitGroup } from "./SewingKitCards";

const product = {
  id: "6bd51b60-cc82-4b61-a91a-81afc97ab835",
  slug: "mini-maquina-de-costura",
  price: 107, previous_price: 167, stock: 20, sections: {},
  variants: [
    { name: "voltagem", label: "Voltagem", options: [{ label: "127/220", value: "opcao" }] },
    { name: "kit", label: "Kit", options: [
      { label: "42 peças + 1 máquina de costura", value: "opcao" },
      { label: "128 peças + 1 máquina de costura", value: "opcao-2" },
    ] },
  ],
  variant_combos: [
    { key: "opcao|opcao", price: 107, previous_price: 167, active: true },
    { key: "opcao|opcao-2", price: 127, previous_price: 209, active: true },
  ],
} as unknown as Product;

const store = {
  id: ROOT_STOREFRONT_ID,
  checkout: { payment_methods: {
    pix: { enabled: true, discount_enabled: true, discount_value: 5 },
    card: { enabled: true, max_installments: 12, free_installments: 12 },
  } },
} as unknown as StoreSettings;

function show(item = product, settings = store) {
  const cart = vi.fn(), change = vi.fn();
  const { container } = render(
    <VisionPurchaseBlock product={item} store={settings} qty={1} setQty={vi.fn()} ctaRef={null}
      config={{ model: "vision", variants: {}, vision: { cart_show: true, installments_show: true, compare_show: true } }}
      onCart={cart} onBuy={vi.fn()} onSelectionChange={change} />
  );
  const cards = within(screen.getByRole("group", { name: "Kit" })).getAllByRole("button");
  expect(cards).toHaveLength(2);
  return { cart, change, container, large: cards[0]!, small: cards[1]! };
}

it("usa os pesos da vitrine no preço e no botão de compra da Vivellar", () => {
  const { container } = show(product, { ...store, home: { ...store.home, typography: {
    source: "custom", price: { font: "poppins", weight: 700 }, button: { font: "poppins", weight: 700 },
  } } });
  expect(container.querySelector("[data-vivellar-price] [data-price]")).toHaveStyle({ fontWeight: "700" });
  expect(screen.getByRole("button", { name: "Adicionar ao carrinho" })).toHaveStyle({ fontWeight: "700" });
});

it("prioriza 128 peças sem mudar o catálogo e envia o kit escolhido junto à voltagem", () => {
  const { cart, change, container, large, small } = show();
  expect(large).toHaveTextContent("Mais vendido");
  expect(large).toHaveTextContent("128 peças");
  for (const card of [large, small]) {
    expect(card).not.toHaveTextContent(/\d+\s*x\s+de|juros/i);
    expect(card.textContent?.match(/R\$/g)).toHaveLength(2);
  }
  expect(large).toHaveTextContent("R$ 127,00");
  expect(large.querySelector("s")).toHaveTextContent("R$ 209,00");
  expect(large).toHaveAttribute("aria-pressed", "true");
  expect(small).toHaveTextContent("42 peças");
  expect(small).toHaveTextContent("R$ 107,00");
  expect(small.querySelector("s")).toHaveTextContent("R$ 167,00");
  expect(container.querySelector('[data-variant-group="kit"] img')).toBeNull();
  const add = screen.getByRole("button", { name: "Adicionar ao carrinho" });
  const price = container.querySelector("[data-vivellar-price]");
  expect(price).toHaveTextContent("R$ 127,00");
  expect(price).toHaveTextContent("R$ 120,65");
  fireEvent.click(add);
  expect(cart).toHaveBeenLastCalledWith({ voltagem: "opcao", kit: "opcao-2" });
  fireEvent.click(small);
  expect(price).toHaveTextContent("R$ 107,00");
  expect(price).toHaveTextContent("R$ 101,65");
  expect(small).toHaveAttribute("aria-pressed", "true");
  expect(large).toHaveAttribute("aria-pressed", "false");
  expect(change).toHaveBeenLastCalledWith({ voltagem: "opcao", kit: "opcao" });
  fireEvent.click(add);
  expect(cart).toHaveBeenLastCalledWith({ voltagem: "opcao", kit: "opcao" });
  expect(product.variants[1]?.options[0]?.value).toBe("opcao");
});

it("mantém a seleção de 42 peças quando o kit de 128 está esgotado", () => {
  const { large, small } = show({ ...product, variant_combos: product.variant_combos.map(
    combo => combo.key.endsWith("-2") ? { ...combo, stock: 0 } : combo,
  ) });
  expect(large).toHaveAttribute("aria-disabled", "true");
  fireEvent.click(large);
  expect(small).toHaveAttribute("aria-pressed", "true");
});

it("preserva o seletor padrão de outras lojas, produtos e kits diferentes", () => {
  expect(sewingKitGroup("outra-loja", product)).toBeUndefined();
  expect(sewingKitGroup(store.id, { ...product, id: "outro" })).toBeUndefined();
  expect(sewingKitGroup(store.id, { ...product, variants: [product.variants[0]!] })).toBeUndefined();
});
