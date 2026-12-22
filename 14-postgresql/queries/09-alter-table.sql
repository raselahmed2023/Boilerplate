-- Changing a table that already holds data. ROLLBACK undoes even these changes.

BEGIN;

-- A new column. The rows that exist already get the default value.
ALTER TABLE books ADD COLUMN language text NOT NULL DEFAULT 'Bangla';

UPDATE books SET language = 'English' WHERE category = 'Technology';

SELECT language, count(*) AS books FROM books GROUP BY language ORDER BY language;

-- A new rule. PostgreSQL checks every row first and refuses if one breaks it.
ALTER TABLE books ADD CONSTRAINT books_known_language CHECK (language IN ('Bangla', 'English'));

-- From now on, every new book has to name its language.
ALTER TABLE books ALTER COLUMN language DROP DEFAULT;

-- Rename one column, and give another one a larger type.
ALTER TABLE copies RENAME COLUMN condition TO state;
ALTER TABLE books ALTER COLUMN published_year TYPE integer;

-- The columns of books as they are now.
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns
WHERE table_schema = 'public' AND table_name = 'books'
ORDER BY ordinal_position;

-- This deletes the column and everything in it.
ALTER TABLE books DROP COLUMN language;

ROLLBACK;
