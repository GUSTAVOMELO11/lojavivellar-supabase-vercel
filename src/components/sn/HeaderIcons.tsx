import type { SVGProps } from "react";
import { ROOT_STOREFRONT_ID } from "@/lib/storefront-urls";

type HeaderIconProps = SVGProps<SVGSVGElement> & {
  size?: number;
  strokeWidth?: number;
};

/** Menu da Vivellar com três traços; outras lojas mantêm o desenho anterior. */
export function HeaderMenuIcon({ storeId, size = 22, strokeWidth = 1.9, ...props }: HeaderIconProps & { storeId?: string | undefined }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      aria-hidden="true"
      {...props}
    >
      {storeId === ROOT_STOREFRONT_ID ? <>
        <line x1="4" y1="6.5" x2="20" y2="6.5" />
        <line x1="4" y1="12" x2="16" y2="12" />
        <line x1="4" y1="17.5" x2="20" y2="17.5" />
      </> : <>
        <line x1="4" y1="9" x2="20" y2="9" />
        <line x1="4" y1="15" x2="20" y2="15" />
      </>}
    </svg>
  );
}

/** Ícone minimalista de caminhão para rastreio de pedido. */
export function HeaderTrackingIcon({ size = 22, strokeWidth = 1.9, ...props }: HeaderIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M14.5 17H9.2" />
      <path d="M4.8 17H3.2A1.2 1.2 0 0 1 2 15.8V6.2A1.2 1.2 0 0 1 3.2 5H13.5A1.2 1.2 0 0 1 14.7 6.2V17" />
      <path d="M14.7 9H18.1A1.4 1.4 0 0 1 19.3 9.7L21.7 13.1A1.5 1.5 0 0 1 22 14V15.8A1.2 1.2 0 0 1 20.8 17H19.4" />
      <circle cx="7" cy="17.2" r="2.1" />
      <circle cx="17.3" cy="17.2" r="2.1" />
    </svg>
  );
}

/** Ícone minimalista de sacola de compras com alça arredondada. */
export function HeaderBagIcon({ size = 21, strokeWidth = 1.9, ...props }: HeaderIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="4" y="8" width="16" height="12.5" rx="2.4" />
      <path d="M8.5 8V6.7A3.5 3.5 0 0 1 12 3.2a3.5 3.5 0 0 1 3.5 3.5V8" />
    </svg>
  );
}

/** Carrinho de compras da Vivellar: cesta inclinada, base e rodas sólidas. */
export function HeaderShoppingIcon({ storeId, size = 21, strokeWidth = 1.9, ...props }: HeaderIconProps & { storeId?: string | undefined }) {
  if (storeId !== ROOT_STOREFRONT_ID) return <HeaderBagIcon size={size} strokeWidth={strokeWidth} {...props} />;
  return (
    <svg
      width={size + 3}
      height={size + 3}
      data-vivellar-cart="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M1.9 3.2 5.8 6.6 5.2 18.2H20" />
      <path d="M5.8 7H22L19 14.2H5.4" />
      <circle cx="6.7" cy="21.1" r="1.45" fill="currentColor" stroke="none" />
      <circle cx="18.9" cy="21.1" r="1.45" fill="currentColor" stroke="none" />
    </svg>
  );
}
