import { expect, it } from 'vitest';
import { magnusActivationDate } from './magnus-config';
it('preserves the activation cutoff on ordinary saves and renews it on reconnect or credential changes', () => {
  const old='2026-12-01T00:00:00Z', now='2026-12-09T00:00:00Z';
  const current={ enabled: true, api_token: 'fixture', activated_at: old };
  expect(magnusActivationDate(null,true,'fixture',now)).toBe(now);
  expect(magnusActivationDate(current,true,'fixture',now)).toBe(old);
  expect(magnusActivationDate(current,false,'fixture',now)).toBe(old);
  expect(magnusActivationDate({ ...current,enabled:false },true,'fixture',now)).toBe(now);
  expect(magnusActivationDate(current,true,'changed',now)).toBe(now);
});
