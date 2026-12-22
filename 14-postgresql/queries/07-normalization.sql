-- From one messy spreadsheet to tidy tables, one normal form at a time.
-- The tables are temporary, so they disappear when the file has finished.

-- The library's old spreadsheet: one row for each slip that a member filled in.
CREATE TEMPORARY TABLE sheet (slip integer, member text, phone text, borrowed_on date, copies text);

INSERT INTO sheet VALUES
  (1, 'Nusrat Jahan', '01000000001', '2026-01-04', 'C-001: The C Programming Language; C-006: Hajar Bachhar Dhare'),
  (2, 'Tanvir Hasan', '01000000002', '2026-01-20', 'C-001: The C Programming Language'),
  (3, 'Nusrat Jahan', '01000000009', '2026-02-11', 'C-003: The Pragmatic Programmer');

-- The problem: the phone number is written on every slip, and now there are two. Which one is right?
SELECT member, string_agg(DISTINCT phone, ', ') AS phones
FROM sheet
GROUP BY member
HAVING count(DISTINCT phone) > 1;

-- 1NF, one value in each cell: every copy on a slip gets a row of its own.
CREATE TEMPORARY TABLE first_form AS
SELECT slip, split_part(item, ': ', 1) AS code, split_part(item, ': ', 2) AS title, member, phone, borrowed_on
FROM sheet, string_to_table(copies, '; ') AS item;

-- Now slip and code together are the key. But the titles and names are still repeated.
SELECT * FROM first_form ORDER BY slip, code;

-- 2NF, nothing depends on half of the key. The title depends only on the code, so it moves out.
SELECT DISTINCT code, title FROM first_form ORDER BY code;

-- The member and the date depend only on the slip, so they move out too.
SELECT DISTINCT slip, member, phone, borrowed_on FROM first_form ORDER BY slip;

-- What stays behind is the key itself: which copies were on which slip.
SELECT slip, code FROM first_form ORDER BY slip, code;

-- 3NF, nothing depends on a column that isn't the key. The phone belongs to the member, not to the slip.
-- Each member now has one row and one number: the newest one.
SELECT DISTINCT ON (member) member, phone
FROM sheet
ORDER BY member, borrowed_on DESC;
