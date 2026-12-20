import { ProductDetailsContent } from "./ProductDetailsContent";
import type { Product } from "@/lib/product-types";
import type { CustomSection, ProductCustomPage } from "@/lib/product-custom-page";
import { ProductCustomSections } from "./ProductCustomSections";

export { ProductAccordion } from "./ProductAccordion";

/** O conteúdo aprovado e a descrição cadastrada pertencem ao mesmo acordeão. */
export function ProductDetails({
  product,
  sections = [],
  area = null,
  preview = false,
  assistance,
}: {
  product: Pick<Product, "catalog" | "description">;
  sections?: CustomSection[];
  area?: Pick<ProductCustomPage, "bg" | "block_gap" | "finish"> | null;
  preview?: boolean;
  assistance?: { storeId: string; productId: string } | undefined;
}) {
  return (
    <ProductDetailsContent product={product}>
      {sections.length > 0 && (
        <ProductCustomSections
          sections={sections}
          area={area}
          preview={preview}
          assistance={assistance}
        />
      )}
    </ProductDetailsContent>
  );
}
