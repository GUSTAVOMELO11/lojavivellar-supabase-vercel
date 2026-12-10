-- Private intake. Only the server service role can access drafts or invoke the transitions.
CREATE TABLE public.product_review_submissions (
 id uuid PRIMARY KEY,
 store_id uuid NOT NULL REFERENCES public.store_settings(id) ON DELETE CASCADE,
 product_id uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
 status text NOT NULL DEFAULT 'uploading' CHECK (status IN ('uploading','pending','approved','rejected')),
 name text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 2 AND 80),
 email text CHECK (email IS NULL OR char_length(email) BETWEEN 3 AND 254),
 title text NOT NULL DEFAULT '' CHECK (char_length(title) <= 120),
 body text NOT NULL CHECK (char_length(btrim(body)) BETWEEN 3 AND 2000),
 rating smallint NOT NULL CHECK (rating BETWEEN 1 AND 5),
 image_path text,
 image_mime text CHECK (image_mime IN ('image/jpeg','image/png','image/webp')),
 photo_url text,
 payload_hash text NOT NULL CHECK (payload_hash ~ '^[0-9a-f]{64}$'),
 fingerprint text NOT NULL CHECK (fingerprint ~ '^[0-9a-f]{64}$'),
 created_at timestamptz NOT NULL DEFAULT now(),
 moderated_at timestamptz,
 moderated_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
 moderation_note text NOT NULL DEFAULT '' CHECK (char_length(moderation_note) <= 500),
 CONSTRAINT product_review_submissions_vivellar CHECK (store_id = '55c8c869-b2dd-4320-b9c7-89640f5ff8e1'::uuid),
 CONSTRAINT product_review_submissions_image CHECK ((image_path IS NULL) = (image_mime IS NULL) AND (image_path IS NULL) = (photo_url IS NULL))
);
CREATE INDEX product_review_submissions_queue ON public.product_review_submissions(store_id,status,created_at DESC,id);
CREATE INDEX product_review_submissions_product ON public.product_review_submissions(store_id,product_id,status,created_at DESC,id);
CREATE INDEX product_review_submissions_product_fk ON public.product_review_submissions(product_id);
CREATE INDEX product_review_submissions_moderator_fk ON public.product_review_submissions(moderated_by) WHERE moderated_by IS NOT NULL;
ALTER TABLE public.product_review_submissions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.product_review_submissions FROM PUBLIC,anon,authenticated;
GRANT SELECT,INSERT,UPDATE,DELETE ON public.product_review_submissions TO service_role;

CREATE TABLE public.product_review_submission_limits (
 store_id uuid NOT NULL REFERENCES public.store_settings(id) ON DELETE CASCADE,
 fingerprint text NOT NULL,
 hour_bucket timestamptz NOT NULL,
 used integer NOT NULL CHECK (used > 0),
 PRIMARY KEY(store_id,fingerprint,hour_bucket)
);
CREATE INDEX product_review_submission_limits_expiry ON public.product_review_submission_limits(store_id,hour_bucket);
ALTER TABLE public.product_review_submission_limits ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.product_review_submission_limits FROM PUBLIC,anon,authenticated;
GRANT SELECT,INSERT,UPDATE,DELETE ON public.product_review_submission_limits TO service_role;

INSERT INTO storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
VALUES ('product-review-submissions','product-review-submissions',false,2097152,ARRAY['image/jpeg','image/png','image/webp'])
ON CONFLICT(id) DO NOTHING;
DO $$ BEGIN
 IF NOT EXISTS(SELECT 1 FROM storage.buckets WHERE id='product-review-submissions' AND public=false AND file_size_limit=2097152) THEN
  RAISE EXCEPTION 'Review bucket configuration mismatch';
 END IF;
END $$;

