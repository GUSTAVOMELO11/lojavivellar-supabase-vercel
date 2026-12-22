import { optionSelectable, type Product, type VariantGroup } from './product-types';
import { isVivellarSewingLanding } from './vivellar-editorial-matches';

// A ordem dos grupos determina as chaves do catálogo. Ordene apenas as opções do kit.
export function sewingKitGroup(storeId: string, product: Product): VariantGroup | undefined {
  if (!isVivellarSewingLanding(storeId, product.id, product.slug, false)) return;
  const group = product.variants?.find((g) => g.name === 'kit');
  if (group?.options.length !== 2) return;
  const large = group.options.find((o) => /^128\s+peças\s*\+/i.test(o.label));
  const small = group.options.find((o) => /^42\s+peças\s*\+/i.test(o.label));
  return large && small ? { ...group, options: [large, small] } : undefined;
}

/** Primeira opção vendável de cada grupo, como na referência (variante já marcada). */
export function firstSelection(
  product: Product,
  kits: ReturnType<typeof sewingKitGroup>,
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const group of product.variants ?? []) {
    const options = kits?.name === group.name ? kits.options : group.options;
    const opt = options.find((o) => optionSelectable(product, out, group.name, o.value));
    if (opt) out[group.name] = opt.value;
  }
  return out;
}
