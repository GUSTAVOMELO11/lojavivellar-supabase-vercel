/** Public service address only. Credentials never belong in this module. */
export const MAGNUS_API_ENDPOINT = 'https://wzxfbejykayahnfdkdbl.supabase.co/functions/v1/api-external';
export const MAGNUS_DOCUMENTATION_URL = 'https://magnusfrete.net/documentacao';

export function magnusActivationDate(current: { enabled: boolean; api_token: string | null; activated_at?: string | null } | null, enabled: boolean, token: string | null, now: string): string | null {
  if (!enabled) return current?.activated_at ?? null;
  return !current?.enabled || !current.activated_at || current.api_token !== token ? now : current.activated_at;
}
