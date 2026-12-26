-- A composite key: the pair can appear only once
SELECT book_id, author_id FROM book_authors ORDER BY book_id, author_id LIMIT 4;

-- A foreign key: copies.book_id has to exist in books.id
INSERT INTO copies (code, book_id) VALUES ('C-100', 1);
SELECT code, book_id FROM copies WHERE code = 'C-100';

-- There is no book 999, so PostgreSQL refuses this
INSERT INTO copies (code, book_id) VALUES ('C-101', 999);
