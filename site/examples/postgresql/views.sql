CREATE VIEW old_books AS
SELECT title, published_year FROM books WHERE published_year < 1950;

SELECT * FROM old_books ORDER BY published_year;

-- A view stores nothing, so a new book appears at once
INSERT INTO books (title, category, published_year)
VALUES ('Sultana''s Dream', 'Novel', 1905);

SELECT * FROM old_books ORDER BY published_year;
