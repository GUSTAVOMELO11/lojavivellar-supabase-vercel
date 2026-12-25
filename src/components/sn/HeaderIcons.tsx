import type { SVGProps } from "react";

type HeaderIconProps = SVGProps<SVGSVGElement> & {
  size?: number;
  strokeWidth?: number;
};

/** Menu minimalista com 2 traços horizontais. */
export function HeaderMenuIcon({ size = 22, strokeWidth = 1.9, ...props }: HeaderIconProps) {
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
      <line x1="4" y1="9" x2="20" y2="9" />
      <line x1="4" y1="15" x2="20" y2="15" />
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
