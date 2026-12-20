import { flushSync } from "react-dom";

export type ProductMain = HTMLElement & { takeProductTaps?: () => HTMLButtonElement[] };

// The parser installs this before the controls appear on direct visits. Only
// keep actual controls from this product, never prices, orders or visitor data.
export const earlyProductTaps = `(function(root){
  var taps=[],animations=[],submitted=false,timer;
  function take(){
    window.removeEventListener("click",capture,true);
    window.removeEventListener("pagehide",take);
    clearTimeout(timer);
    delete root.takeProductTaps;
    animations.forEach(function(a){a.cancel()});
    return taps;
  }
  function capture(e){
    var b=e.target.closest && e.target.closest("button");
    if(!b || !root.contains(b) || e.defaultPrevented || b.disabled || b.getAttribute("aria-disabled")==="true")return;
    var action=b.matches("[data-product-cart-action=main],[data-product-buy-action]");
    if(!action && !b.closest("[data-editor-section=variants],[data-editor-section=quantity],[data-gallery-model],[data-editor-section=payment-options]"))return;
    e.preventDefault();
    e.stopPropagation();
    if(submitted)return;
    submitted=action;
    taps.push(b);
    if(!timer)timer=setTimeout(take,20000);
    if(b.animate && !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches))animations.push(b.animate([{opacity:.55},{opacity:1}],{duration:500,direction:"alternate",iterations:action?Infinity:1}));
  }
  root.takeProductTaps=take;
  window.addEventListener("click",capture,true);
  window.addEventListener("pagehide",take);
})(document.currentScript.parentElement);`;

// Preserve selection -> quantity -> add order. Use the normal handlers for
// validation, analytics and cart updates. Never replay a stale or invalid choice.
export function resumeProductTaps(root: ProductMain | null) {
  const taps = root?.takeProductTaps?.();
  if (!root || !taps?.length) return;
  queueMicrotask(() => {
    for (const button of taps) {
      if (
        !button.isConnected ||
        !root.contains(button) ||
        button.disabled ||
        button.getAttribute("aria-disabled") === "true"
      )
        break;
      flushSync(() => button.click());
    }
  });
}
