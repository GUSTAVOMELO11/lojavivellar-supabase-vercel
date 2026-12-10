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
      <path data-confidence-medallion-rays d="m20 21-9-10M34 14 32 5M12 36 5 33" fill="none" stroke="var(--confidence-accent)" strokeWidth="6" strokeLinecap="round" />
      <path data-confidence-medallion-rim d="M55 16.2C58.5 16.2 61.5 19.4 64.6 20.3C67.7 21.1 71.9 19.8 74.9 21.5C77.9 23.3 78.9 27.6 81.2 29.8C83.4 32.1 87.7 33.1 89.5 36.1C91.2 39.1 89.9 43.3 90.7 46.4C91.6 49.5 94.8 52.5 94.8 56C94.8 59.5 91.6 62.5 90.7 65.6C89.9 68.7 91.2 72.9 89.5 75.9C87.7 78.9 83.4 79.9 81.2 82.2C78.9 84.4 77.9 88.7 74.9 90.5C71.9 92.2 67.7 90.9 64.6 91.7C61.5 92.6 58.5 95.8 55 95.8C51.5 95.8 48.5 92.6 45.4 91.7C42.3 90.9 38.1 92.2 35.1 90.5C32.1 88.7 31.1 84.4 28.8 82.2C26.6 79.9 22.3 78.9 20.5 75.9C18.8 72.9 20.1 68.7 19.3 65.6C18.4 62.5 15.2 59.5 15.2 56C15.2 52.5 18.4 49.5 19.3 46.4C20.1 43.3 18.8 39.1 20.5 36.1C22.3 33.1 26.6 32.1 28.8 29.8C31.1 27.6 32.1 23.3 35.1 21.5C38.1 19.8 42.3 21.1 45.4 20.3C48.5 19.4 51.5 16.2 55 16.2Z" fill={orange} stroke="#ffd269" strokeWidth="1.6" strokeLinejoin="round" />
      <path data-confidence-medallion-center d="M55 31.4C57.1 31.4 58.9 33.9 60.8 34.4C62.7 34.9 65.4 33.6 67.3 34.7C69.2 35.8 69.5 38.8 70.8 40.2C72.2 41.5 75.2 41.8 76.3 43.7C77.4 45.6 76.1 48.3 76.6 50.2C77.1 52.1 79.6 53.9 79.6 56C79.6 58.1 77.1 59.9 76.6 61.8C76.1 63.7 77.4 66.4 76.3 68.3C75.2 70.2 72.2 70.5 70.8 71.8C69.5 73.2 69.2 76.2 67.3 77.3C65.4 78.4 62.7 77.1 60.8 77.6C58.9 78.1 57.1 80.6 55 80.6C52.9 80.6 51.1 78.1 49.2 77.6C47.3 77.1 44.6 78.4 42.7 77.3C40.8 76.2 40.5 73.2 39.2 71.8C37.8 70.5 34.8 70.2 33.7 68.3C32.6 66.4 33.9 63.7 33.4 61.8C32.9 59.9 30.4 58.1 30.4 56C30.4 53.9 32.9 52.1 33.4 50.2C33.9 48.3 32.6 45.6 33.7 43.7C34.8 41.8 37.8 41.5 39.2 40.2C40.5 38.8 40.8 35.8 42.7 34.7C44.6 33.6 47.3 34.9 49.2 34.4C51.1 33.9 52.9 31.4 55 31.4Z" fill="#fffdf6" />
      <path d="m42 56 9 9 18-20" fill="none" stroke="var(--confidence-accent)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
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
