SELECT
  DATE '2026-12-26' + 14                 AS due_on,
  DATE '2026-12-26' - DATE '2026-12-16'  AS days,
  DATE '2026-01-31' + interval '1 month' AS next_month;

-- Loans in each month
SELECT date_trunc('month', borrowed_on)::date AS month, count(*) AS loans
FROM loans
GROUP BY month
ORDER BY month;

-- One moment, seen in two places
SELECT now() AS here, now() AT TIME ZONE 'UTC' AS utc;
