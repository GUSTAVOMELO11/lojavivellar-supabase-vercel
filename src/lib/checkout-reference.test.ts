import { describe, expect, it, vi } from 'vitest';
import { prepareReferenceCheckout } from './checkout-reference';
import { ncFontsHref, newCheckoutSchema, ncTypography, resolveNewCheckout, updateCheckoutStyle, type NewCheckoutConfig } from './new-checkout';

vi.mock('../assets/fonts/vivellar.css?url', () => ({ default: '/assets/vivellar-test.css' }));

const storeId = '55c8c869-b2dd-4320-b9c7-89640f5ff8e1';
describe('approved checkout reference', () => {
  const saved: NewCheckoutConfig = {
    style: { accent: '#440125', shared: { radius: 12, typography: { title: { size: 22, weight: 800 } } } },
    payment: { order: 'pix_first', initial_method: 'pix', show_pix_badge: true, show_card_badge: false },
    summary: { expanded: true, highlight_pix_initially: true },
    footer: { policies: [{ id: 'privacy', name: 'Privacidade', text: 'Texto da loja', visible: true }] },
  };
  it('upgrades saved appearance while retaining content, payment preferences and policies', () => {
    const original = structuredClone(saved);
    const upgraded = newCheckoutSchema.parse(prepareReferenceCheckout(saved, storeId));
    const resolved = resolveNewCheckout(upgraded);
    expect(ncTypography(resolved.style).title).toEqual({ font: 'poppins', size: 18, weight: 700, line_height: 1.2 });
    expect(ncTypography(resolved.style).field_input).toMatchObject({ font: 'lexend-deca', size: 16, weight: 400 });
    expect(resolved.style).toMatchObject({ accent: '#440125', button_height: 48, field_radius: 6 });
    expect(resolved.payment).toMatchObject(saved.payment!);
    expect(upgraded.summary).toEqual(saved.summary);
    expect(upgraded.footer).toEqual(saved.footer);
    expect(saved).toEqual(original);
  });
  it('keeps subsequent editor style and section edits after validation and reload', () => {
    const upgraded = prepareReferenceCheckout(saved, storeId);
    const edited = updateCheckoutStyle(upgraded, { accent: '#123456', button_height: 54, typography: { ...upgraded.style?.shared?.typography, title: { font: 'inter', size: 20, weight: 500, line_height: 1.2 } } });
    edited.payment = { ...edited.payment, corner_radius: 10 };
    const reloaded = prepareReferenceCheckout(newCheckoutSchema.parse(JSON.parse(JSON.stringify(edited))), storeId);
    expect(reloaded).toEqual(edited);
    expect(resolveNewCheckout(reloaded).style.button_height).toBe(54);
    expect(ncTypography(resolveNewCheckout(reloaded).style).title.size).toBe(20);
  });
  it('upgrades an existing reference once without resetting custom geometry or payment choices', () => {
    const existing = { ...saved, reference_version: 1 as const };
    const upgraded = prepareReferenceCheckout(existing, storeId);
    const style = resolveNewCheckout(upgraded).style;
    expect(ncTypography(style).title).toMatchObject({ font: 'poppins', size: 22 });
    expect(ncTypography(style).content.font).toBe('lexend-deca');
    expect(ncFontsHref(style)).toBe('/assets/vivellar-test.css');
    expect(style.radius).toBe(12);
    expect(upgraded.payment).toEqual(existing.payment);
    expect(prepareReferenceCheckout(upgraded, storeId)).toBe(upgraded);
  });
  it('never changes another store or activates the reference there', () => {
    expect(prepareReferenceCheckout(saved, 'another-store')).toBe(saved);
    expect(prepareReferenceCheckout(undefined, 'another-store')).toEqual({});
  });
  it('preserves every saved color, banner, logo and effective method-card color', () => {
    const raw: NewCheckoutConfig = {
      ...saved,
      header: { logo_url: 'https://example.com/logo.png', bg: '#440125' },
      banner: { visible: true, image_mobile: 'https://example.com/mobile.png', image_desktop: 'https://example.com/desktop.png', link: '/oferta' },
      coupon: { title_color: '#123456', button_bg: '#654321' },
      style: { ...saved.style, shared: { ...saved.style?.shared, border: '#112233', card_bg: '#fefefe', button_bg: '#440125', label_color: '#440125', page_bg: '#f3f3f5', success: '#16a34a' } },
      payment: { ...saved.payment, custom_style: false, radio_color: '#440125', radio_fill: '#8815b2' },
    };
    const before = resolveNewCheckout(raw);
    const upgraded = prepareReferenceCheckout(raw, storeId);
    const after = resolveNewCheckout(upgraded);
    for (const key of ['accent', 'primary', 'page_bg', 'card_bg', 'border', 'field_border', 'field_bg', 'text', 'muted', 'heading_color', 'success', 'error', 'button_bg', 'button_text', 'label_color'] as const) expect(after.style[key]).toBe(before.style[key]);
    expect(after.payment).toMatchObject({ card_border_color: '#112233', card_bg: '#fefefe', radio_color: '#440125', radio_fill: '#8815b2' });
    expect(upgraded.header).toEqual(raw.header);
    expect(upgraded.banner).toEqual(raw.banner);
    expect(upgraded.coupon).toEqual(raw.coupon);
  });
});
