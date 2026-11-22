-- Expected today: 3 views, 2 visitors, 1 new, 1 returning.
-- Expected 7/30 days: 4 views, 3 visitors, 2 new, 1 returning.
-- Checks repeat deduplication, IST midnight, exact 7-day boundary, future exclusion.
WITH fixture(event_id,visitor_hash,visited_at) AS (VALUES (1,'returning','2026-10-01 10:00+05:30'::timestamptz),(2,'returning','2026-11-22 10:00+05:30'::timestamptz),(3,'new','2026-11-22 00:00+05:30'::timestamptz),(4,'new','2026-11-22 11:00+05:30'::timestamptz),(5,'week','2026-11-15 12:00+05:30'::timestamptz),(6,'future','2026-11-23 12:00+05:30'::timestamptz)), report_time AS (
 SELECT '2026-11-22 12:00+05:30'::timestamptz AS ends_at
), windows AS (
 SELECT label AS period, starts_at, ends_at
 FROM report_time CROSS JOIN LATERAL (VALUES
  ('Today (IST)', date_trunc('day', ends_at AT TIME ZONE 'Asia/Kolkata') AT TIME ZONE 'Asia/Kolkata'),
  ('Last 7 days', ends_at-interval '7 days'),
  ('Last 30 days', ends_at-interval '30 days')
 ) AS periods(label, starts_at)
), first_seen AS (
 SELECT visitor_hash, min(visited_at) AS first_visit
 FROM fixture, report_time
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
LEFT JOIN fixture v ON v.visited_at >= w.starts_at AND v.visited_at <= w.ends_at
LEFT JOIN first_seen f ON f.visitor_hash = v.visitor_hash
GROUP BY w.period, w.starts_at, w.ends_at
ORDER BY w.starts_at DESC;