CREATE FUNCTION public.reserve_product_review_submission(
 p_id uuid,p_store_id uuid,p_product_id uuid,p_name text,p_email text,p_title text,p_body text,p_rating integer,
 p_payload_hash text,p_fingerprint text,p_image_mime text DEFAULT NULL
) RETURNS jsonb LANGUAGE plpgsql SECURITY INVOKER SET search_path=public,pg_temp AS $$
DECLARE s public.product_review_submissions%ROWTYPE; ext text; reserved integer; bucket timestamptz := date_trunc('hour',now());
BEGIN
 IF p_store_id <> '55c8c869-b2dd-4320-b9c7-89640f5ff8e1'::uuid THEN RAISE EXCEPTION 'review_scope_invalid'; END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended('product-review:'||p_id::text,0));
 SELECT * INTO s FROM public.product_review_submissions WHERE id=p_id;
 IF FOUND THEN
  IF s.store_id<>p_store_id OR s.product_id<>p_product_id OR s.payload_hash<>p_payload_hash THEN RAISE EXCEPTION 'review_request_conflict'; END IF;
  RETURN jsonb_build_object('status',s.status,'image_path',s.image_path);
 END IF;
 IF NOT EXISTS(SELECT 1 FROM public.products p JOIN public.store_settings st ON st.id=p.store_id
  WHERE p.id=p_product_id AND p.store_id=p_store_id AND p.active AND st.active AND coalesce(p.catalog->>'status','active')='active') THEN
  RAISE EXCEPTION 'review_product_unavailable';
 END IF;
 IF p_fingerprint !~ '^[0-9a-f]{64}$' OR p_payload_hash !~ '^[0-9a-f]{64}$' THEN RAISE EXCEPTION 'review_payload_invalid'; END IF;
 DELETE FROM public.product_review_submission_limits WHERE store_id=p_store_id AND hour_bucket < now()-interval '48 hours';
 INSERT INTO public.product_review_submission_limits AS q(store_id,fingerprint,hour_bucket,used) VALUES(p_store_id,p_fingerprint,bucket,1)
 ON CONFLICT(store_id,fingerprint,hour_bucket) DO UPDATE SET used=q.used+1 WHERE q.used<5 RETURNING used INTO reserved;
 IF reserved IS NULL THEN RAISE EXCEPTION 'review_rate_limited'; END IF;
 reserved := NULL;
 INSERT INTO public.product_review_submission_limits AS q(store_id,fingerprint,hour_bucket,used) VALUES(p_store_id,'store',bucket,1)
 ON CONFLICT(store_id,fingerprint,hour_bucket) DO UPDATE SET used=q.used+1 WHERE q.used<500 RETURNING used INTO reserved;
 IF reserved IS NULL THEN RAISE EXCEPTION 'review_rate_limited'; END IF;
 IF p_image_mime IS NOT NULL THEN
  ext := CASE p_image_mime WHEN 'image/jpeg' THEN 'jpg' WHEN 'image/png' THEN 'png' WHEN 'image/webp' THEN 'webp' END;
  IF ext IS NULL THEN RAISE EXCEPTION 'review_image_invalid'; END IF;
 END IF;
 INSERT INTO public.product_review_submissions(id,store_id,product_id,name,email,title,body,rating,payload_hash,fingerprint,image_mime,image_path,photo_url)
 VALUES(p_id,p_store_id,p_product_id,p_name,p_email,p_title,p_body,p_rating,p_payload_hash,p_fingerprint,p_image_mime,
  CASE WHEN ext IS NULL THEN NULL ELSE p_store_id::text||'/'||p_product_id::text||'/'||p_id::text||'.'||ext END,
  CASE WHEN ext IS NULL THEN NULL ELSE '/api/public/reviews/media/'||p_id::text||'.'||ext END)
 RETURNING * INTO s;
 RETURN jsonb_build_object('status',s.status,'image_path',s.image_path);
