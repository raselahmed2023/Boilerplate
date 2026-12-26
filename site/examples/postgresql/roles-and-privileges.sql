CREATE ROLE visitor;
GRANT SELECT ON books TO visitor;

-- Work with the rights of the new role
SET ROLE visitor;
SELECT title FROM books ORDER BY title LIMIT 2;

-- Nobody gave it the right to see phone numbers
SELECT name, phone FROM members;
