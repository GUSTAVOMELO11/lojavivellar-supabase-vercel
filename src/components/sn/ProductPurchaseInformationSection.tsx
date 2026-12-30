import { ROOT_STOREFRONT_ID } from '@/lib/storefront-urls';
import medallion from '@/assets/garantia-medalhao.svg?url&no-inline';
import './product-purchase-information.css';

/** One static guarantee for Vivellar's entire catalog. Delivery stages illustrate the process. */
export function ProductPurchaseInformationSection({ storeId }: { storeId: string }) {
  if (storeId !== ROOT_STOREFRONT_ID) return null;
  return <>
    <section data-product-purchase-information data-purchase-information-version="gold-medallion-vector" aria-label="Nossa garantia | Risco zero" className="purchase-info">
      <div className="purchase-info-seal">
        <header>
          <div className="purchase-info-brand"><span role="img" aria-label="Vivellar" /></div>
          <div className="purchase-info-title">
            <img src={medallion} alt="" width={240} height={240} loading="lazy" decoding="async" />
            <h2><span>Nossa garantia</span> Risco zero</h2>
          </div>
        </header>

        <div className="purchase-info-body">
          <div className="purchase-info-detail">
            <span className="purchase-info-icon" aria-hidden="true" />
            <div>
              <h3>Rastreio do pedido</h3>
              <p>Após a confirmação do pagamento, você receberá por e-mail o código de rastreio para acompanhar seu pedido até sua casa.</p>
            </div>
          </div>
          <figure data-purchase-tracking-example>
            <figcaption>Produto a caminho</figcaption>
            <ol aria-label="Etapas ilustrativas de uma entrega">
              <li><span className="purchase-info-icon" aria-hidden="true" />Pedido confirmado</li>
              <li><span className="purchase-info-icon" aria-hidden="true" />Em trânsito</li>
              <li><span className="purchase-info-icon" aria-hidden="true" />Entregue</li>
            </ol>
          </figure>
          <div className="purchase-info-detail">
            <span className="purchase-info-icon purchase-info-calendar" aria-hidden="true" />
            <div>
              <h3>7 dias para mudar de ideia</h3>
              <p>Você tem 7 dias corridos após o recebimento para solicitar a devolução por arrependimento.</p>
            </div>
          </div>
          <div className="purchase-info-detail">
            <span className="purchase-info-icon purchase-info-returns" aria-hidden="true" />
            <div>
              <h3>Trocas, devoluções e garantia</h3>
              <p>Se o produto chegar danificado, fale com nosso suporte. Você pode acionar a garantia e solicitar a devolução.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <hr data-product-purchase-information-divider className="mx-auto mt-6 max-w-[640px]" style={{ border: 0, borderTop: '1px solid #f5e8d2' }} />
  </>;
}
