-- Read-only, active Vivellar storefront review windows. No data, permissions on tables, or RLS changes.
CREATE OR REPLACE FUNCTION public.vivellar_review_window(p public.products)
RETURNS jsonb LANGUAGE sql STABLE SECURITY INVOKER SET search_path = ''
AS $$
  WITH entries AS MATERIALIZED (
    SELECT x.review, x.ord,
      x.review->'hidden' = 'true'::jsonb AS hidden,
      x.review->'pinned' = 'true'::jsonb AS pinned,
      CASE WHEN jsonb_typeof(x.review->'rating') = 'number' THEN
        CASE WHEN (x.review->>'rating')::numeric BETWEEN 1 AND 5
          THEN (x.review->>'rating')::double precision END
      END AS rating
    FROM pg_catalog.jsonb_array_elements(
      CASE WHEN p.store_id = '55c8c869-b2dd-4320-b9c7-89640f5ff8e1'::uuid
        AND p.active THEN p.reviews
        ELSE '[]'::jsonb END
    ) WITH ORDINALITY AS x(review, ord)
    WHERE x.review <> 'null'::jsonb
  ), visible AS MATERIALIZED (
    SELECT * FROM entries WHERE hidden IS NOT TRUE
  )
  SELECT CASE WHEN NOT COALESCE(p.store_id = '55c8c869-b2dd-4320-b9c7-89640f5ff8e1'::uuid
    AND p.active, false) THEN NULL
    WHEN EXISTS (SELECT FROM entries WHERE
      jsonb_typeof(review) <> 'object'
      OR COALESCE(jsonb_typeof(review->'hidden'), 'null') NOT IN ('boolean', 'null')
      OR COALESCE(jsonb_typeof(review->'pinned'), 'null') NOT IN ('boolean', 'null')
      OR (hidden IS NOT TRUE AND rating IS NULL))
    THEN NULL ELSE jsonb_build_object(
      'reviews', COALESCE((SELECT jsonb_agg(slice.review ORDER BY COALESCE(slice.pinned, false) DESC, slice.ord)
        FROM (SELECT review, pinned, ord FROM visible ORDER BY COALESCE(pinned, false) DESC, ord LIMIT 8) AS slice), '[]'::jsonb),
      'reviews_meta', (SELECT jsonb_build_object(
        'total', count(*), 'rated', count(rating),
        'avg', COALESCE(avg(rating ORDER BY COALESCE(pinned, false) DESC, ord), 0),
        'dist', jsonb_build_array(
          count(*) FILTER (WHERE floor(rating + 0.5) = 1),
          count(*) FILTER (WHERE floor(rating + 0.5) = 2),
          count(*) FILTER (WHERE floor(rating + 0.5) = 3),
          count(*) FILTER (WHERE floor(rating + 0.5) = 4),
          count(*) FILTER (WHERE floor(rating + 0.5) = 5)))
        FROM visible)
    ) END
$$;
--> statement-breakpoint
CREATE OR REPLACE FUNCTION public.vivellar_review_page(p_slug text, p_offset integer, p_limit integer, p_sort text, p_filter text)
RETURNS jsonb LANGUAGE sql STABLE SECURITY INVOKER SET search_path = ''
AS $$
  WITH target AS MATERIALIZED (
    SELECT reviews FROM public.products WHERE slug = p_slug AND active
      AND store_id = '55c8c869-b2dd-4320-b9c7-89640f5ff8e1'::uuid
      AND p_offset >= 0 AND p_limit BETWEEN 1 AND 20
      AND p_sort IN ('default', 'rating', 'media') AND p_filter IN ('all', 'media', '1', '2', '3', '4', '5')
  ), entries AS MATERIALIZED (
    SELECT x.review, x.ord, x.review->'hidden' = 'true'::jsonb AS hidden,
      COALESCE(x.review->'pinned' = 'true'::jsonb, false) AS pinned,
      CASE WHEN jsonb_typeof(x.review->'rating') = 'number' THEN
        CASE WHEN (x.review->>'rating')::numeric BETWEEN 1 AND 5
          THEN (x.review->>'rating')::double precision END
      END AS rating,
      CASE WHEN p_sort = 'media' OR p_filter = 'media' THEN
        jsonb_path_exists(x.review, '$.photos[*] ? (@.type() == "string" && @ != "")')
        OR jsonb_path_exists(x.review, '$.videos[*] ? (@.type() == "string" && @ != "")')
      ELSE false END AS has_media
    FROM target, pg_catalog.jsonb_array_elements(target.reviews) WITH ORDINALITY AS x(review, ord)
    WHERE x.review <> 'null'::jsonb
  ), selected AS MATERIALIZED (
    SELECT review, ord, pinned,
      CASE p_sort WHEN 'rating' THEN rating WHEN 'media' THEN has_media::integer ELSE 0 END AS ranking
    FROM entries WHERE hidden IS NOT TRUE AND CASE p_filter
      WHEN 'all' THEN true WHEN 'media' THEN has_media ELSE floor(rating + 0.5)::text = p_filter END
  )
  SELECT CASE WHEN NOT EXISTS (SELECT FROM target) THEN NULL
    WHEN EXISTS (SELECT FROM entries WHERE
      jsonb_typeof(review) <> 'object'
      OR COALESCE(jsonb_typeof(review->'hidden'), 'null') NOT IN ('boolean', 'null')
      OR COALESCE(jsonb_typeof(review->'pinned'), 'null') NOT IN ('boolean', 'null')
      OR (hidden IS NOT TRUE AND rating IS NULL)
      OR ((p_sort = 'media' OR p_filter = 'media') AND hidden IS NOT TRUE AND (
        COALESCE(jsonb_typeof(review->'photos'), 'null') NOT IN ('array', 'null')
        OR COALESCE(jsonb_typeof(review->'videos'), 'null') NOT IN ('array', 'null')
        OR jsonb_path_exists(review, '$.photos[*] ? (@.type() != "string")')
        OR jsonb_path_exists(review, '$.videos[*] ? (@.type() != "string")')
      )))
    THEN NULL ELSE jsonb_build_object(
      'total', (SELECT count(*) FROM selected),
      'reviews', COALESCE((SELECT jsonb_agg(slice.review ORDER BY slice.pinned DESC, slice.ranking DESC, slice.ord)
        FROM (SELECT * FROM selected ORDER BY pinned DESC, ranking DESC, ord OFFSET GREATEST(p_offset, 0) LIMIT LEAST(GREATEST(p_limit, 1), 20)) AS slice), '[]'::jsonb)
    ) END
$$;
--> statement-breakpoint
REVOKE ALL ON FUNCTION public.vivellar_review_window(public.products), public.vivellar_review_page(text, integer, integer, text, text) FROM PUBLIC;
--> statement-breakpoint
GRANT EXECUTE ON FUNCTION public.vivellar_review_window(public.products), public.vivellar_review_page(text, integer, integer, text, text) TO anon, authenticated, service_role;
--> statement-breakpoint
NOTIFY pgrst, 'reload schema';
