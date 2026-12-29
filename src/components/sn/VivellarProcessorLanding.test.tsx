import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { VivellarProcessorLanding } from './VivellarProcessorLanding';

it('renders a single-colour, readable semantic headline and all existing lazy product art', () => {
  const { container, getByRole } = render(<VivellarProcessorLanding />);
  const heading = getByRole('heading', { name: 'Triture carnes, legumes e temperos com praticidade', level: 2 });
  expect(heading.id).toBe('vivellar-processador-titulo');
  expect(heading.querySelector('span')).toBeNull();
  expect(container.querySelectorAll('article img')).toHaveLength(6);
  for (const img of container.querySelectorAll('article img')) {
    expect(img).toHaveAttribute('loading', 'lazy');
    expect(img).toHaveAttribute('decoding', 'async');
  }
  const icons = [...container.querySelectorAll('svg.ic')];
  expect(icons.length).toBeGreaterThan(20);
  for (const icon of icons) {
    expect(icon).toHaveAttribute('aria-hidden', 'true');
    expect(icon).toHaveAttribute('focusable', 'false');
    const id = icon.querySelector('use')?.getAttribute('href')?.slice(1);
    expect(id && container.querySelector(`symbol[id="${id}"]`)).toBeTruthy();
  }
  expect(container.querySelector('button, input, form')).toBeNull();
});

it('keeps the three speed settings and five blades consistent across the product details', () => {
  const { container, getByRole } = render(<VivellarProcessorLanding />);
  const speeds = getByRole('list', { name: 'Sugestões de uso por velocidade' });
  expect([...speeds.children].map(item => [
    item.querySelector('.pdp-speed__num')?.textContent,
    item.querySelector('strong')?.textContent,
  ])).toEqual([['1', 'Baixa'], ['2', 'Média'], ['3', 'Alta']]);

  expect(container.querySelector('dl')).toHaveTextContent('3 níveis de controle');
  expect(container.querySelector('dl')).toHaveTextContent('5 lâminas em aço inox');
  for (const selector of ['.pdp-benefits', '.pdp-box-list']) {
    expect(container.querySelector(selector)).toHaveTextContent(/3 velocidades/i);
    expect(container.querySelector(selector)).toHaveTextContent(/5 lâminas/i);
  }
  const copy = [container.textContent, ...Array.from(container.querySelectorAll('img'), img => img.alt)].join(' ');
  expect(copy).not.toMatch(/\b(?:2|duas)\s+(?:veloc|níveis)|\b(?:4|quatro)\s+lâminas/i);
  expect(container.querySelectorAll('.pdp-size strong')).toHaveLength(2);
});
