import { renderToString } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { createProductInfo } from "@/lib/product-info";
import type { Product, StoreSettings } from "@/lib/product-types";
import { ROOT_STOREFRONT_ID } from "@/lib/storefront-urls";
import { SnProductPage } from "./SnProductPage";

vi.mock("@tanstack/react-router", async (original) => ({
  ...await original<typeof import("@tanstack/react-router")>(),
  useRouter: () => ({}),
  useNavigate: () => vi.fn(),
}));
vi.mock("./SnHeader", () => ({ SnHeader: () => null }));
vi.mock("@/components/store/StoreFooter", () => ({ StoreFooter: () => null }));
vi.mock("./ProductReviewsShowcase", () => ({ ProductReviewsShowcase: () => null }));

it("entrega frete e rastreio no primeiro HTML, sem aguardar o JavaScript do cliente", () => {
  const info = createProductInfo();
  Object.assign(info.cards![0]!, { title: "Frete Grátis", icon: "truck" });
  Object.assign(info.cards![1]!, { title: "Acompanhe seu pedido", icon: "package-search" });
  const store = {
    id: ROOT_STOREFRONT_ID, checkout: {},
    home: { product_info: info, product_purchase: { model: "vision", vision: {} } },
  } as StoreSettings;
  const product = {
    id: "1", slug: "processador-eletrico-multifuncional-300w-inox", name: "Processador",
    title: "Processador", stock: 5, price: 114, previous_price: 167, rating: 4.9,
    variants: [], variant_combos: [], media: [], sections: {}, description: [], reviews: [], specs: [],
  } as unknown as Product;

  const html = renderToString(<SnProductPage product={product} store={store} />);
  const doc = new DOMParser().parseFromString(html, "text/html");
  const cards = doc.querySelectorAll("[data-vivellar-benefits] .product-info-compact-card");
  expect(Array.from(cards, card => card.querySelector("p")?.textContent)).toEqual([
    "Frete Grátis", "Acompanhe seu pedido",
  ]);
  expect(cards[0]?.querySelector(".lucide-truck")).toBeTruthy();
  expect(cards[1]?.querySelector(".lucide-package-search")).toBeTruthy();
});
