SELECT
  0.1::real + 0.2::real   AS inexact,
  0.1::numeric + 0.2      AS exact,
  DATE '2026-12-26' + 14  AS due_on,
  '{"colour": "red"}'::jsonb ->> 'colour' AS colour;

-- Try it: a value that doesn't fit is refused
-- SELECT 'soon'::date;
