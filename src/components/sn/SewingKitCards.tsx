import { brl } from "@/lib/format";
import type { PaymentMethodsConfig } from "@/lib/payment-methods";
import { installmentSummary } from "@/lib/product-purchase";
import { optionSelectable, variantPricing, type Product, type VariantGroup } from "@/lib/product-types";
import { isVivellarSewingLanding } from "@/lib/vivellar-editorial-matches";
import "./SewingKitCards.css";

// A ordem dos grupos determina as chaves do catálogo. Ordene apenas as opções do kit.
export function sewingKitGroup(storeId: string, product: Product): VariantGroup | undefined {
  if (!isVivellarSewingLanding(storeId, product.id, product.slug, false)) return;
  const group = product.variants?.find(g => g.name === "kit");
  if (group?.options.length !== 2) return;
  const large = group.options.find(o => /^128\s+peças\s*\+/i.test(o.label));
  const small = group.options.find(o => /^42\s+peças\s*\+/i.test(o.label));
  return large && small ? { ...group, options: [large, small] } : undefined;
}

type Props = {
  product: Product;
  group: VariantGroup;
  selection: Record<string, string>;
  onChoose: (group: string, value: string) => void;
  payment: PaymentMethodsConfig;
  showInstallments: boolean;
  showCompare: boolean;
};

export function SewingKitCards({ product, group, selection, onChoose, payment, showInstallments, showCompare }: Props) {
  const selected = group.options.find(option => option.value === selection[group.name]);
  return (
    <div data-variant-group={group.name} className="sewing-kits" role="group" aria-label={group.label}>
      <p>{group.label}: <strong>{selected?.label ?? "Escolha seu kit"}</strong></p>
      {group.options.map((option, index) => {
        const active = selected === option;
        const available = optionSelectable(product, selection, group.name, option.value);
        const pricing = variantPricing(product, { ...selection, [group.name]: option.value });
        const plan = showInstallments && installmentSummary(Math.round(pricing.price * 100), payment);
        const plus = option.label.indexOf("+");
        return (
          <button
            key={option.value}
            type="button"
            className="sewing-kits__option"
            aria-pressed={active}
            aria-disabled={!available}
            onClick={() => { if (available) onChoose(group.name, option.value); }}
          >
            {index === 0 && <span className="sewing-kits__badge">Mais vendido</span>}
            <span className="sewing-kits__dot" aria-hidden="true" />
            <span className="sewing-kits__details">
              <strong>{option.label.slice(0, plus).trim()}</strong>
              <span>{option.label.slice(plus)}</span>
              {!available
                ? <span>{option.sold_out_text || "Indisponível"}</span>
                : plan && <span>{plan.n}x de <b>{brl(plan.installmentCents / 100)}</b></span>}
            </span>
            {available && pricing.available && (
              <span className="sewing-kits__price">
                <strong>{brl(pricing.price)}</strong>
                {showCompare && pricing.previous_price > pricing.price && <s>{brl(pricing.previous_price)}</s>}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
