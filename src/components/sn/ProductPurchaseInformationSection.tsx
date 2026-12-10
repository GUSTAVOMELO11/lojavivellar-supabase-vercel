import { useId, type ReactNode } from 'react';
import { ROOT_STOREFRONT_ID } from '@/lib/storefront-urls';
import { responsiveImage } from '@/lib/media-url';
import { ProductConfidenceSeal } from './ProductConfidenceSeal';
import './product-purchase-information.css';

type IllustrationKind = 'tracking' | 'calendar' | 'returns';

/** Decorative vectors share a small palette; every instance owns its gradient IDs. */
function GuaranteeIllustration({ kind }: { kind: IllustrationKind }) {
  const id = useId();
  const gold = `url(#${id}-gold)`, orange = `url(#${id}-orange)`, cream = `url(#${id}-cream)`;
  return (
    <svg data-purchase-information-icon aria-hidden="true" focusable="false" viewBox="0 0 136 148" width="136" height="148">
      <defs>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2=".9" y2="1"><stop stopColor="#fff4a7" /><stop offset=".23" stopColor="#ffc44d" /><stop offset=".6" stopColor="#ff9d0b" /><stop offset="1" stopColor="#c96300" /></linearGradient>
        <linearGradient id={`${id}-orange`} x1=".1" y1="0" x2=".85" y2="1"><stop stopColor="#ffb11c" /><stop offset=".44" stopColor="#fb8a00" /><stop offset="1" stopColor="#d85600" /></linearGradient>
        <linearGradient id={`${id}-cream`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fffdf4" /><stop offset=".5" stopColor="#fff0d3" /><stop offset="1" stopColor="#f0c78a" /></linearGradient>
      </defs>
      <ellipse cx="69" cy="136" rx="49" ry="6" fill="#9b510e" opacity=".13" />
      {kind === 'tracking' ? <>
        <path d="m10 111 18-57 28-12 28 8 33-8 10 9-9 67-33 13-36-10-31 7-10-6Z" fill="#dc9f51" opacity=".45" />
        <path d="m8 116 20-60 29-13 27 8 35-8-11 75-29 12-34-11-34 9Z" fill={cream} stroke="#fffaf0" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="m28 56 29-13-12 76-34 9Z" fill="#fff9e9" />
        <path d="m57 43 27 8-5 79-34-11Z" fill={gold} opacity=".18" />
        <path d="m84 51 35-8-11 75-29 12Z" fill="#fff5df" />
        <path d="m57 44-12 74m39-66-5 77" fill="none" stroke="#e6bf88" strokeWidth="1.4" />
        <path d="M28 103c18-20 28-9 42-6s32 12 34-11c1-7-3-13-8-12" fill="none" stroke="#f58200" strokeWidth="2.8" strokeDasharray="6 6" strokeLinecap="round" />
        <ellipse cx="77" cy="99" rx="15" ry="5" fill="#b87826" opacity=".17" />
        <path d="M77 8c-23 0-39 17-39 38 0 26 39 62 39 62s38-37 38-62c0-21-15-38-38-38Z" fill={gold} stroke="#fff5cb" strokeWidth="2" />
        <path d="M77 14c-20 0-33 14-33 33 0 20 33 52 33 52s32-32 32-52c0-19-12-33-32-33Z" fill={orange} />
        <path d="M49 42c0-12 9-23 23-26" fill="none" stroke="#ffe59e" strokeWidth="3" strokeLinecap="round" />
        <circle cx="77" cy="44" r="17" fill="#b85a00" opacity=".5" />
        <circle cx="76" cy="42" r="15" fill="#fff8e7" stroke="#ffe9ad" strokeWidth="2" />
      </> : kind === 'calendar' ? <>
        <rect x="14" y="33" width="99" height="100" rx="15" fill="#bb5200" transform="rotate(-4 63 83)" />
        <rect x="20" y="31" width="99" height="101" rx="15" fill={gold} stroke="#fbb32d" strokeWidth="1.5" />
        <rect x="25" y="36" width="89" height="90" rx="10" fill={cream} stroke="#fff7dc" strokeWidth="2" />
        <path d="M35 31h69a15 15 0 0 1 15 15v13H20V46a15 15 0 0 1 15-15Z" fill={orange} />
        <path d="M25 58h89" stroke="#be5000" strokeWidth="2" opacity=".5" />
        <path d="M48 39V22c0-13-13-14-13-1v18m60 0V22c0-13-13-14-13-1v18" fill="none" stroke="#bc650a" strokeWidth="9" strokeLinecap="round" />
        <path d="M47 35V20c0-11-10-11-10 0v13m57 2V20c0-11-10-11-10 0v13" fill="none" stroke={gold} strokeWidth="7" strokeLinecap="round" />
        <path d="M40 19v13m47-13v13" stroke="#fff4bb" strokeWidth="1.8" strokeLinecap="round" />
        {[0, 1, 2, 3, 4, 5].map(cell => <rect key={cell} x={35 + (cell % 3) * 25} y={69 + Math.floor(cell / 3) * 25} width="17" height="17" rx="4" fill="#edc79c" />)}
        <circle cx="106" cy="116" r="25" fill={gold} stroke="#fff4ce" strokeWidth="2" />
        <circle cx="106" cy="116" r="20" fill={orange} />
        <path d="m95 116 8 8 15-18" fill="none" stroke="#fffdf3" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </> : <>
        <path d="m68 8 52 21v38c0 31-20 53-52 70C36 120 16 98 16 67V29Z" fill={gold} stroke="#fff4c7" strokeWidth="2" strokeLinejoin="round" />
        <path d="m68 15 44 18v34c0 27-16 46-44 62-28-16-44-35-44-62V33Z" fill="#bd5a00" />
        <path d="m68 20 39 16v30c0 24-14 42-39 57-25-15-39-33-39-57V36Z" fill={orange} stroke="#ffd45e" strokeWidth="1.5" />
        <path d="M68 22 31 37v29c0 22 13 40 37 54Z" fill="#ffcc58" opacity=".17" />
        <path d="M24 34 68 16l44 18" fill="none" stroke="#fff0a4" strokeWidth="2" strokeLinecap="round" />
        <path d="M43 64c9-17 29-21 43-8M93 79c-9 17-29 21-43 8" fill="none" stroke="#fff9e9" strokeWidth="8" strokeLinecap="round" />
        <path d="M86 43v15H71M50 101V86h15" fill="none" stroke="#fff9e9" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </>}
    </svg>
  );
}

function PaperRibbons() {
  const id = useId();
  return <svg className="purchase-info-ribbons" aria-hidden="true" focusable="false" viewBox="0 0 640 1000" preserveAspectRatio="none">
    <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff7e8" /><stop offset=".58" stopColor="#ffd9a1" /><stop offset="1" stopColor="#f5b454" /></linearGradient></defs>
    <path d="M0 0h151C101 18 40 44 0 79Z" fill={`url(#${id})`} />
    <path d="M0 78C44 40 109 25 151 0M0 34C31 15 55 9 69 0" fill="none" stroke="#fffdf4" strokeWidth="1.2" />
    <path d="M0 80C45 43 111 26 153 0" fill="none" stroke="#dca033" strokeWidth="1" />
    <path d="M0 934c133 48 222 64 328 66H0Zm314 66c104-56 210-26 326-82v82Z" fill={`url(#${id})`} />
    <path d="M0 934c133 48 222 64 328 66m-14 0c104-56 210-26 326-82" fill="none" stroke="#fffdf5" strokeWidth="2" />
    <path d="M315 1000c105-53 211-25 325-78" fill="none" stroke="#d5901a" strokeWidth="1.2" />
  </svg>;
}

function DeliveryStages() {
  const steps = [
    { label: <>Pedido<br />confirmado</>, shape: <path d="m5 12 4 4L19 6" /> },
    { label: <>Em trânsito</>, shape: <><path d="M4 5h10v12H4M14 9h4l3 4v4h-7M1 9h7M1 12h5" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></> },
    { label: <>Entregue</>, shape: <path d="m3 10 9-8 9 8v11h-6v-7H9v7H3Z" /> },
  ];
  return <figure data-purchase-tracking-example className="purchase-info-tracking">
    <figcaption>Produto a caminho</figcaption>
    <ol aria-label="Etapas ilustrativas de uma entrega">
      {steps.map((step, index) => <li key={index}>
        <span className={`purchase-info-stage ${index === 0 ? 'purchase-info-stage-confirmed' : ''}`}>
          <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{step.shape}</svg>
        </span>
        <span className="purchase-info-stage-label">{step.label}</span>
      </li>)}
    </ol>
  </figure>;
}

function GuaranteeCard({ kind, title, children }: { kind: IllustrationKind; title: string; children: ReactNode }) {
  return <article className="purchase-info-card">
    <div className="purchase-info-row">
      <div className="purchase-info-illustration"><GuaranteeIllustration kind={kind} /></div>
      <div className="purchase-info-copy">
        <h3>{title}</h3>
        <p>{children}</p>
      </div>
    </div>
    {kind === 'tracking' && <DeliveryStages />}
  </article>;
}

/** A single code-drawn guarantee for all Vivellar products, outside descriptions and before reviews. */
export function ProductPurchaseInformationSection({ storeId, logoUrl, storeName = 'Vivellar', confidenceAccent }: { storeId: string; logoUrl?: string | null; storeName?: string; confidenceAccent?: string }) {
  if (storeId !== ROOT_STOREFRONT_ID) return null;
  return <>
    <section data-product-purchase-information data-purchase-information-version="gold-cards" aria-label="Nossa garantia | Risco zero" className="purchase-info">
      <PaperRibbons />
      <header className="purchase-info-header">
        <div className="purchase-info-brand">
          <img {...responsiveImage(logoUrl || '/branding/vivelar/header-logo.webp', '(min-width:640px) 260px, 58vw')} alt={storeName} width="260" height="52" loading="lazy" decoding="async" />
        </div>
        <h2 className="purchase-info-title">NOSSA GARANTIA | RISCO ZERO</h2>
      </header>
      <div className="purchase-info-cards">
        <GuaranteeCard kind="tracking" title="Rastreio do pedido">Após a confirmação do pagamento, você receberá por e-mail o código de rastreio para acompanhar seu pedido até sua casa.</GuaranteeCard>
        <GuaranteeCard kind="calendar" title="7 dias para mudar de ideia">Você tem 7 dias corridos após o recebimento para solicitar a devolução por arrependimento.</GuaranteeCard>
        <GuaranteeCard kind="returns" title="Trocas, devoluções e garantia">Se o produto chegar danificado, fale com nosso suporte. Você pode acionar a garantia e solicitar a devolução.</GuaranteeCard>
      </div>
    </section>
    <ProductConfidenceSeal accentColor={confidenceAccent} />
    <hr data-product-purchase-information-divider className="mx-auto mt-6 max-w-[640px]" style={{ border: 0, borderTop: '1px solid #f5e8d2' }} />
  </>;
}
