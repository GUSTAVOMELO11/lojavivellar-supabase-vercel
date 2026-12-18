import cardBrandsUrl from "@/assets/payment-brands/card-brands.svg?url";
import type { PaymentMethodsConfig } from "@/lib/payment-methods";
import { stableMediaUrl } from "@/lib/media-url";
import { PixIcon } from "./PixIcon";
import "./ProductPaymentBrands.css";

const DEFAULT_BRANDS = [
  { id: "visa", name: "Visa" },
  { id: "mastercard", name: "Mastercard" },
  { id: "hipercard", name: "Hipercard" },
  { id: "elo", name: "Elo" },
  { id: "amex", name: "American Express" },
  { id: "diners", name: "Diners Club" },
] as const;

const order = [
  "visa",
  "mastercard",
  "hipercard",
  "elo",
  "americanexpress",
  "discover",
  "dinersclub",
];
function brandOrder(name: string) {
  const key = name.toLowerCase().replace(/[^a-z]/g, "");
  const index = order.indexOf(
    key === "amex" ? "americanexpress" : key === "diners" ? "dinersclub" : key,
  );
  return index < 0 ? order.length : index;
}

/** Presentation only: uses enabled methods without selecting or activating a payment. */
export function ProductPaymentBrands({
  pay,
  visible = true,
}: {
  pay: PaymentMethodsConfig;
  visible?: boolean;
}) {
  const cards =
    pay.card.enabled && pay.card.show_brands
      ? pay.card.brands.length
        ? pay.card.brands
            .filter((brand) => brand.enabled)
            .sort((a, b) => brandOrder(a.name) - brandOrder(b.name))
            .map((brand) => ({
              id: brand.id,
              name: brand.name || "Cartão de crédito",
              url: brand.url,
            }))
        : DEFAULT_BRANDS.map((brand) => ({ ...brand, url: "" }))
      : [];
  if (!visible || (!pay.pix.enabled && !cards.length)) return null;

  return (
    <section
      className="product-payment-brands"
      aria-label="Formas de pagamento"
      data-product-payment-brands
    >
      <div className="product-payment-brands-heading">Formas de Pagamento</div>
      <div
        className="product-payment-brands-list"
        data-many={cards.length + Number(pay.pix.enabled) > 7}
      >
        {pay.pix.enabled && (
          <span
            className="product-payment-brand product-payment-brand-pix"
            role="img"
            aria-label="Pix"
            title="Pix"
          >
            <svg viewBox="0 0 74 27" aria-hidden focusable="false">
              <g transform="translate(0 2)">
                <PixIcon size={24} color="#00b4a3" />
              </g>
              <path
                fill="none"
                stroke="#818181"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M30 25V10q0-5 5-5h4q5 0 5 5v3q0 5-5 5h-6 M46 5h3q1 0 1 1v12 M54 5h2q1 0 2 1l11 11q1 1 2 1h2 M54 18h2q1 0 2-1L69 6q1-1 2-1h2"
              />
              <path fill="#00b4a3" d="M50 0l2 2-2 2-2-2z" />
            </svg>
          </span>
        )}
        {cards.map((brand) => (
          <span className="product-payment-brand" key={brand.id} title={brand.name}>
            {brand.url ? (
              <img
                src={stableMediaUrl(brand.url)}
                alt={brand.name}
                width={46}
                height={28}
                loading="lazy"
                decoding="async"
              />
            ) : (
              <svg
                data-brand={brand.id}
                viewBox="0 0 780 500"
                role="img"
                aria-label={brand.name}
                focusable="false"
              >
                <use href={`${cardBrandsUrl}#${brand.id}`} />
              </svg>
            )}
          </span>
        ))}
      </div>
    </section>
  );
}
