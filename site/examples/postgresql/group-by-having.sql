SELECT category, count(*) AS books, min(published_year) AS oldest
FROM books
GROUP BY category
ORDER BY books DESC, category;

-- WHERE filters rows, HAVING filters groups
SELECT category, count(*) AS books
FROM books
WHERE published_year IS NOT NULL
GROUP BY category
HAVING count(*) > 1;

SELECT count(*) AS members, count(email) AS with_email FROM members;