END $$;
REVOKE ALL ON FUNCTION public.reserve_product_review_submission(uuid,uuid,uuid,text,text,text,text,integer,text,text,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.reserve_product_review_submission(uuid,uuid,uuid,text,text,text,text,integer,text,text,text) TO service_role;

CREATE FUNCTION public.complete_product_review_submission(p_id uuid,p_store_id uuid,p_payload_hash text)
RETURNS boolean LANGUAGE plpgsql SECURITY INVOKER SET search_path=public,pg_temp AS $$
DECLARE s public.product_review_submissions%ROWTYPE;
BEGIN
 SELECT * INTO s FROM public.product_review_submissions WHERE id=p_id AND store_id=p_store_id FOR UPDATE;
 IF NOT FOUND OR s.payload_hash<>p_payload_hash THEN RAISE EXCEPTION 'review_request_conflict'; END IF;
 IF s.status<>'uploading' THEN RETURN true; END IF;
 IF NOT EXISTS(SELECT 1 FROM public.products p JOIN public.store_settings st ON st.id=p.store_id WHERE p.id=s.product_id AND p.store_id=s.store_id AND p.active AND st.active AND coalesce(p.catalog->>'status','active')='active') THEN RAISE EXCEPTION 'review_product_unavailable'; END IF;
 IF s.image_path IS NOT NULL AND NOT EXISTS(SELECT 1 FROM storage.objects WHERE bucket_id='product-review-submissions' AND name=s.image_path) THEN RAISE EXCEPTION 'review_image_missing'; END IF;
 UPDATE public.product_review_submissions SET status='pending' WHERE id=s.id;
 RETURN true;
END $$;
REVOKE ALL ON FUNCTION public.complete_product_review_submission(uuid,uuid,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.complete_product_review_submission(uuid,uuid,text) TO service_role;

CREATE FUNCTION public.moderate_product_review_submission(p_id uuid,p_store_id uuid,p_decision text,p_moderator uuid,p_note text DEFAULT '')
RETURNS jsonb LANGUAGE plpgsql SECURITY INVOKER SET search_path=public,pg_temp AS $$
DECLARE s public.product_review_submissions%ROWTYPE; existing jsonb; review jsonb;
BEGIN
 IF p_decision NOT IN('approved','rejected') OR p_moderator IS NULL OR NOT EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=p_moderator AND role='admin') THEN RAISE EXCEPTION 'review_moderation_denied'; END IF;
 SELECT * INTO s FROM public.product_review_submissions WHERE id=p_id AND store_id=p_store_id FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'review_not_found'; END IF;
 IF s.status=p_decision THEN RETURN jsonb_build_object('status',s.status,'changed',false); END IF;
 IF s.status<>'pending' THEN RAISE EXCEPTION 'review_already_moderated'; END IF;
 IF p_decision='approved' THEN
  SELECT p.reviews INTO existing FROM public.products p JOIN public.store_settings st ON st.id=p.store_id WHERE p.id=s.product_id AND p.store_id=s.store_id AND p.active AND st.active AND coalesce(p.catalog->>'status','active')='active' FOR UPDATE OF p;
  IF NOT FOUND OR jsonb_typeof(coalesce(existing,'[]'::jsonb))<>'array' THEN RAISE EXCEPTION 'review_product_unavailable'; END IF;
  existing := coalesce(existing,'[]'::jsonb);
  IF jsonb_array_length(existing)>=1000 THEN RAISE EXCEPTION 'review_catalog_limit'; END IF;
  review := jsonb_build_object('name',s.name,'rating',s.rating,'date',to_char(s.created_at AT TIME ZONE 'America/Fortaleza','DD/MM/YYYY'),
   'text',CASE WHEN s.title='' THEN s.body ELSE s.title||E'\n\n'||s.body END,'confirmed',false,
   'photos',CASE WHEN s.photo_url IS NULL THEN '[]'::jsonb ELSE jsonb_build_array(s.photo_url) END);
  UPDATE public.products SET reviews=jsonb_build_array(review)||existing WHERE id=s.product_id AND store_id=s.store_id;
 END IF;
 UPDATE public.product_review_submissions SET status=p_decision,moderated_at=now(),moderated_by=p_moderator,moderation_note=left(coalesce(p_note,''),500) WHERE id=s.id;
 RETURN jsonb_build_object('status',p_decision,'changed',true);
END $$;
REVOKE ALL ON FUNCTION public.moderate_product_review_submission(uuid,uuid,text,uuid,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.moderate_product_review_submission(uuid,uuid,text,uuid,text) TO service_role;

CREATE FUNCTION public.approved_product_review_media(p_id uuid)
RETURNS TABLE(image_path text,image_mime text) LANGUAGE sql STABLE SECURITY INVOKER SET search_path=public,pg_temp AS $$
 SELECT q.image_path,q.image_mime FROM public.product_review_submissions q
 JOIN public.products p ON p.id=q.product_id AND p.store_id=q.store_id JOIN public.store_settings st ON st.id=q.store_id
 WHERE q.id=p_id AND q.status='approved' AND q.image_path IS NOT NULL AND p.active AND st.active AND coalesce(p.catalog->>'status','active')='active'
 AND EXISTS(SELECT 1 FROM jsonb_array_elements(CASE WHEN jsonb_typeof(p.reviews)='array' THEN p.reviews ELSE '[]'::jsonb END) r
  WHERE coalesce(r->>'hidden','false')<>'true' AND coalesce(r->'photos','[]'::jsonb) @> jsonb_build_array(q.photo_url));
$$;
REVOKE ALL ON FUNCTION public.approved_product_review_media(uuid) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.approved_product_review_media(uuid) TO service_role;
