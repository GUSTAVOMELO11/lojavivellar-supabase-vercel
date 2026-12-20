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

it("adiciona apenas o moedor na voltagem escolhida, sem oferta de brinde", () => {
  const { container, onCart } = purchase(ROOT_STOREFRONT_ID, grinder);
  const add = screen.getByRole("button", { name: "Adicionar ao carrinho" });
  for (const voltagem of ["110v", "220v"]) {
    fireEvent.click(screen.getByRole("button", { name: "Voltagem: " + voltagem }));
    expect(container).not.toHaveTextContent(/brinde|faca de churrasco/i);
    expect(screen.queryByAltText(/brinde/i)).toBeNull();
    fireEvent.click(add);
    expect(onCart).toHaveBeenLastCalledWith({ voltagem });
  }
});
