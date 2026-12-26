-- One table, some of its columns, and one row for each book
SELECT id, title, category FROM books ORDER BY id;

-- copies.book_id says which book a copy belongs to
SELECT code, book_id, condition FROM copies ORDER BY code LIMIT 4;
