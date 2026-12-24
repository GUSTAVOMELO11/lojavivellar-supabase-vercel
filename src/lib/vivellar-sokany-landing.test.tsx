import { existsSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ROOT_STOREFRONT_ID } from '@/lib/storefront-urls';
import { isVivellarSokanyLanding } from './vivellar-editorial-matches';
import { VivellarSokanyLanding } from '@/components/sn/VivellarSokanyLanding';

describe('SOKANY 1500W description', () => {
  it('targets only the exact Vivellar product and excludes editor and other stores', () => {
    const id = 'a1400423-2d3f-42db-9f15-8f51a2045d85';
    const slug = 'moedor-de-carne-eletrico-em-aco-inox-1500w-multifuncional';
    expect(isVivellarSokanyLanding(ROOT_STOREFRONT_ID, id, slug, false)).toBe(true);
    expect(isVivellarSokanyLanding(ROOT_STOREFRONT_ID, id, slug, true)).toBe(false);
    expect(isVivellarSokanyLanding(ROOT_STOREFRONT_ID, 'other', slug, false)).toBe(false);
    expect(isVivellarSokanyLanding(ROOT_STOREFRONT_ID, id, 'maquina-de-moer-carne-eletrica-500w-multifuncional', false)).toBe(false);
    expect(isVivellarSokanyLanding('other', id, slug, false)).toBe(false);
  });
  it('renders the full description with seven responsive local images and no purchase controls', () => {
    const markup = renderToStaticMarkup(<VivellarSokanyLanding />);
    const wrapper = document.createElement('div');
    wrapper.innerHTML = markup;
    const section = wrapper.querySelector('.sokany-desc')!;
    expect(section.textContent).toContain('1500 W');
    expect(section.textContent).toContain('Dúvidas frequentes');
    expect(section.textContent).not.toMatch(/Ã|â€/);
    expect(section.querySelectorAll('h1,button,form,iframe,script,a[href]')).toHaveLength(0);
    const imgs = [...section.querySelectorAll('img')];
    expect(imgs).toHaveLength(7);
    for (const img of imgs) {
      expect(img.getAttribute('loading')).toBe('lazy');
      expect(img.alt).not.toBe('');
      expect(img.getAttribute('srcset')?.split(', ')).toHaveLength(3);
      for (const pair of img.getAttribute('srcset')!.split(', ')) {
        const file = pair.split(' ')[0];
        expect(file).toMatch(/^\/product-landings\/moedor-sokany-1500w\/.+\.webp$/);
        expect(existsSync('public' + file)).toBe(true);
      }
    }
  });
});
