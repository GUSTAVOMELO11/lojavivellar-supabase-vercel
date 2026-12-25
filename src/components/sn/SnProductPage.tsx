import { useUtmifyProducts } from "@/lib/utmify-products";
import { applyStorePalette, storePaletteVars } from '@/lib/store-palette';
import { ProductAccordion as Accordion } from './ProductAccordion';
import { ROOT_STOREFRONT_ID } from '@/lib/storefront-urls';
import './sewing-product-story.css';
import './petit-product-story.css';
import './product-cart-pulse.css';
import './vivellar-purchase-typography.css';
import { resolveProductDetailsStarter } from '@/lib/product-details-starters';
import { ProductVariants } from "./ProductVariants";
// The cards and their CSS must be present before hydration, even on a cold visit.
import { ProductInfoSection } from "./ProductInfoSection";
import { useNavigate, useRouter } from "@tanstack/react-router";
import { CHECKOUT_PATH } from "@/lib/checkout-route";
import { useProductCheckoutPreload } from "./useProductCheckoutPreload";
import { StoreTypography } from "@/components/sn/StoreTypography";
import { Crown, Flag, Gift, Heart, Minus, Plus, ShieldCheck, Sparkles, Star, Tag, Truck, Zap } from "lucide-react";
import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";

import { StoreFooter } from "@/components/store/StoreFooter";
import { brl } from "@/lib/format";
import { trackViewContent, useMetaPageView } from "@/lib/meta-pixel";
import { ProductBadges } from "./ProductBadges";
import type { Product, StoreSettings } from "@/lib/product-types";
import { earlyProductTaps, resumeProductTaps, type ProductMain } from "./early-product-taps";
import { SnGallery } from "./SnGallery";
import { SnHeader } from "./SnHeader";
import { ProductPurchaseBlock } from "./ProductPurchaseBlock";
import { ProductPaymentOptions } from './ProductPaymentOptions';
import { ProductPaymentBrands } from './ProductPaymentBrands';
import { isVivellarMantaLanding, isVivellarJuta2Landing, isVivellarSokanyLanding } from "@/lib/vivellar-editorial-matches";
import { galleryForProduct } from "@/lib/storefront-gallery";
import { optimizeVivellarPetitDescriptionImages } from "@/lib/vivellar-petit-images";
import { ProductPurchaseInformationSection } from './ProductPurchaseInformationSection';
import { resolvePaymentMethods } from '@/lib/payment-methods';
import { withPaymentConditions } from '@/lib/store-discounts';
import { VisionPurchaseBlock } from "./VisionPurchaseBlock";
import { purchaseModel, purchaseModelActive, purchaseOuterSpacing, resolveActivePurchase, resolveVision } from "@/lib/product-purchase";
import { resolveTitleDivider, resolveTitleOffset, splitTitleOffset } from "@/lib/product-title";
import { GALLERY_THUMB_ACCENT, resolveGalleryCard, galleryCardStyle } from "@/lib/product-gallery";
import { infoPosition, productInfoActive, purchaseIconStyle, type InfoAnchor } from "@/lib/product-info";
import { normalizeProductDetailsPage, sectionsAt, showStandardLocator, type CustomAnchor } from "@/lib/product-custom-page";
import { locatorPosition, locatorSpacing } from "@/lib/product-locator";
import { NearTitleRating, ProductReviewsShowcase } from "./ProductReviewsShowcase";
import { hideForCustomReviews, nearTitleVisible, resolveNearTitleReviewLook } from "@/lib/product-reviews";
import { openSideCart } from "@/lib/cart-drawer";
import { addToCartDirect } from "@/lib/side-cart";
import { SideCartHost } from "./SideCartHost";
import { StickyPurchaseBar } from './StickyPurchaseBar';
import { resolveStickyPurchase } from '@/lib/sticky-purchase';
import { findCombo, variantImage, variantPricing } from '@/lib/product-types';
import { initiateProductCheckout } from '@/lib/product-checkout';

import {
  ProductDetails, ProductCustomSections, VivellarGrinderLanding, VivellarJutaLanding,
  VivellarProcessorLanding, VivellarSewingLanding, VivellarSokanyLanding, VivellarJuta2Landing, VivellarMantaLanding,
} from "./VivellarProductDescription";

