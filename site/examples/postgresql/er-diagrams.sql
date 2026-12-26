-- books and authors are many-to-many, so a third table joins them
SELECT books.title, authors.name AS author
FROM books
JOIN book_authors ON book_authors.book_id = books.id
JOIN authors ON authors.id = book_authors.author_id
ORDER BY books.title, author;

-- books and copies are one-to-many
SELECT books.title, copies.code
FROM books
JOIN copies ON copies.book_id = books.id
ORDER BY copies.code;
