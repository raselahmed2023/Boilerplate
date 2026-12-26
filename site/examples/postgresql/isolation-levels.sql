-- A stricter level, for one transaction only
BEGIN ISOLATION LEVEL REPEATABLE READ;
SHOW transaction_isolation;
SELECT count(*) AS loans FROM loans;
COMMIT;

-- The level that you get without asking
SHOW transaction_isolation;

-- The editor has one connection, so nobody else changes anything while you read.
-- But you can see the versions of a row, which make these levels possible.
BEGIN;
SELECT ctid, xmin, condition FROM copies WHERE code = 'C-003';

UPDATE copies SET condition = 'worn' WHERE code = 'C-003';

-- A new version in another place (ctid), written by this transaction (xmin)
SELECT ctid, xmin, condition FROM copies WHERE code = 'C-003';
ROLLBACK;

-- The old version was there all the time. Until COMMIT, others would have read this one.
SELECT ctid, xmin, condition FROM copies WHERE code = 'C-003';
