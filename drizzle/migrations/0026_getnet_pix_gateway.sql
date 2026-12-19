-- Add Getnet to the private registry without changing any saved gateway or activation.
ALTER TABLE public.store_payment_settings DROP CONSTRAINT store_payment_provider_valid;
ALTER TABLE public.store_payment_settings ADD CONSTRAINT store_payment_provider_valid CHECK (provider IN ('none','wappi','freepay','pinpay','blackcat','invictuspay','codefy','umbrellapag','westpay','venuspay','pixxblack','medusapay','mercadopago','asaas','laranjinha','crazypay','celestefy','lunarpay','woovi','ironpay','getnet'));
ALTER TABLE public.store_payment_gateways DROP CONSTRAINT store_payment_gateways_provider_check;
ALTER TABLE public.store_payment_gateways ADD CONSTRAINT store_payment_gateways_provider_check CHECK (provider IN ('wappi','freepay','pinpay','blackcat','invictuspay','codefy','umbrellapag','westpay','venuspay','pixxblack','medusapay','mercadopago','asaas','laranjinha','crazypay','celestefy','lunarpay','woovi','ironpay','getnet'));
CREATE OR REPLACE FUNCTION public.gateway_required_keys(p_provider text)
RETURNS text[] LANGUAGE sql IMMUTABLE SET search_path TO 'public' AS $function$
 SELECT CASE p_provider
  WHEN 'getnet' THEN ARRAY['client_id','client_secret','seller_id']
  WHEN 'ironpay' THEN ARRAY['api_token','product_hash','offer_hash']
  WHEN 'woovi' THEN ARRAY['app_id']
  WHEN 'lunarpay' THEN ARRAY['api_key']
  WHEN 'celestefy' THEN ARRAY['api_key']
  WHEN 'crazypay' THEN ARRAY['public_key','secret_key']
  WHEN 'westpay' THEN ARRAY['public_key','secret_key'] WHEN 'wappi' THEN ARRAY['public_key','secret_key'] WHEN 'freepay' THEN ARRAY['public_key','secret_key'] WHEN 'codefy' THEN ARRAY['public_key','secret_key']
  WHEN 'pinpay' THEN ARRAY['secret_key'] WHEN 'mercadopago' THEN ARRAY['access_token']
  WHEN 'venuspay' THEN ARRAY['api_key'] WHEN 'pixxblack' THEN ARRAY['api_key'] WHEN 'medusapay' THEN ARRAY['api_key'] WHEN 'blackcat' THEN ARRAY['api_key'] WHEN 'invictuspay' THEN ARRAY['api_key'] WHEN 'umbrellapag' THEN ARRAY['api_key'] WHEN 'asaas' THEN ARRAY['api_key']
  WHEN 'laranjinha' THEN ARRAY['api_key','webhook_secret']
  ELSE NULL END
$function$;
-- gateway_supports_method delegates to gateway_required_keys; Getnet is Pix-only.

-- Sandbox is for administrative tests only, never for the storefront.
ALTER TABLE public.store_payment_settings ADD CONSTRAINT store_getnet_production_only
  CHECK (provider <> 'getnet' OR environment = 'production');
