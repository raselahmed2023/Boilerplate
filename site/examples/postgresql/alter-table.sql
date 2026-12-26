ALTER TABLE books ADD COLUMN pages integer CHECK (pages > 0);
ALTER TABLE books RENAME COLUMN published_year TO year;

UPDATE books SET pages = 272 WHERE title = 'The C Programming Language';
SELECT title, year, pages FROM books ORDER BY id LIMIT 3;

-- The rows stay when you remove a column
ALTER TABLE books DROP COLUMN pages;
SELECT count(*) AS books FROM books;
