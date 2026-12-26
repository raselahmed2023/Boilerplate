-- GROUP BY gives one row for each category
SELECT category, count(*) AS books
FROM books
GROUP BY category
ORDER BY category;

-- OVER keeps every book and writes the number next to it
SELECT title, category, count(*) OVER (PARTITION BY category) AS in_category
FROM books
ORDER BY category, title;

-- A place for each book. Look at the books with the same number of loans.
SELECT
  title,
  times_borrowed,
  rank() OVER (ORDER BY times_borrowed DESC) AS place
FROM popular_books
ORDER BY place, title;

-- A running total: how many loans were there up to each day?
SELECT borrowed_on, count(*) OVER (ORDER BY borrowed_on) AS loans_so_far
FROM loans
ORDER BY borrowed_on;

-- The oldest book of each category. WHERE needs the number from a WITH.
WITH numbered AS (
  SELECT title, category, published_year,
    row_number() OVER (PARTITION BY category ORDER BY published_year) AS number
  FROM books
)
SELECT category, title, published_year
FROM numbered
WHERE number = 1
ORDER BY published_year;
