-- Private, read-only owner report. Run in Supabase SQL Editor.
-- "New" means first seen in RETAINED records during the selected period.
-- Visits are retained for 90 days, so this cannot establish first-ever visits.
-- Browser resets, multiple devices, blocked tracking and test visits affect counts.
-- New and returning are disjoint: repeat visits by a new browser remain "new"
-- for this period. No account identity, registration or payment linkage is used.
WITH report_time AS (
 SELECT now() AS ends_at
), windows AS (
 SELECT label AS period, starts_at, ends_at
 FROM report_time CROSS JOIN LATERAL (VALUES
  ('Today (IST)', date_trunc('day', ends_at AT TIME ZONE 'Asia/Kolkata') AT TIME ZONE 'Asia/Kolkata'),
  ('Last 7 days', ends_at-interval '7 days'),
  ('Last 30 days', ends_at-interval '30 days')
 ) AS periods(label, starts_at)
), first_seen AS (
 SELECT visitor_hash, min(visited_at) AS first_visit
 FROM public.anonymous_app_visits, report_time
 WHERE visited_at <= ends_at
 GROUP BY visitor_hash
)
SELECT w.period,
 count(v.event_id) AS app_views,
 count(DISTINCT v.visitor_hash) AS estimated_unique_visitors,
 count(DISTINCT v.visitor_hash) FILTER (WHERE f.first_visit >= w.starts_at) AS new_in_retained_history,
 count(DISTINCT v.visitor_hash) FILTER (WHERE f.first_visit < w.starts_at) AS returning_visitors,
 w.ends_at AT TIME ZONE 'Asia/Kolkata' AS checked_at_ist
FROM windows w
LEFT JOIN public.anonymous_app_visits v ON v.visited_at >= w.starts_at AND v.visited_at <= w.ends_at
LEFT JOIN first_seen f ON f.visitor_hash = v.visitor_hash
GROUP BY w.period, w.starts_at, w.ends_at
ORDER BY w.starts_at DESC;

