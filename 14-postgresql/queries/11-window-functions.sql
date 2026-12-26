-- Totals and rankings that keep every row.

-- With OVER (), sum() adds up all fines, and every fine still has its own row.
SELECT loan_id, amount, sum(amount) OVER () AS all_fines
FROM fines
ORDER BY loan_id;

-- Each member's loans in order: which visit was it, and how many days after the last one?
SELECT
  members.name,
  loans.borrowed_on,
  row_number() OVER per_member AS visit,
  loans.borrowed_on - lag(loans.borrowed_on) OVER per_member AS days_later
FROM loans
JOIN members ON members.id = loans.member_id
WINDOW per_member AS (PARTITION BY loans.member_id ORDER BY loans.borrowed_on)
ORDER BY members.name, visit;

-- Three ways to number the most popular books. They differ when two books are equal.
SELECT
  title,
  times_borrowed,
  row_number() OVER (ORDER BY times_borrowed DESC, title) AS row_number,
  rank() OVER (ORDER BY times_borrowed DESC) AS rank,
  dense_rank() OVER (ORDER BY times_borrowed DESC) AS dense_rank
FROM popular_books
ORDER BY times_borrowed DESC, title;

-- With ORDER BY inside OVER, a total becomes a running total.
SELECT borrowed_on, count(*) OVER (ORDER BY borrowed_on) AS loans_so_far
FROM loans
ORDER BY borrowed_on;

-- WHERE can't use a window function, so give the result a name first. The latest loan of each member:
WITH numbered AS (
  SELECT
    member_id,
    copy_id,
    borrowed_on,
    row_number() OVER (PARTITION BY member_id ORDER BY borrowed_on DESC) AS newest
  FROM loans
)
SELECT members.name, copies.code, numbered.borrowed_on
FROM numbered
JOIN members ON members.id = numbered.member_id
JOIN copies ON copies.id = numbered.copy_id
WHERE numbered.newest = 1
ORDER BY members.name;
