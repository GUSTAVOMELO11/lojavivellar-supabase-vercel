import { useId, type CSSProperties } from 'react';
import './product-confidence-seal.css';

type ConfidenceIcon = 'badge' | 'orders' | 'support' | 'secure' | 'delivery';

/** Small, decorative vectors; the merchant's copy remains selectable HTML. */
function ConfidenceIllustration({ kind }: { kind: ConfidenceIcon }) {
  const id = useId();
  const orange = `url(#${id})`;
  return <svg data-confidence-icon={kind} aria-hidden="true" focusable="false" viewBox="0 0 100 100" width="100" height="100">
    <defs><linearGradient id={id} x1=".15" y1="0" x2=".7" y2="1"><stop stopColor="color-mix(in srgb, var(--confidence-accent) 72%, #ffd45e)" /><stop offset=".32" stopColor="var(--confidence-accent)" /><stop offset=".72" stopColor="var(--confidence-accent)" /><stop offset="1" stopColor="color-mix(in srgb, var(--confidence-accent) 82%, #7e2700)" /></linearGradient></defs>
    {kind === 'badge' ? <>
      <path d="m19 20-8-10m24 2L33 2M11 36 1 32" fill="none" stroke="var(--confidence-accent)" strokeWidth="7" strokeLinecap="round" />
      <path d="M55 14Q62 10 68 17q9-1 12 7 9 3 8 12 8 7 3 15 5 8-1 16 1 9-8 13-4 9-13 8-7 7-15 3-8 5-16-1-9 1-13-8-9-3-8-12-7-7-3-15-5-8 1-16-1-9 8-13 4-9 13-8 7-7 15-3Z" fill={orange} stroke="#ffd269" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M55 31c5 0 6 5 10 6s7-1 10 3 1 7 3 11 5 6 3 10-6 5-8 9-1 7-6 9-7-1-12 1-7 3-11 1-4-6-8-8-7-2-9-6 1-7 0-12-3-7 0-11 6-3 9-6 3-7 8-7Z" fill="#fffdf6" />
      <path d="m45 56 8 8 17-19" fill="none" stroke="var(--confidence-accent)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </> : kind === 'orders' ? <>
      <path d="m12 18-6-7m18 1-1-9M10 30l-8-2" fill="none" stroke="var(--confidence-accent)" strokeWidth="5" strokeLinecap="round" />
      <path d="m14 34 39-17 39 17-39 18Z" fill="color-mix(in srgb, var(--confidence-accent) 82%, #ffd45e)" stroke="#fffdf5" strokeWidth="2" strokeLinejoin="round" />
      <path d="m14 34 39 18v43L14 77Z" fill={orange} stroke="#fffdf5" strokeWidth="2" strokeLinejoin="round" />
      <path d="m53 52 39-18v43L53 95Z" fill="var(--confidence-accent)" stroke="#fffdf5" strokeWidth="2" strokeLinejoin="round" />
      <path d="m37 24 39 18-12 6-39-18Z" fill="#fff2bc" />
      <path d="m25 39 13 6v19l-6-6-7-1Z" fill="#fff1b9" />
      <path d="m16 35 35 16v41" fill="none" stroke="#fff7db" strokeWidth="1.2" opacity=".65" />
    </> : kind === 'support' ? <>
      <path d="M16 45V35a34 34 0 0 1 68 0v10" fill="none" stroke={orange} strokeWidth="6" strokeLinecap="round" />
      <path d="M22 35a28 28 0 0 1 56 0" fill="none" stroke="#fffaf0" strokeWidth="2" />
      <path d="M8 93c0-18 18-30 42-30s42 12 42 30c0 3-2 5-5 5H13c-3 0-5-2-5-5Z" fill={orange} stroke="#fffaf0" strokeWidth="2" />
      <ellipse cx="50" cy="37" rx="25" ry="30" fill={orange} stroke="#fffaf0" strokeWidth="2" />
      <rect x="7" y="29" width="17" height="29" rx="8" fill={orange} stroke="#fff9e9" strokeWidth="1.5" />
      <rect x="76" y="29" width="17" height="29" rx="8" fill={orange} stroke="#fff9e9" strokeWidth="1.5" />
      <path d="M84 52c0 12-11 17-29 17" fill="none" stroke="#fff5d8" strokeWidth="4" strokeLinecap="round" />
      <rect x="45" y="64" width="15" height="9" rx="4.5" fill="#fff9e8" />
    </> : kind === 'secure' ? <>
      <path d="M50 4c14 7 26 10 37 14v29c0 24-14 40-37 51C27 87 13 71 13 47V18C24 14 36 11 50 4Z" fill={orange} stroke="#fffdf6" strokeWidth="2" strokeLinejoin="round" />
      <path d="M16 19C28 15 39 11 50 7" fill="none" stroke="#ffd764" strokeWidth="3" />
      <rect x="33" y="39" width="34" height="29" rx="4" fill="#fffaf0" />
      <path d="M40 40V31a10 10 0 0 1 20 0v9" fill="none" stroke="#fffaf0" strokeWidth="5" />
      <path d="M50 49v10" fill="none" stroke="var(--confidence-accent)" strokeWidth="4" strokeLinecap="round" />
      <circle cx="50" cy="49" r="3.3" fill="var(--confidence-accent)" />
    </> : <>
      <g fill={orange}>
        <path d="M25 24h42v15h13l14 18v20H23v-9h7V55h-8v-9h8v-8h-9v-7a7 7 0 0 1 4-7Zm43 20v16h18L75 44Z" fillRule="evenodd" />
        <rect x="4" y="36" width="33" height="6" rx="3" /><rect x="0" y="49" width="25" height="6" rx="3" /><rect x="10" y="62" width="23" height="6" rx="3" />
        <circle cx="40" cy="77" r="10" stroke="#fffaf0" strokeWidth="3" /><circle cx="77" cy="77" r="10" stroke="#fffaf0" strokeWidth="3" />
      </g>
      <path d="M40 77h.1m37-.1h.1" stroke="#fffaf0" strokeWidth="6" strokeLinecap="round" />
      <path d="M38 46h13" stroke="#fffaf0" strokeWidth="5" strokeLinecap="round" />
    </>}
  </svg>;
}

