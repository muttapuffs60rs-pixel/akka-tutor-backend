BEGIN;
CREATE TABLE IF NOT EXISTS public.dashboard_admins (
 user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE
);
ALTER TABLE public.dashboard_admins ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.dashboard_admins FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.dashboard_admins TO service_role;

CREATE OR REPLACE FUNCTION public.admin_daily_metrics(days integer DEFAULT 30)
RETURNS TABLE(day date, views bigint, visitors bigint, new_visitors bigint,
 returning_visitors bigint, registrations bigint, paid_subscribers bigint,
 subscription_payments bigint)
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
 IF auth.uid() IS NULL OR NOT EXISTS (
  SELECT 1 FROM public.dashboard_admins a WHERE a.user_id = auth.uid()
 ) THEN RAISE EXCEPTION 'Admin access required' USING ERRCODE = '42501'; END IF;
 IF days IS NULL OR days < 1 OR days > 90 THEN
  RAISE EXCEPTION 'Days must be between 1 and 90' USING ERRCODE = '22023';
 END IF;
 RETURN QUERY
 WITH clock AS (SELECT now() AS stamp, (now() AT TIME ZONE 'Asia/Kolkata')::date AS today),
 dates AS (SELECT c.today-i AS d FROM clock c, generate_series(0,days-1) i),
 first_seen AS (
  SELECT v.visitor_hash, min(v.visited_at) AS first_at
  FROM public.anonymous_app_visits v, clock c WHERE v.visited_at<=c.stamp GROUP BY v.visitor_hash
 ), visits AS (
  SELECT (v.visited_at AT TIME ZONE 'Asia/Kolkata')::date AS d,
   count(*) AS views, count(DISTINCT v.visitor_hash) AS visitors,
   count(DISTINCT v.visitor_hash) FILTER (WHERE (f.first_at AT TIME ZONE 'Asia/Kolkata')::date=(v.visited_at AT TIME ZONE 'Asia/Kolkata')::date) AS new_visitors,
   count(DISTINCT v.visitor_hash) FILTER (WHERE (f.first_at AT TIME ZONE 'Asia/Kolkata')::date<(v.visited_at AT TIME ZONE 'Asia/Kolkata')::date) AS returning_visitors
  FROM public.anonymous_app_visits v JOIN first_seen f USING(visitor_hash), clock c
  WHERE v.visited_at<=c.stamp AND v.visited_at>=((c.today-(days-1))::timestamp AT TIME ZONE 'Asia/Kolkata') GROUP BY 1
 ), signups AS (
  SELECT (u.created_at AT TIME ZONE 'Asia/Kolkata')::date AS d,count(*) AS n
  FROM auth.users u, clock c WHERE u.deleted_at IS NULL AND u.created_at<=c.stamp
   AND u.created_at>=((c.today-(days-1))::timestamp AT TIME ZONE 'Asia/Kolkata') GROUP BY 1
 ), payments AS (
  SELECT (p.created_at AT TIME ZONE 'Asia/Kolkata')::date AS d,
   count(DISTINCT p.user_id) AS users,count(*) AS n
  FROM public.verified_subscription_payments p, clock c
  WHERE p.mode='live' AND p.created_at<=c.stamp
   AND p.created_at>=((c.today-(days-1))::timestamp AT TIME ZONE 'Asia/Kolkata') GROUP BY 1
 )
 SELECT d.d,coalesce(v.views,0),coalesce(v.visitors,0),coalesce(v.new_visitors,0),coalesce(v.returning_visitors,0),
  coalesce(s.n,0),coalesce(p.users,0),coalesce(p.n,0)
 FROM dates d LEFT JOIN visits v ON v.d=d.d LEFT JOIN signups s ON s.d=d.d LEFT JOIN payments p ON p.d=d.d ORDER BY d.d DESC;
END;
$$;
REVOKE ALL ON FUNCTION public.admin_daily_metrics(integer) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.admin_daily_metrics(integer) TO authenticated;
COMMIT;
