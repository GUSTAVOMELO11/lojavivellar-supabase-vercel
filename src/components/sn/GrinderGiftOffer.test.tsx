import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import type { Product, StoreSettings } from "@/lib/product-types";
import { ROOT_STOREFRONT_ID } from "@/lib/storefront-urls";
import { VisionPurchaseBlock } from "./VisionPurchaseBlock";

afterEach(cleanup);

const grinder = "maquina-de-moer-carne-eletrica-500w-multifuncional";

function purchase(storeId: string, slug: string) {
  const options = ["110v", "220v"].map((value) => ({ value, label: value }));
  const product = {
    slug, price: 109, previous_price: 217, stock: 10, sections: {},
    variants: [{ name: "voltagem", label: "Voltagem", options }],
    variant_combos: options.map(({ value }) => ({ key: value, price: 109, stock: 5, sku: value })),
  } as Product;
  const onCart = vi.fn();
  const { container } = render(
    <VisionPurchaseBlock
      product={product}
      store={{ id: storeId, checkout: {} } as StoreSettings}
      config={{ model: "vision", variants: {}, vision: { cart_show: true } }}
      qty={1} setQty={vi.fn()} ctaRef={null} onCart={onCart} onBuy={vi.fn()}
    />,
  );
  return { container, onCart };
}

it("destaca um único brinde entre a voltagem e a compra sem mudar a variante", () => {
  const { container, onCart } = purchase(ROOT_STOREFRONT_ID, grinder);
  const offer = screen.getByRole("radio", { name: /Oferta de Natal da Vivellar.*Compre o moedor e leve uma faca de churrasco de brinde/ });
  expect(offer).toBeChecked();
  expect(container.querySelector('[data-editor-section="variants"]')!.compareDocumentPosition(offer) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  const add = screen.getByRole("button", { name: "Adicionar ao carrinho" });
  expect(offer.compareDocumentPosition(add) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  fireEvent.click(screen.getByText("Oferta de Natal da Vivellar"));
  expect(onCart).not.toHaveBeenCalled();
  for (const voltagem of ["110v", "220v"]) {
    fireEvent.click(screen.getByRole("button", { name: "Voltagem: " + voltagem }));
    expect(offer).toBeChecked();
    fireEvent.click(add);
    expect(onCart).toHaveBeenLastCalledWith({ voltagem });
  }
});

it.each([[ROOT_STOREFRONT_ID, "outro-produto"], ["outra-loja", grinder]])(
  "não mostra o brinde fora do moedor da Vivellar (%s, %s)", (storeId, slug) => {
    purchase(storeId, slug);
    expect(screen.queryByText("Oferta de Natal da Vivellar")).toBeNull();
  },
);
