-- After IN: a list
SELECT title FROM books
WHERE id IN (SELECT book_id FROM copies WHERE condition = 'lost');

-- After NOT EXISTS: is there any row at all?
SELECT title FROM books
WHERE NOT EXISTS (SELECT 1 FROM copies WHERE copies.book_id = books.id);

-- WITH gives a subquery a name
WITH loans_per_member AS (
  SELECT member_id, count(*) AS loans FROM loans GROUP BY member_id
)
SELECT members.name, loans
FROM loans_per_member
JOIN members ON members.id = member_id
WHERE loans > (SELECT avg(loans) FROM loans_per_member)
ORDER BY loans DESC;
