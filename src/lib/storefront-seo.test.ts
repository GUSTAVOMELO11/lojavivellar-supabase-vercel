import { describe, expect, it } from 'vitest';
import { productHead, publicProductCopy } from './product-seo';
import { SITE_ORIGIN, publicImage } from './storefront-seo';
import { ROOT_STOREFRONT_ID, ROOT_STOREFRONT_SLUG } from './storefront-urls';
import { sitemapXml } from './sitemap.server';
import type { Product, StoreSettings } from './product-types';

const store = {
  id: ROOT_STOREFRONT_ID,
  slug: ROOT_STOREFRONT_SLUG,
  name: 'Vivellar',
  home: { product_purchase: { model: 'vision' } },
} as StoreSettings;
const product = {
  id: '6bd51b60-cc82-4b61-a91a-81afc97ab835',
  slug: 'mini-maquina-de-costura',
  title: 'Mini Máquina de Costura',
  price: 99,
  stock: 4,
  media: [
    { type: 'video', url: '/video.mp4' },
    { type: 'image', url: '/fotos/costura.webp' },
  ],
  variants: [
    {
      name: 'kit',
      options: [
        { label: '42 peças + máquina', value: 'a' },
        { label: '128 peças + máquina', value: 'b' },
      ],
    },
  ],
  variant_combos: [
    { key: 'a', price: 99, stock: 2 },
    { key: 'b', price: 117, stock: 2 },
  ],
} as unknown as Product;

describe('SEO público da Vivellar', () => {
  it('limita o ajuste de hierarquia à descrição pública afetada', () => {
    const item = { ...product, slug: 'kit-de-utensilios-de-cozinha-premium-19-pecas', catalog: { description_html: '<h1>Kit</h1>' } };
    expect(publicProductCopy(item, store.id).catalog?.description_html).toBe('<h2>Kit</h2>');
    expect(publicProductCopy(item, 'outra')).toBe(item);
    expect(publicProductCopy({ ...item, slug: 'outra' }, store.id).catalog?.description_html).toBe('<h1>Kit</h1>');
  });

  it('usa o preço do kit inicial, a primeira foto e o endereço limpo', () => {
    const head = productHead(product, store);
    const schema = JSON.parse(head.scripts[0]!.children);
    expect(schema.url).toBe(SITE_ORIGIN + '/produto/mini-maquina-de-costura');
    expect(head.links).toEqual([{ rel: 'canonical', href: schema.url }]);
    expect(schema.image).toEqual([SITE_ORIGIN + '/fotos/costura.webp']);
    expect(schema.offers).toMatchObject({
      price: '117.00',
      priceCurrency: 'BRL',
      availability: 'https://schema.org/InStock',
    });
    expect(head.meta).toContainEqual({ property: 'og:image', content: schema.image[0] });
    expect(schema.description).toContain('128 peças');
    expect(schema.aggregateRating).toBeUndefined();
    expect(JSON.parse(head.scripts[1]!.children)['@type']).toBe('BreadcrumbList');
  });

  it('respeita a disponibilidade e o SEO do lojista sem fechar o script', () => {
    const catalog = { seo_title: 'Máquina compacta', seo_description: 'Costura </script><b>à mão</b>' };
    const head = productHead({ ...product, catalog, variant_combos: [], stock: 0 }, store);
    expect(head.meta).toContainEqual({ title: 'Máquina compacta | Vivellar' });
    const { children } = head.scripts[0]!;
    expect(children).not.toContain('<');
    expect(JSON.parse(children).description).toBe(catalog.seo_description);
    expect(JSON.parse(children).offers.availability).toBe('https://schema.org/OutOfStock');
    expect(publicImage('javascript:alert(1)')).toBeUndefined();
    expect(publicImage('https://example.com/private?token=private')).toBeUndefined();
  });

  it('inclui só endereços públicos da loja certa e evita páginas repetidas ou de pagamento', () => {
    const data = {
      id: store.id,
      slug: store.slug,
      products: [
        { slug: 'publicado', active: true, status: 'draft' },
        { slug: 'oculto', active: false },
        { slug: 'publicado', active: true },
      ],
      collections: [
        { id: 'c', slug: 'cozinha', enabled: true },
        { id: 'oculta', enabled: false },
      ],
      pages: [
        { slug: 'sobre', kind: 'custom' },
        { slug: 'invalido&privado', kind: 'custom' },
      ],
    };
    const xml = sitemapXml(data);
    expect(xml.match(/produto\/publicado/g)).toHaveLength(1);
    expect(xml).toContain('/colecao/cozinha');
    expect(xml).toContain('/pagina/sobre');
    expect(xml).not.toMatch(/ocult|checkout|privado|pedido-confirmado|admin/);
    expect(() => sitemapXml({ ...data, id: 'outra' })).toThrow();
  });
});
