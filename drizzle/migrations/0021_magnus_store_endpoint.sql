-- Nullable fields preserve legacy stores and do not rewrite existing credentials.
ALTER TABLE public.store_magnus_settings
  ADD COLUMN api_endpoint text,
  ADD COLUMN activated_at timestamptz;

COMMENT ON COLUMN public.store_magnus_settings.api_endpoint IS 'Server-side destination for this store; never contains the token.';
COMMENT ON COLUMN public.store_magnus_settings.activated_at IS 'Automatic delivery starts with payments confirmed from this activation onward; null preserves legacy behaviour.';
