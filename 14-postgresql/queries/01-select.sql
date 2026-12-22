-- Reading data: choose columns, filter rows, sort them and show one page at a time.

-- Which books does the library know? Newest first, and books without a year at the end.
SELECT title, category, published_year AS year
FROM books
ORDER BY published_year DESC NULLS LAST, title;

-- Novels and poetry from before 1970.
SELECT title, published_year
FROM books
WHERE category IN ('Novel', 'Poetry') AND published_year < 1970
ORDER BY published_year;

-- Everything from the seventies and eighties that isn't about technology.
SELECT title, category, published_year
FROM books
WHERE published_year BETWEEN 1970 AND 1989 AND NOT category = 'Technology';

-- Titles with "pro" in them. ILIKE ignores capital letters, and LIKE doesn't.
SELECT title
FROM books
WHERE title ILIKE '%pro%'
ORDER BY title;

-- Which books have no ISBN? Compare with IS NULL, because "= NULL" never matches.
SELECT title
FROM books
WHERE isbn IS NULL
ORDER BY title;

-- COALESCE takes the first value that isn't NULL.
SELECT name, COALESCE(email, 'no email, call ' || phone) AS contact
FROM members
ORDER BY name;

-- Functions work on one value at a time.
SELECT upper(code) AS code, initcap(condition) AS condition, length(code) AS letters
FROM copies
WHERE condition <> 'good';

-- Page 2, with three books on each page.
SELECT title
FROM books
ORDER BY title, id
LIMIT 3 OFFSET 3;
