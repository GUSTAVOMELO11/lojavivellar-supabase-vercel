import { useEffect } from "react";

// A cart overlay supersedes the product behind it. No customer or order data is needed.
type Context = "product" | "cart" | "checkout";
const contexts = new Map<string, Map<Context, Set<string>>>();
const listeners = new Set<() => void>();
export function onProductScopeChange(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}
export function matchesProducts(store: string, selected?: string[]) {
  if (!selected?.length) return true;
  const current = contexts.get(store);
  const ids = current?.get("cart") ?? current?.get("checkout") ?? current?.get("product");
  return selected.some(id => ids?.has(id));
}
export function useUtmifyProducts(store: string | undefined, context: Context, ids: (string | undefined)[]) {
  const key = ids.filter(Boolean).join(",");
  useEffect(() => {
    if (!store) return;
    const current = contexts.get(store) ?? new Map<Context, Set<string>>();
    current.set(context, new Set(key ? key.split(",") : []));
    contexts.set(store, current);
    listeners.forEach(fn => fn());
    return () => {
      current.delete(context);
      if (!current.size) contexts.delete(store);
      listeners.forEach(fn => fn());
    };
  }, [store, context, key]);
}