/** One additional confidence panel beneath the existing shared guarantee. */
export function ProductConfidenceSeal({ accentColor = '#dc5700' }: { accentColor?: string | undefined }) {
  return <section data-product-confidence-seal data-confidence-version="stacked-gloss" aria-label="Compre com confiança" className="purchase-confidence" style={{ '--confidence-accent': accentColor } as CSSProperties}>
    <svg className="confidence-ribbons" aria-hidden="true" focusable="false" viewBox="0 0 1000 180" preserveAspectRatio="none">
      <path d="M0 66c45 72 115 75 201 114H0Zm1000-40c-60 100-125 108-242 154h242Z" fill="var(--confidence-accent)" />
      <path d="M0 41c68 89 121 74 311 139H107C48 151 21 132 0 108Zm1000-41c-42 94-163 111-308 180h128c88-46 145-50 180-87Z" fill="#ffd16e" />
      <path d="M0 41c68 89 121 74 311 139m689-180c-42 94-163 111-308 180" fill="none" stroke="#fff9e9" strokeWidth="2" />
    </svg>
    <header className="confidence-header">
      <div className="confidence-heading">
        <span className="confidence-medallion"><ConfidenceIllustration kind="badge" /></span>
        <h2><span>Compre com confiança</span></h2>
      </div>
    </header>
    <ul className="confidence-cards" role="list">
      <li className="confidence-card confidence-orders">
        <ConfidenceIllustration kind="orders" />
        <p><strong>+10 mil</strong>{' '}<span>pedidos</span>{' '}<span>entregues</span></p>
      </li>
      <li className="confidence-card">
        <ConfidenceIllustration kind="support" />
        <p><span>Atendimento</span>{' '}<span>dedicado</span></p>
      </li>
      <li className="confidence-card">
        <ConfidenceIllustration kind="secure" />
        <p><span>Pagamento</span>{' '}<span>protegido</span></p>
      </li>
      <li className="confidence-card">
        <ConfidenceIllustration kind="delivery" />
        <p><span>Entrega para</span>{' '}<span>todo o Brasil</span></p>
      </li>
    </ul>
  </section>;
}
