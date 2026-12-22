-- Putting rows from several tables together.

-- INNER JOIN: books with their authors. A book without an author is missing.
SELECT books.title, authors.name AS author
FROM books
JOIN book_authors ON book_authors.book_id = books.id
JOIN authors ON authors.id = book_authors.author_id
ORDER BY books.title, authors.name;

-- LEFT JOIN: every book, even without a copy. count(copies.id) doesn't count the empty side.
SELECT books.title, count(copies.id) AS copies
FROM books
LEFT JOIN copies ON copies.book_id = books.id
GROUP BY books.id
ORDER BY copies DESC, books.title;

-- Which members never borrowed a book? Keep only the rows that found no partner.
SELECT members.name
FROM members
LEFT JOIN loans ON loans.member_id = members.id
WHERE loans.id IS NULL;

-- RIGHT JOIN is a LEFT JOIN seen from the other side: every author, even without a book.
SELECT authors.name AS author, count(book_authors.book_id) AS books
FROM book_authors
RIGHT JOIN authors ON authors.id = book_authors.author_id
GROUP BY authors.id
ORDER BY books, authors.name
LIMIT 3;

-- FULL JOIN: keeps both sides. It finds books without an author and authors without a book.
SELECT books.title, authors.name AS author
FROM books
FULL JOIN book_authors ON book_authors.book_id = books.id
FULL JOIN authors ON authors.id = book_authors.author_id
WHERE books.id IS NULL OR authors.id IS NULL;

-- CROSS JOIN: every combination. Here it shows the zeros that GROUP BY alone would leave out.
SELECT members.name, types.category, count(loans.id) AS loans
FROM members
CROSS JOIN (SELECT DISTINCT category FROM books WHERE category IN ('Novel', 'Technology')) AS types
LEFT JOIN books ON books.category = types.category
LEFT JOIN copies ON copies.book_id = books.id
LEFT JOIN loans ON loans.copy_id = copies.id AND loans.member_id = members.id
GROUP BY members.id, types.category
ORDER BY members.name, types.category;

-- A table can join itself: other books in the same category as Gitanjali.
SELECT other.title
FROM books
JOIN books AS other ON other.category = books.category AND other.id <> books.id
WHERE books.title = 'Gitanjali';
