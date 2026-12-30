import { ROOT_STOREFRONT_ID } from '@/lib/storefront-urls';
import medallionAvif from '@/assets/garantia-vivellar-medalhao.avif?url&no-inline';
import medallionWebp from '@/assets/garantia-vivellar-medalhao.webp?url&no-inline';
import './product-purchase-information.css';

/** One guarantee across Vivellar's catalog, independent of each product's description. */
export function ProductPurchaseInformationSection({ storeId }: { storeId: string }) {
  if (storeId !== ROOT_STOREFRONT_ID) return null;
  return <>
    <section data-product-purchase-information data-purchase-information-version="gold-medallion" aria-label="Nossa garantia | Risco zero" className="purchase-info">
      <div className="purchase-info-copy">
        <h2>NOSSA GARANTIA | RISCO ZERO</h2>
        <div>
          <h3>Rastreio do pedido</h3>
          <p>Após a confirmação do pagamento, você receberá por e-mail o código de rastreio para acompanhar seu pedido até sua casa.</p>
        </div>
        <figure data-purchase-tracking-example>
          <figcaption>Produto a caminho</figcaption>
          <ol aria-label="Etapas ilustrativas de uma entrega">
            <li>Pedido confirmado</li>
            <li>Em trânsito</li>
            <li>Entregue</li>
          </ol>
        </figure>
        <div>
          <h3>7 dias para mudar de ideia</h3>
          <p>Você tem 7 dias corridos após o recebimento para solicitar a devolução por arrependimento.</p>
        </div>
        <div>
          <h3>Trocas, devoluções e garantia</h3>
          <p>Se o produto chegar danificado, fale com nosso suporte. Você pode acionar a garantia e solicitar a devolução.</p>
        </div>
      </div>
      {/* The artwork contains the Vivellar wordmark and all the text transcribed above. */}
      <picture>
        <source type="image/avif" srcSet={medallionAvif} />
        <img src={medallionWebp} alt="" width={941} height={1672} loading="lazy" decoding="async" />
      </picture>
    </section>
    <hr data-product-purchase-information-divider className="mx-auto mt-6 max-w-[640px]" style={{ border: 0, borderTop: '1px solid #f5e8d2' }} />
  </>;
}
