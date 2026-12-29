import { collectionSectionBackground, resolveHomeSectionTypography } from '@/lib/home-sections';
import { useEffect, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { COLLECTION_ICONS, DEFAULT_COLLECTION_ICON, DEFAULT_COLLECTION_ICON_COLOR } from '@/lib/collection-icons';
import { DEFAULT_COLLECTION_INDICATORS, collectionCardName, collectionPath, sectionProducts, visibleCollectionCards, type HomeSection, type SectionLayout } from '@/lib/home-sections';
import type { HomeCollection, StoreSettings } from '@/lib/product-types';
import type { HomeProduct } from './SnHome';
import { canonicalStorefrontHref, ROOT_STOREFRONT_ID } from '@/lib/storefront-urls';
import { CompleteProductCard } from './CompleteProductCard';
import './vivellar-home-shelf.css';

const DESKTOP_QUERY = '(min-width: 768px)';
function subscribeDesktop(change: () => void) {
  if (!window.matchMedia) return () => {};
  const query = window.matchMedia(DESKTOP_QUERY);
  query.addEventListener('change', change);
  return () => query.removeEventListener('change', change);
}
const desktopSnapshot = () => window.matchMedia?.(DESKTOP_QUERY).matches ?? false;
const mobileServerSnapshot = () => false;
const noBreakpointSubscription = () => () => {};
const layoutColumns = (config: SectionLayout) => config.mode === 'list' ? 1 : config.columns;
type SharedLayout = { desktop: SectionLayout; mobileCount: number; desktopCount: number };

export function CollectionLayout({config: mobile, children, allowBars=false, activeColor, shared, shelfArrows=false}: {config: SectionLayout; children: ReactNode[]; allowBars?:boolean; activeColor?:string|undefined; shared?: SharedLayout; shelfArrows?: boolean}) {
  const desktop = useSyncExternalStore(shared ? subscribeDesktop : noBreakpointSubscription, shared ? desktopSnapshot : mobileServerSnapshot, mobileServerSnapshot);
  const config = desktop && shared ? shared.desktop : mobile;
  const count = shared ? (desktop ? shared.desktopCount : shared.mobileCount) : children.length;
  const slides = shared ? (desktop ? '.collection-layout-slide:not([data-hide-desktop])' : '.collection-layout-slide:not([data-hide-mobile])') : undefined;
  const [reduced, setReduced]=useState(false);
  const [selected,setSelected]=useState(0), [snaps,setSnaps]=useState<number[]>([]);
  const [viewport,api]=useEmblaCarousel({align:'start', containScroll:'trimSnaps', loop:config.autoplay, watchDrag:config.touch, duration:reduced?0:config.speed/20, active:config.mode==='carousel', ...(slides ? { slides } : {})});
  useEffect(()=>{const media=window.matchMedia?.('(prefers-reduced-motion: reduce)');if(!media)return;setReduced(media.matches);const update=()=>setReduced(media.matches);media.addEventListener('change',update);return()=>media.removeEventListener('change',update);},[]);
  useEffect(()=>{if(!api)return; const update=()=>{setSelected(api.selectedScrollSnap());setSnaps(api.scrollSnapList());};update();api.on('select',update);api.on('reInit',update);return()=>{api.off('select',update);api.off('reInit',update);};},[api]);
  useEffect(()=>{if(!api||!config.autoplay||config.mode!=='carousel'||reduced||count<=config.columns)return;const timer=window.setInterval(()=>api.scrollNext(),config.interval);return()=>window.clearInterval(timer);},[api,config.autoplay,config.mode,config.interval,config.columns,count,reduced]);
  const bars=allowBars&&config.indicators?.style==='bars';
  const indicators={...DEFAULT_COLLECTION_INDICATORS,...config.indicators};
  const vars={'--collection-columns':layoutColumns(config),'--collection-gap':`${config.gap}px`,
    ...(shared ? {
      '--home-columns-mobile': layoutColumns(mobile), '--home-gap-mobile': `${mobile.gap}px`,
      '--home-columns-desktop': layoutColumns(shared.desktop), '--home-gap-desktop': `${shared.desktop.gap}px`,
      '--home-touch-mobile': mobile.touch ? 'pan-y' : 'auto', '--home-touch-desktop': shared.desktop.touch ? 'pan-y' : 'auto',
    } : {}),
    ...(bars?{
      '--collection-indicator-active':indicators.active_color||activeColor||'var(--collection-indicator-active-default)',
      '--collection-indicator-inactive':indicators.inactive_color||'var(--collection-indicator-inactive-default)',
      '--collection-indicator-height':`${indicators.height}px`, '--collection-indicator-width':`${indicators.width}px`,
      '--collection-indicator-gap':`${indicators.gap}px`, '--collection-indicator-distance':`${indicators.distance}px`,
      '--collection-indicator-radius':`${indicators.radius}px`,
    }:{}),
  } as CSSProperties;
  if(!shared && config.mode!=='carousel')return <div className="collection-layout-grid" style={vars}>{children}</div>;
  return <div className="min-w-0" style={vars} data-shelf-carousel={shelfArrows || undefined} data-shared-home-cards={shared ? '' : undefined} data-mobile-mode={shared ? mobile.mode : undefined} data-desktop-mode={shared?.desktop.mode}>
    <div ref={viewport} className={shared ? 'shared-home-viewport' : `overflow-hidden ${config.touch?'touch-pan-y':''}`}>
      <div className={shared ? 'shared-home-track' : 'collection-layout-track'}>
        {children.map((child,i)=><div key={i} className="collection-layout-slide" data-hide-mobile={shared && i>=shared.mobileCount ? '' : undefined} data-hide-desktop={shared && i>=shared.desktopCount ? '' : undefined}>{child}</div>)}
      </div>
    </div>
    {shelfArrows && config.mode === 'carousel' ? <>
      <button type="button" className="shelf-prev" aria-label="Produtos anteriores" disabled={selected === 0} onClick={() => api?.scrollPrev()}><ChevronLeft aria-hidden /></button>
      <button type="button" className="shelf-next" aria-label="Próximos produtos" disabled={selected >= snaps.length - 1} onClick={() => api?.scrollNext()}><ChevronRight aria-hidden /></button>
    </> : config.mode==='carousel'&&(config.arrows||config.dots)&&(bars?snaps.length>1:count>config.columns)&&<div data-home-carousel-controls={shared ? '' : undefined} className={bars?'collection-bars-navigation':'mt-4 flex items-center justify-center gap-3'}>
      {config.arrows&&<Button variant="outline" size="icon" className="size-8" aria-label="Elementos anteriores" title="Anterior" onClick={()=>api?.scrollPrev()}><ChevronLeft size={16}/></Button>}
      {config.dots&&(bars?<div className="collection-bars" role="group" aria-label="Posições do carrossel">{snaps.map((_,i)=><Button key={i} variant="ghost" size="icon" className="collection-bar-control" aria-label={`Ir para posição ${i+1}`} aria-current={selected===i?'true':undefined} title={`Posição ${i+1}`} onClick={()=>api?.scrollTo(i)}><span className="collection-bar"/></Button>)}</div>:<div className="flex flex-wrap justify-center gap-1">{snaps.map((_,i)=><Button key={i} variant="ghost" size="icon" className="size-6" aria-label={`Ir para posição ${i+1}`} onClick={()=>api?.scrollTo(i)}><span className={`size-1.5 rounded-full ${selected===i?'bg-foreground':'bg-muted-foreground/40'}`}/></Button>)}</div>)}
      {config.arrows&&<Button variant="outline" size="icon" className="size-8" aria-label="Próximos elementos" title="Próximo" onClick={()=>api?.scrollNext()}><ChevronRight size={16}/></Button>}
    </div>}
  </div>;
}
export function HomeCollectionSection({section, store, products, device, preview=false, fullCollection=false, shareHomeCards=false, headingAs: Heading='h2', headingPrefix, beforeProducts, emptyContent}: {section: HomeSection; store: StoreSettings; products: HomeProduct[]; device?: 'mobile'|'desktop'|undefined; preview?: boolean; fullCollection?: boolean; shareHomeCards?: boolean; headingAs?: 'h1'|'h2'; headingPrefix?: ReactNode; beforeProducts?: ReactNode; emptyContent?: ReactNode}) {
  section = resolveHomeSectionTypography(section);
  const collections=store.home?.collections??[];
  const cards=visibleCollectionCards(section,collections);
  const collection=collections.find(c=>c.id===section.collection_id&&c.enabled);
  const ownedIds=new Set(collection?.product_ids??[]);
  // Full pages supply their filtered, sorted batch. Home keeps catalog order.
  const selectedProducts=(d:'mobile'|'desktop')=>fullCollection?products.filter(p=>ownedIds.has(p.id)):sectionProducts(section,collections,products,d);
  const mobileProducts = selectedProducts('mobile');
  const desktopProducts = selectedProducts('desktop');
  const allProducts = mobileProducts.length > desktopProducts.length ? mobileProducts : desktopProducts;
  const shared = shareHomeCards && !device && !preview && !fullCollection && section.type==='featured-collection'
    && mobileProducts.every((p,i)=>p.id===allProducts[i]?.id) && desktopProducts.every((p,i)=>p.id===allProducts[i]?.id);
  // Select the original products before changing columns: grid limits depend on rows × columns.
  const shelf = store.id === ROOT_STOREFRONT_ID && section.type === 'featured-collection';
  const homeShelf = shelf && !fullCollection;
  const mobile: SectionLayout = shelf ? { ...section.mobile, mode: homeShelf ? 'grid' : section.mobile.mode, columns: 2, gap: 8 } : section.mobile;
  const desktop: SectionLayout = shelf
    ? { ...section.desktop, columns: 5, gap: 12, ...(homeShelf ? { mode: 'carousel' as const, autoplay: false, touch: true } : {}) }
    : section.desktop;
  const layout = { mobile, desktop };
  const hasContent=section.type==='collection-list'?cards.length>0:allProducts.length>0;
  if(!section.enabled||(!hasContent&&!preview&&!beforeProducts))return null;
  const vars={
    '--collection-card-bg':section.background||'var(--card)', '--collection-card-text':section.text_color||'var(--foreground)',
    '--collection-icon':section.icon_color||store.home?.collection_icon_color||DEFAULT_COLLECTION_ICON_COLOR, '--collection-border':section.border_color||'var(--sn-line)',
    '--collection-icon-bg':section.icon_background||'color-mix(in srgb, var(--collection-icon) 12%, transparent)',
    '--collection-border-style':section.border_style||'solid',
    '--collection-border-width':`${section.border_width}px`, '--collection-radius':`${section.radius}px`,
    '--collection-padding':`${section.padding}px`, '--collection-image':`${section.image_size}px`,
    '--collection-title-color':section.title_color||'var(--foreground)', '--collection-subtitle-color':section.subtitle_color||'var(--muted-foreground)',
    '--collection-title-size':`${section.title_size}px`, '--collection-subtitle-size':`${section.subtitle_size}px`,
    '--collection-heading-gap':`${section.heading_gap}px`, '--collection-content-gap':`${section.content_gap}px`,
    textAlign:section.align,
  } as CSSProperties;
  const title=section.title||(section.type==='featured-collection'?collection?.title:'');
  const shelfCollection = homeShelf && section.show_title && title ? collection : undefined;
  const background=collectionSectionBackground(section);
  return <section data-vivellar-shelf={shelf || undefined} data-editor-section={section.id} data-editor-section-id={section.id} className="collection-section mx-auto max-w-6xl px-4 py-8 md:px-6" style={background?{...vars,background,boxShadow:`0 0 0 100vmax ${background}`,clipPath:'inset(0 -100vmax)'}:vars}>
    {headingPrefix}
    {shelfCollection ? (
      <div className="shelf-heading">
        <Heading className="collection-section-title">{title} <span aria-hidden>✨</span></Heading>
        <a href={collectionPath(store.slug, shelfCollection)} aria-label={`Ver todos os produtos de ${title}`}>Ver todos <ArrowRight aria-hidden /></a>
      </div>
    ) : section.show_title&&title&&<Heading className="collection-section-title font-sn-display font-bold" style={{fontSize:'var(--collection-title-size)'}}>{title}</Heading>}
    {!section.show_title&&Heading==='h1'&&<h1 className="sr-only">{title}</h1>}
    {section.show_subtitle&&section.subtitle&&<p className="collection-section-subtitle" style={{fontSize:'var(--collection-subtitle-size)'}}>{section.subtitle}</p>}
    {beforeProducts}
    <div className={(section.show_title&&title)||(section.show_subtitle&&section.subtitle)?'collection-section-content':''}>
      {!hasContent?(emptyContent??(preview?<div className="border border-dashed border-border p-8 text-center text-sm text-muted-foreground">{section.type==='collection-list'?'Adicione uma coleção':'Selecione uma coleção com produtos'}</div>:null)):
      shared ? <CollectionLayout config={mobile} shelfArrows={homeShelf} shared={{ desktop, mobileCount: mobileProducts.length, desktopCount: desktopProducts.length }} allowBars activeColor={store.home?.collection_icon_color}>
        {allProducts.map(p=><CompleteProductCard key={p.id} product={p} compare={section.show_compare} discount={section.show_discount} store={store} style={section.card_style}
          imageSizes={shelf ? "auto, (min-width: 1280px) 240px, (min-width: 1024px) 20vw, (min-width: 768px) 25vw, 50vw" : `auto, (min-width: 1152px) ${Math.ceil(1152 / layoutColumns(section.desktop))}px, (min-width: 768px) ${Math.ceil(100 / layoutColumns(section.desktop))}vw, ${Math.ceil(100 / layoutColumns(section.mobile))}vw`}/>)}
      </CollectionLayout> :
      (device?[device]:['mobile','desktop'] as const).map(d=><div key={d} className={device?'min-w-0':d==='mobile'?'min-w-0 md:hidden':'hidden min-w-0 md:block'}>
        <CollectionLayout config={layout[d]} shelfArrows={homeShelf && d === 'desktop'} allowBars={section.type==='featured-collection'} activeColor={store.home?.collection_icon_color}>{section.type==='collection-list'?cards.map(({card,collection:c})=><CollectionTile key={card.id} card={card} collection={c} section={section} storeSlug={store.slug}/>):(d==='mobile'?mobileProducts:desktopProducts).map(p=><CompleteProductCard key={p.id} product={p} compare={section.show_compare} discount={section.show_discount} store={store} style={section.card_style} preview={preview} imageSizes={`auto, (min-width: 1152px) ${Math.ceil(1152 / layoutColumns(layout[d]))}px, ${Math.ceil(100 / layoutColumns(layout[d]))}vw`}/>)}</CollectionLayout>
      </div>)}
    </div>
    {!shelfCollection&&!fullCollection&&section.type==='featured-collection'&&section.show_more&&collection&&hasContent&&<div className="mt-6 flex justify-center"><Button asChild className="collection-more-button min-h-11 min-w-36 px-6 font-semibold"><a data-store-button href={collectionPath(store.slug,collection)}>{section.more_label||'Ver mais'}</a></Button></div>}
  </section>;
}
function CollectionTile({card,collection,section,storeSlug}: {card: HomeSection['cards'][number]; collection: HomeCollection; section: HomeSection; storeSlug: string}) {
  const Icon=COLLECTION_ICONS[card.icon||collection.icon||DEFAULT_COLLECTION_ICON]?.Icon??COLLECTION_ICONS[DEFAULT_COLLECTION_ICON]?.Icon;
  const name=<span className="block break-words text-sm font-semibold">{collectionCardName(card,collection)}</span>;
  return <a data-editor-card-id={card.id} href={canonicalStorefrontHref(card.link||collectionPath(storeSlug,collection))} className={`collection-tile block h-full min-w-0 ${section.shadow==='small'?'shadow-sm':section.shadow==='medium'?'shadow-md':''}`}>
    <div className="collection-tile-media flex flex-col items-center justify-center gap-3">
      <span className="collection-tile-icon grid size-16 shrink-0 place-items-center rounded-full">{Icon&&<Icon size={section.icon_size} strokeWidth={1.75}/>}</span>
      {section.name_position==='inside'&&name}
    </div>
    {section.name_position==='below'&&<div className="pt-3">{name}</div>}
  </a>;
}
