-- Changing data. ROLLBACK at the end undoes everything, so you can run this file again.

BEGIN;

-- Add two members. RETURNING shows the values that PostgreSQL filled in.
INSERT INTO members (name, phone) VALUES
  ('Farhan Kabir', '01000000011'),
  ('Sadia Rahman', '01000000012')
RETURNING id, name, joined_on;

-- Add Rafi again: the phone number is known already, so only the email changes.
INSERT INTO members (name, phone, email)
VALUES ('Rafi Islam', '01000000004', 'rafi.islam@example.com')
ON CONFLICT (phone) DO UPDATE SET email = EXCLUDED.email
RETURNING id, name, email;

-- One copy came back from the binder. WHERE decides which rows change.
UPDATE copies
SET condition = 'good'
WHERE code = 'C-002'
RETURNING code, condition;

-- Give every open loan of Nusrat one more week.
UPDATE loans
SET due_on = due_on + 7
FROM members
WHERE members.id = loans.member_id AND members.name = 'Nusrat Jahan' AND loans.returned_on IS NULL
RETURNING loans.id, loans.due_on;

-- Sadia doesn't want to join after all.
DELETE FROM members
WHERE phone = '01000000012'
RETURNING name;

-- Inside the transaction, the changes are visible.
SELECT name, email FROM members ORDER BY id;

ROLLBACK;

-- After ROLLBACK, everything is as it was.
SELECT name, email FROM members ORDER BY id;
