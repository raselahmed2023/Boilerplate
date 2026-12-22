-- Queries inside other queries.

-- One value: books that are older than the average.
SELECT title, published_year
FROM books
WHERE published_year < (SELECT avg(published_year) FROM books)
ORDER BY published_year;

-- A list: members who have borrowed a technology book.
SELECT name
FROM members
WHERE id IN (
  SELECT loans.member_id
  FROM loans
  JOIN copies ON copies.id = loans.copy_id
  JOIN books ON books.id = copies.book_id
  WHERE books.category = 'Technology'
)
ORDER BY name;

-- Yes or no: copies that you could borrow now.
SELECT copies.code, books.title
FROM copies
JOIN books ON books.id = copies.book_id
WHERE copies.condition <> 'lost'
  AND NOT EXISTS (
    SELECT 1 FROM loans WHERE loans.copy_id = copies.id AND loans.returned_on IS NULL
  )
ORDER BY copies.code;

-- In SELECT: the last loan of each member. It runs once for every row.
SELECT
  name,
  (SELECT max(borrowed_on) FROM loans WHERE loans.member_id = members.id) AS last_loan
FROM members
ORDER BY last_loan DESC NULLS LAST;

-- In FROM: a subquery can stand in for a table.
SELECT max(loans) AS most, round(avg(loans), 1) AS average
FROM (SELECT count(*) AS loans FROM loans GROUP BY member_id) AS per_member;

-- WITH gives each step a name, so a long query reads from top to bottom.
WITH late AS (
  SELECT member_id, returned_on - due_on AS days
  FROM loans
  WHERE returned_on > due_on
),
totals AS (
  SELECT member_id, count(*) AS times, sum(days) AS days
  FROM late
  GROUP BY member_id
)
SELECT members.name, totals.times, totals.days
FROM totals
JOIN members ON members.id = totals.member_id
ORDER BY totals.days DESC, members.name;
