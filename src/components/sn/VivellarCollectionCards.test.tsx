import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { createHomeSection } from "@/lib/home-sections";
import { ROOT_STOREFRONT_ID, ROOT_STOREFRONT_SLUG } from "@/lib/storefront-urls";
import type { StoreSettings } from "@/lib/product-types";
import type { HomeProduct } from "./SnHome";
import { HomeCollectionSection } from "./HomeCollectionSection";
import { CompleteProductCard } from "./CompleteProductCard";

const cart = vi.hoisted(() => ({ add: vi.fn() }));
vi.mock("./useProductCardCart", () => ({
  useProductCardCart: (slug: string, preview: boolean) => ({
    loading: false,
    addToCart: () => !preview && cart.add(slug),
  }),
}));
vi.mock("embla-carousel-react", () => ({ default: () => [null, null] }));
vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    params,
    children,
  }: {
    to: string;
    params: { slug: string };
    children: React.ReactNode;
  }) => <a href={to.replace("$slug", params.slug)}>{children}</a>,
}));
afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

const products: HomeProduct[] = Array.from({ length: 8 }, (_, i) => ({
  id: String(i),
  title: "Produto " + i,
  slug: "produto-" + i,
  price: 99,
  previous_price: 150,
  media: [],
}));
const collection = {
  id: "new",
  slug: "nova-colecao",
  title: "Nova coleção",
  enabled: true,
  product_ids: products.map((p) => p.id),
};
const store = {
  id: ROOT_STOREFRONT_ID,
  slug: ROOT_STOREFRONT_SLUG,
  home: { collections: [collection] },
  header: { premium: { cart_color: "#dc5700" } },
} as StoreSettings;
const base = createHomeSection("featured-collection", "new-section");
const section = {
  ...base,
  collection_id: collection.id,
  product_limit: 8,
  show_more: true,
  mobile: { ...base.mobile, mode: "grid" as const, columns: 2, rows: 2 },
  desktop: { ...base.desktop, mode: "grid" as const, columns: 4, rows: 2 },
};

it("applies the Vivellar shelf to new collections without changing the product selection or URLs", () => {
  const { container } = render(
    <HomeCollectionSection store={store} section={section} products={products} shareHomeCards />,
  );
  expect(screen.getByRole("heading")).toHaveTextContent(/^Nova coleção$/);
  const cards = [...container.querySelectorAll("[data-vivellar-card]")];
  expect(cards.map((card) => card.querySelector("a")?.getAttribute("href"))).toEqual(
    products.map((p) => "/produto/" + p.slug),
  );
  expect(container.querySelectorAll("[data-hide-mobile]")).toHaveLength(4);
  const layout = container.querySelector("[data-shared-home-cards]") as HTMLElement;
  expect(layout.style.getPropertyValue("--home-columns-mobile")).toBe("2");
  expect(layout.style.getPropertyValue("--home-columns-desktop")).toBe("5");
  expect(layout).toHaveAttribute("data-desktop-mode", "carousel");
  expect(screen.getByRole("link", { name: /Ver todos/ })).toHaveAttribute(
    "href",
    "/colecao/nova-colecao",
  );
  expect(container.querySelector(".collection-more-button")).toBeNull();
  expect(cards[0]?.querySelector(".complete-card__badge")).toHaveTextContent("-34%");
  expect(cards[0]?.querySelector(".complete-card__price")).toHaveTextContent("R$ 99,00");
  expect(cards[0]?.querySelector(".complete-card__compare")).toHaveTextContent("R$ 150,00");
  const bag = screen.getByRole("button", { name: "Adicionar: Produto 0" });
  expect(bag.querySelector("[data-vivellar-cart]")).not.toBeNull();
  expect((cards[0] as HTMLElement).style.getPropertyValue("--shelf-cart")).toBe("#dc5700");
  fireEvent.click(bag);
  expect(cart.add).toHaveBeenCalledWith("produto-0");
});

it("keeps the collection page grid, respects card visibility and omits a self-link", () => {
  const { container } = render(
    <HomeCollectionSection
      store={store}
      section={{ ...section, card_style: { button_show: false } }}
      products={[{ ...products[0]!, previous_price: 0 }]}
      device="desktop"
      fullCollection
      preview
    />,
  );
  expect(container.querySelector(".collection-layout-grid [data-vivellar-card]")).not.toBeNull();
  expect(
    container.querySelector(
      ".shelf-heading, .complete-card__badge, .complete-card__compare, button",
    ),
  ).toBeNull();
  expect(container.querySelector(".complete-card__rating")).toHaveAttribute(
    "aria-label",
    "0 avaliações",
  );
});

it("uses the same card without a home section and leaves other stores alone", () => {
  const { container, rerender } = render(
    <CompleteProductCard store={store} product={products[0]!} />,
  );
  expect(container.querySelector("[data-vivellar-cart]")).not.toBeNull();
  rerender(<CompleteProductCard store={{ ...store, id: "other" }} product={products[0]!} />);
  expect(container.querySelector("[data-vivellar-card], [data-vivellar-cart]")).toBeNull();
  expect(screen.getByText("Adicionar")).toBeInTheDocument();
});
