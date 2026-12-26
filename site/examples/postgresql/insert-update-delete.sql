INSERT INTO members (name, phone)
VALUES ('Sadia Rahman', '01000000005')
RETURNING id, name, joined_on;

UPDATE members
SET email = 'sadia@example.com'
WHERE phone = '01000000005'
RETURNING name, email;

DELETE FROM members WHERE phone = '01000000005';

SELECT count(*) AS members FROM members;
