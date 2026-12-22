-- Counting and adding up, for everything or for each group, and working with dates.

-- One row for the whole library.
SELECT
  count(*) AS books,
  count(isbn) AS with_isbn,
  min(published_year) AS oldest,
  max(published_year) AS newest
FROM books;

-- How many books are there in each category?
SELECT category, count(*) AS books
FROM books
GROUP BY category
ORDER BY books DESC, category;

-- Which members borrowed more than once? HAVING filters the groups, after counting.
SELECT members.name, count(*) AS loans
FROM loans
JOIN members ON members.id = loans.member_id
GROUP BY members.id
HAVING count(*) > 1
ORDER BY loans DESC, members.name;

-- Fines that are paid, and fines that are still open. FILTER counts only some rows.
SELECT
  sum(amount) AS total,
  COALESCE(sum(amount) FILTER (WHERE paid_at IS NOT NULL), 0) AS paid,
  COALESCE(sum(amount) FILTER (WHERE paid_at IS NULL), 0) AS open
FROM fines;

-- Loans in each month. date_trunc turns every date into the first day of its month.
SELECT to_char(date_trunc('month', borrowed_on), 'YYYY-MM') AS month, count(*) AS loans
FROM loans
GROUP BY date_trunc('month', borrowed_on)
ORDER BY month;

-- A date minus a date gives a number of days. This shows how long finished loans took.
SELECT round(avg(returned_on - borrowed_on), 1) AS average_days, max(returned_on - borrowed_on) AS longest
FROM loans
WHERE returned_on IS NOT NULL;

-- How long have the members been with us?
SELECT name, joined_on, age(CURRENT_DATE, joined_on)::text AS member_for
FROM members
ORDER BY joined_on;

-- The same moment on two clocks. In UTC, the new day begins 6 hours later than in Dhaka.
SELECT
  to_char(now() AT TIME ZONE 'UTC', 'YYYY-MM-DD HH24:MI') AS in_utc,
  to_char(now() AT TIME ZONE 'Asia/Dhaka', 'YYYY-MM-DD HH24:MI') AS in_dhaka;
