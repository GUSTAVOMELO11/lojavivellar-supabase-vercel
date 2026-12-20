import { ProductAccordion } from "./ProductAccordion";
import { Block } from "@/components/product/DescriptionBlocks";
import { ProductRichText } from "@/components/product/ProductRichText";
import type { Product } from "@/lib/product-types";
import type { ReactNode } from "react";

/** Plain product pages don't require the custom section editor's carousel and locator. */
export function ProductDetailsContent({
  product,
  children,
}: {
  product: Pick<Product, "catalog" | "description">;
  children?: ReactNode;
}) {
  const savedHtml = product.catalog?.description_html;
  // Old editor drafts may retain empty paragraphs after an otherwise complete landing page.
  const blankAfterSections =
    !!children &&
    savedHtml &&
    !savedHtml
      .replace(/<\/?(?:p|div|span|br|h[1-6])\b[^>]*>/gi, "")
      .replace(/&nbsp;|&#160;|&#xa0;/gi, " ")
      .trim();
  const html = blankAfterSections ? undefined : savedHtml;
  if (!html && !product.description?.length && !children) return null;
  return (
    <div data-product-details="">
      <ProductAccordion title="Detalhes do produto" defaultOpen>
        {children}
        {html ? (
          <ProductRichText
            data-product-description=""
            className="store-product-prose space-y-3 [&_h2]:mt-4 [&_h2]:text-[18px] [&_h2]:font-bold [&_h2]:text-sn-ink [&_h3]:mt-3 [&_h3]:text-[16px] [&_h3]:font-bold [&_h3]:text-sn-ink [&_img]:my-2 [&_img]:max-w-full [&_img]:rounded-lg [&_iframe]:my-2 [&_iframe]:w-full [&_iframe]:rounded-lg [&_li]:ml-5 [&_ol]:list-decimal [&_ul]:list-disc [&_a]:underline [&_video]:w-full [&_video]:rounded-lg"
            html={html}
          />
        ) : product.description?.length > 0 ? (
          <div data-product-description="" className="store-product-prose space-y-3">
            {product.description.map((b, i) => (
              <Block key={i} block={b} />
            ))}
          </div>
        ) : null}
      </ProductAccordion>
    </div>
  );
}
