-- Mim has no email address, so she is missing here
SELECT name FROM members WHERE email <> 'rafi@example.com';

SELECT name FROM members WHERE email IS NULL;

SELECT name, COALESCE(email, 'no email') AS email
FROM members
ORDER BY name;

-- NULL = NULL isn't true. It is unknown.
SELECT NULL = NULL AS equal, 5 > NULL AS larger;
