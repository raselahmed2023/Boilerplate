-- book_authors has ON DELETE CASCADE, so its rows go too
SELECT count(*) AS before FROM book_authors;
DELETE FROM books WHERE title = 'English-Bangla Dictionary';
SELECT count(*) AS after FROM book_authors;

-- Members have loans, and the default refuses to delete them
DELETE FROM members WHERE name = 'Mim Akter';
