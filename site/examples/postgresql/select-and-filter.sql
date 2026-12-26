SELECT title, published_year AS year
FROM books
WHERE category IN ('Novel', 'Poetry') AND published_year < 1970
ORDER BY published_year DESC;

-- ILIKE searches without looking at capital letters
SELECT title FROM books WHERE title ILIKE '%pro%';

-- The second page, with three books on each
SELECT id, title FROM books ORDER BY id LIMIT 3 OFFSET 3;
