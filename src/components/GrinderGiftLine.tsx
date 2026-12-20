import { Gift } from "lucide-react";
import { brl } from "@/lib/format";

/** Brinde único da compra, sem controles de quantidade ou preço no carrinho. */
export function GrinderGiftLine() {
  return (
    <div
      data-grinder-gift=""
      className="flex items-center gap-2 rounded-xl border border-[#ffb377] bg-gradient-to-r from-[#fff9f2] to-[#fff0df] px-2.5 py-2.5 text-left leading-tight"
    >
      <img
        src="/product-landings/moedor/faca-churrasco.webp"
        alt=""
        width="384"
        height="128"
        className="h-auto w-1/4 max-w-24 shrink-0 -rotate-6 drop-shadow-sm"
      />
      <div className="min-w-0 flex-1">
        <span className="inline-flex items-center gap-1 rounded-md bg-[#a8191a] px-1.5 py-1 text-[11px] font-bold text-white">
          <Gift size={13} className="text-[#ffe29a]" aria-hidden="true" />
          Brinde de Natal
        </span>
        <span className="mt-1 block text-[13px] font-semibold text-[#30241d]"><span className="font-normal">1 × </span>Faca Churrasco Inox</span>
      </div>
      <div className="shrink-0 text-right text-[12px] font-bold text-[#176333]">
        <span className="block text-[11px] uppercase">Grátis</span>
        <span data-price>{brl(0)}</span>
      </div>
    </div>
  );
}
