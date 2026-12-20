import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

export function ProductAccordion({ title, children, defaultOpen = false }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-sn-line">
      <button type="button" aria-expanded={open} onClick={() => setOpen(o => !o)} className="flex w-full items-center justify-between py-5 text-left">
        <span className="font-sn-display text-[20px] font-bold text-sn-ink">{title}</span>
        <ChevronDown size={20} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="pb-6 text-[15px] leading-relaxed text-sn-soft">{children}</div>}
    </div>
  );
}