const ServiceLocatorSection = lazy(() => import("./ServiceLocatorSection").then((module) => ({ default: module.ServiceLocatorSection })));

type Props = { product: Product; store: StoreSettings; editorPreview?: boolean | undefined; variantDevice?: 'mobile' | 'desktop' | undefined };

export function SnProductPage(props: Props) {
  return <ProductPageContent key={`${props.store.id}:${props.product.id}`} {...props} />;
}

function ProductPageContent({ product, store: inputStore, editorPreview = false, variantDevice }: Props) {
  const store = useMemo(() => applyStorePalette(inputStore), [inputStore]);
  const main = useRef<ProductMain>(null);
  useEffect(() => { resumeProductTaps(main.current); }, []);
  useUtmifyProducts(editorPreview ? undefined : store.id, "product", [product.id]);
  const [qty, setQty] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const [showSticky, setShowSticky] = useState(false);
  const [ctaElement, setCtaElement] = useState<HTMLElement | null>(null);
  const setCta = useCallback((el: HTMLElement | null) => { setCtaElement(el); }, []);
  const purchaseCfg = store.home?.product_purchase;
  const purchaseOn = purchaseModelActive(purchaseCfg);
  // Um único modelo por loja (Drop Meta ou Tema Vision); cada produto mostra só os próprios dados.
  const vision = purchaseOn && purchaseModel(purchaseCfg) === "vision" ? resolveVision(purchaseCfg) : null;
  const purchase = purchaseOn ? resolveActivePurchase(purchaseCfg) : null;
  const purchaseOuter = purchaseOn ? purchaseOuterSpacing(purchaseCfg) : null;
  const [pageSelection, setPageSelection] = useState<Record<string, string>>({});
  const [galleryImage, setGalleryImage] = useState<{ url: string }>();
  const [purchaseNotice, setPurchaseNotice] = useState<string | null>(null);
  // Defaults still select the purchasable variant; only an explicit choice moves the gallery.
  const showVariantImage = (selection: Record<string, string>) => {
    setPurchaseNotice(null);
    const hasImage = findCombo(product, selection)?.image || product.variants.some(g => g.options.some(o => o.value === selection[g.name] && o.image));
    const url = hasImage ? variantImage(product, selection) : undefined;
    if (url) setGalleryImage({ url });
  };
  const sticky = resolveStickyPurchase(purchaseCfg?.sticky_bar, purchaseCfg);
  const stickyPricing = product.variants.length ? variantPricing(product, pageSelection) : product;
  const titleDivider = resolveTitleDivider(store.home?.product_title);
  const titleOffset = resolveTitleOffset(store.home?.product_title);
  const offM = splitTitleOffset(titleOffset.mobile), offD = splitTitleOffset(titleOffset.desktop);
  const offsetVars = titleOffset.custom ? ({ "--pt-m": `${offM.pt}px`, "--pt-d": `${offD.pt}px`, "--mt-m": `${offM.mt}px`, "--mt-d": `${offD.mt}px` } as CSSProperties) : undefined;
  const { isProcessor, isGrinder, isJuta, isSewing, petitImages, resolveImage } = galleryForProduct(store.id, product, editorPreview);
  // A legacy alt mentions a different wattage from the product URL.
  const galleryMedia = useMemo(() => isProcessor ? product.media.map(item =>
    item.alt === "Processador Elétrico Multifuncional 600W Inox" ? { ...item, alt: product.title } : item
  ) : product.media, [isProcessor, product.media, product.title]);
  const isJuta2 = isVivellarJuta2Landing(store.id, product.id, product.slug, editorPreview);
  const isSokany = isVivellarSokanyLanding(store.id, product.id, product.slug, editorPreview);
  const isManta = isVivellarMantaLanding(store.id, product.id, product.slug, editorPreview);
  const mantaSmallSize = isManta && product.variants.some(group => group.options.some(option => !option.sold_out && /(?:230\s*cm|2[.,]30\s*m|180\s*[x×]\s*230|230\s*[x×]\s*180)/i.test(option.label)));
  const galleryCfg = store.home?.product_gallery;
  const galleryLook = resolveGalleryCard(galleryCfg);
  const galleryCard = galleryCardStyle(galleryLook);
  const infoCfg = store.home?.product_info;
  const infoOn = productInfoActive(infoCfg);
  // Página Personalizada: só acrescenta conteúdo exclusivo deste produto (modelo padrão intacto).
  // Keep the server-rendered boundaries stable while cart/variant state
  // changes. A new boundary would discard the HTML until its chunk arrives.
  const { customPage, customAt, description } = useMemo(() => {
    const resolvedPage = normalizeProductDetailsPage(resolveProductDetailsStarter(store.home?.product_pages, store.id, product));
    const customPage = resolvedPage?.mode === "custom" ? resolvedPage : null;
    const assistance = { storeId: store.id, productId: product.id };
    const blocks = new Map<CustomAnchor, React.ReactElement>();
    for (const anchor of new Set(customPage?.sections.map(section => section.anchor))) {
      if (anchor === "description_start") continue;
      const sections = sectionsAt(customPage, anchor);
      if (sections.length) blocks.set(anchor, (
        <Suspense fallback={null}>
          <ProductCustomSections sections={sections} preview={editorPreview} area={customPage} assistance={assistance} />
        </Suspense>
      ));
    }
    const sections = sectionsAt(customPage, "description_start");
    const description = (
      <Suspense fallback={null}>{isGrinder
        ? <VivellarGrinderLanding />
        : isProcessor ? <VivellarProcessorLanding />
        : isSewing ? <VivellarSewingLanding />
        : isJuta ? <VivellarJutaLanding />
        : isJuta2 ? <VivellarJuta2Landing />
        : isSokany ? <VivellarSokanyLanding />
        : isManta ? <VivellarMantaLanding showSmallSize={mantaSmallSize} />
        : <ProductDetails renderPrepared={!editorPreview && store.id === ROOT_STOREFRONT_ID} product={product}
            sections={petitImages ? optimizeVivellarPetitDescriptionImages(sections) : sections}
            area={customPage} preview={editorPreview} assistance={assistance} />}</Suspense>
    );
    return { customPage, customAt: (anchor: CustomAnchor) => blocks.get(anchor) ?? null, description };
  }, [store, product, editorPreview, isGrinder, isProcessor, isSewing, isJuta, isJuta2, isSokany, isManta, mantaSmallSize, petitImages]);
  const infoAt = (anchor: InfoAnchor) => (
    infoOn && infoCfg && infoPosition(infoCfg) === anchor ? (
      <>
        <ProductInfoSection
          config={infoCfg}
          product={product}
          store={store}
          preview={editorPreview}
          iconStyle={purchaseIconStyle(purchaseCfg)}
        />
        {customAt("after_info")}
      </>
    ) : null
  );
  // Localizar Assistência Técnica (modelo padrão): some quando a página personalizada do produto já tem a própria busca.
  const locatorCfg = store.home?.product_locator;
  const locatorOn = showStandardLocator(locatorCfg, customPage);
  const locatorAt = (anchor: InfoAnchor) => {
    if (!locatorOn || !locatorCfg || locatorPosition(locatorCfg) !== anchor) return null;
    const sp = locatorSpacing(locatorCfg);
    return <Suspense fallback={null}><ServiceLocatorSection section={locatorCfg.section} storeId={store.id} productId={product.id} preview={editorPreview} placement={{ fullBleed: locatorCfg.full_bleed, spacingTop: sp.top, spacingBottom: sp.bottom, editorId: "product-locator" }} /></Suspense>;
  };
  // Avaliações (modelo global): mesma aparência em todos os produtos; dados sempre do próprio produto.
  const reviewsCfg = store.home?.product_reviews;
  const hideReviews = hideForCustomReviews(reviewsCfg, !!customPage?.sections.some((s) => s.type === "reviews" && !s.hidden));
  const ratingVisible = nearTitleVisible(reviewsCfg, vision);
  const ratingAbove = resolveNearTitleReviewLook(reviewsCfg).position === "above";
  const openReviews = () => { document.getElementById("sn-tabs")?.scrollIntoView({ behavior: "smooth" }); };
  useMetaPageView(store.id || null, () => void trackViewContent(store.id, product));

  const router = useRouter();
  const navigate = useNavigate();
  const checkoutPath = CHECKOUT_PATH;
  const preloadCheckout = useCallback(() => router.preloadRoute({ to: checkoutPath }), [router, checkoutPath]);
  // On public Vivellar product pages, only a successful add to cart warms checkout.
  const checkoutPreloadOnCart = store.id === ROOT_STOREFRONT_ID && !editorPreview;
  const warmCheckout = useProductCheckoutPreload(preloadCheckout, checkoutPreloadOnCart);

  useEffect(() => {
    const el = ctaElement;
    if (!el) return;
    const update = () => setShowSticky(el.getBoundingClientRect().bottom <= 0);
    const io = new IntersectionObserver(update);
    io.observe(el);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => { io.disconnect(); window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [ctaElement]);

  const onSale = product.previous_price > product.price;
  const summary = product.subtitle || "";
  const reportUnavailable = (selection: Record<string, string>) => {
    const missing = product.variants.some(g => !selection[g.name]);
    setPurchaseNotice(missing ? "Selecione as opções do produto para continuar." : "Não foi possível continuar com essa quantidade ou combinação. Confira a disponibilidade no carrinho.");
  };
  useEffect(() => {
    if (!purchaseNotice) return;
    const target = document.querySelector<HTMLElement>('[data-product-variants], [data-vision-variants]') ?? ctaElement;
    target?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
  }, [purchaseNotice, ctaElement]);
  const buy = (selection = pageSelection) => {
    if (editorPreview) return;
    if (initiateProductCheckout(product, store, qty, selection, () => {
      void navigate({ to: checkoutPath }).catch(() => window.location.assign(checkoutPath));
    })) return;
    reportUnavailable(selection);
  };
  const addToCart = (selection = pageSelection) => {
    if (editorPreview) return;
    if (addToCartDirect(product, store, qty, selection)) {
      if (checkoutPreloadOnCart) warmCheckout();
      return;
    }
    reportUnavailable(selection);
  };
  const openCart = () => { if (!editorPreview) openSideCart(); };
  const inlineVariantConfig = purchaseNotice ? { ...purchaseCfg?.variants, show: true } : purchaseCfg?.variants;

  return (
    <div className="product-with-sticky min-h-screen bg-card font-sn-body text-sn-ink" data-store-typography="" data-store-palette={store.home?.palette_version} data-product-cart-pulse={store.id === ROOT_STOREFRONT_ID ? (showSticky ? 'sticky' : 'main') : undefined} style={storePaletteVars(store)}>
      <StoreTypography typography={store.home?.typography} checkout={store.home?.new_checkout} />
      <SnHeader store={store} onCart={openCart} />

      <main ref={main} className="store-product-main mx-auto max-w-[1200px] pt-2 lg:grid lg:grid-cols-[1.2fr_1fr] lg:gap-12 lg:px-6 lg:pt-6">
        {store.id === ROOT_STOREFRONT_ID && !editorPreview && <script dangerouslySetInnerHTML={{ __html: earlyProductTaps }} />}
        <div>
          <div data-editor-section="gallery" className="px-4 lg:px-0"><SnGallery deferInactiveImages={store.id === ROOT_STOREFRONT_ID && !editorPreview} resolveImage={resolveImage} media={galleryMedia} imageSelection={galleryImage} title={product.title || product.name} card={galleryCard} thumbs={{ accent: galleryCfg?.thumb_accent ?? GALLERY_THUMB_ACCENT, border: galleryLook.border_color }} /></div>
        </div>

        <section data-vivellar-purchase-typography={store.id === ROOT_STOREFRONT_ID ? "system-ui" : undefined} className={`px-4 lg:row-span-2 lg:px-0 ${titleOffset.custom ? "product-title-offset" : product.catalog?.show_sold_count ? "pt-3 lg:pt-14" : "pt-6 lg:pt-14"}`} style={offsetVars}>
          {infoAt("gallery")}{locatorAt("gallery")}
          <ProductBadges catalog={product.catalog} soldCount={product.sold_count} />

          {ratingVisible && ratingAbove && <div className="mt-4"><NearTitleRating product={product} config={reviewsCfg} onOpen={openReviews} storeId={store.id} /></div>}
          <h1
            data-product-title
            data-vivellar-title={store.id === ROOT_STOREFRONT_ID || undefined}
            className="mt-4 font-sn-display product-title-mt text-[26px] font-bold leading-[1.2] tracking-[-0.01em]"
            style={purchase ? { color: purchase.title_color, fontSize: purchase.title_size, fontWeight: purchase.title_weight, textAlign: purchase.title_align, marginBottom: purchase.title_spacing } : undefined}
          >{product.title || product.name}</h1>
          {titleDivider.enabled && (
            <div data-product-title-divider aria-hidden style={{ paddingTop: titleDivider.spacing_top, paddingBottom: titleDivider.spacing_bottom }}>
              <div
                style={{ height: titleDivider.thickness, width: `${titleDivider.width}%`, background: titleDivider.color, opacity: titleDivider.opacity / 100, marginInline: purchase?.title_align === "center" ? "auto" : undefined }}
              />
            </div>
          )}
          {vision?.divider_show && !titleDivider.enabled && <div data-vision-divider aria-hidden className="h-px w-full" style={{ background: vision.divider_color }} />}
          {infoAt("title")}{locatorAt("title")}
          {ratingVisible && !ratingAbove && <div><NearTitleRating product={product} config={reviewsCfg} onOpen={openReviews} storeId={store.id} /></div>}

          {infoAt("rating")}{locatorAt("rating")}
          {summary && (
            <>
              <p className={`mt-5 text-[15px] leading-[1.55] text-sn-soft ${expanded ? "" : "line-clamp-3"}`}>{summary}</p>
              {summary.length > 140 && (
                <button type="button" onClick={() => setExpanded((e) => !e)} className="mt-4 text-[15px] font-bold underline underline-offset-2">
                  {expanded ? "Ler menos" : "Ler mais"}
                </button>
              )}
            </>
          )}

          {!vision && product.variants.length > 0 && <ProductVariants product={product} selection={pageSelection} onChoose={(group, value) => { const next = { ...pageSelection, [group]: value }; setPageSelection(next); showVariantImage(next); }} config={inlineVariantConfig} device={variantDevice} />}
          {purchaseOn && infoAt("quantity")}{purchaseOn && locatorAt("quantity")}
          {purchaseOn ? (
            <div className="product-purchase-wrap" style={{
              marginTop: purchaseOuter?.marginTop,
              marginBottom: `max(0px, calc(${purchaseOuter?.marginBottom ?? 0}px - var(--benefit-gap-reduction, 0px)))`,
            }}>
              {vision ? (
                <VisionPurchaseBlock
                  product={product}
                  store={store}
                  config={purchaseCfg}
                  qty={qty}
                  setQty={setQty}
                  variantDevice={variantDevice}
                  revealVariants={!!purchaseNotice && (purchaseCfg?.variants ? purchaseCfg.variants.show === false : vision.variants_show === false)}
                  onSelectionChange={setPageSelection}
                  onVariantChoose={showVariantImage}
                  onBuy={buy}
                  onCart={(sel) => addToCart(sel)}
                  ctaRef={setCta}
                />
              ) : <ProductPurchaseBlock
                product={product.variants.length ? { ...product, ...variantPricing(product, pageSelection) } : product}
                store={store}
                config={purchaseCfg}
                qty={qty}
                setQty={setQty}
                onBuy={() => buy()}
                onCart={() => addToCart()}
                ctaRef={setCta}
              />}
            </div>
          ) : (<>
          <div data-editor-section="quantity" className="mt-8 border-t border-sn-line pt-5">
            <p className="text-[16px] font-bold">Selecione a quantidade</p>
            <div className="mt-3 inline-flex items-center gap-6 rounded-full bg-sn-panel px-4 py-2.5">
              <button type="button" aria-label="Diminuir" onClick={() => setQty((q) => Math.max(1, q - 1))}><Minus size={18} /></button>
              <span className="w-3 text-center text-[16px]">{qty}</span>
              <button type="button" aria-label="Aumentar" onClick={() => setQty((q) => q + 1)}><Plus size={18} /></button>
            </div>
          </div>
          {infoAt("quantity")}{locatorAt("quantity")}

          <div data-editor-section="price" className="mt-5 border-t border-sn-line pt-6">
            <div data-purchase-amounts className="flex items-baseline gap-3">
              <span data-price className="font-sn-display text-[24px]" style={{ color: '#374151', fontWeight: 500 }}>{brl(product.price)}</span>
              {onSale && <span data-font-role="price" className="font-sn-display text-[24px] font-bold text-sn-soft line-through">{brl(product.previous_price)}</span>}
            </div>
            <ProductPaymentOptions priceCents={Math.round(product.price * 100)} pay={withPaymentConditions(resolvePaymentMethods(store.checkout?.payment_methods),store.home,product.sections)} config={store.home?.product_payment_options} />
            <button
              ref={setCta}
              type="button"
              onClick={() => buy()}
              data-store-button="" data-product-cart-action="main" className="mt-4 h-[46px] w-full rounded-full bg-sn-ink text-[16px] font-medium text-sn-ink-foreground transition-opacity hover:opacity-85 active:scale-[0.99]"
            >
              Adicionar ao carrinho
            </button>
            <ProductPaymentBrands storeId={store.id} pay={resolvePaymentMethods(store.checkout?.payment_methods)} visible={store.home?.product_payment_options?.enabled !== false} />
            <p className="mt-4 text-[14px] text-sn-soft">
              Pagamento via Pix ou cartão de crédito. <span className="underline">Compra 100% segura</span>
            </p>
          </div>
          </>)}
          {purchaseNotice && <p role="status" className="mt-3 text-sm text-sn-soft">{purchaseNotice}</p>}
          {customAt("after_purchase")}
          {infoAt("price")}{locatorAt("price")}
          {!infoOn && customAt("after_info")}

          {product.warranty && (
            <div data-editor-section="benefits" className={`${purchaseOuter?.customBottom ? "" : "mt-6 "}space-y-3 border-t border-sn-line pt-6 text-[14px]`}>
              <p className="flex items-center gap-2"><ShieldCheck size={18} /> {product.warranty}</p>
            </div>
          )}
          {infoAt("benefits")}{locatorAt("benefits")}
        </section>
        <section className="px-4 lg:col-start-1 lg:px-0">
          {customAt("before_description")}
          <div data-editor-section="description" className="store-product-description mt-6" data-product-story={petitImages ? "petit" : !isSewing && store.id === ROOT_STOREFRONT_ID && product.id === '6bd51b60-cc82-4b61-a91a-81afc97ab835' ? 'sewing' : undefined}>
            {description}
            {(() => {
              const chart = product.catalog?.size_charts?.find((c) => c.id === product.catalog?.size_chart);
              return chart?.content ? (
                <Accordion title="Tabela de medidas">
                  <p className="whitespace-pre-line">{chart.content}</p>
                </Accordion>
              ) : null;
            })()}
            {product.specs?.length > 0 && (
              <Accordion title="Especificações">
                <dl className="divide-y divide-sn-line">
                  {product.specs.map((s) => (
                    <div key={s.label} className="flex justify-between gap-4 py-2"><dt>{s.label}</dt><dd className="text-right text-sn-ink">{s.value}</dd></div>
                  ))}
                </dl>
              </Accordion>
            )}
          </div>
          {infoAt("description")}{locatorAt("description")}
          {customAt("after_description")}
          <ProductPurchaseInformationSection storeId={store.id} logoUrl={store.logo_url} storeName={store.name} />
        </section>
      </main>

      {customPage && sectionsAt(customPage, "before_reviews").length > 0 && <div className="mx-auto mt-10 max-w-[1200px] px-4 lg:px-6">{customAt("before_reviews")}</div>}

      {!hideReviews && <ProductReviewsShowcase store={store} product={product} config={reviewsCfg} preview={editorPreview} deferMediaViewer={store.id === ROOT_STOREFRONT_ID && !editorPreview} />}

      {infoOn && infoCfg && infoPosition(infoCfg) === "reviews" && <div className="mx-auto max-w-[1200px] px-4 lg:px-6">{infoAt("reviews")}</div>}
      {locatorOn && locatorCfg && locatorPosition(locatorCfg) === "reviews" && <div className="mx-auto max-w-[1200px] px-4 lg:px-6">{locatorAt("reviews")}</div>}

      <div className="mt-12"><StoreFooter store={store} /></div>

      <StickyPurchaseBar config={sticky} price={stickyPricing.price} previous={stickyPricing.previous_price}
        visible={showSticky || editorPreview} onBuy={() => buy()} onCart={() => addToCart()} />

      {!editorPreview && <SideCartHost store={store} config={store.home?.cart_drawer} />}
    </div>
  );
}
