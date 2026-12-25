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
