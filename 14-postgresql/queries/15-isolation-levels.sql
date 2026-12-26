-- What a transaction sees while others work. This file has one connection only, so nobody else changes anything here.

-- The level that every transaction gets if you don't choose one.
SHOW default_transaction_isolation;

BEGIN;

-- Every row notes the transaction that wrote it (xmin) and has a place in the file (ctid).
SELECT ctid, xmin, condition FROM copies WHERE code = 'C-003';

UPDATE copies SET condition = 'worn' WHERE code = 'C-003';

-- The UPDATE wrote a second version of the row in another place. Other connections still read the first one.
SELECT ctid, xmin, condition FROM copies WHERE code = 'C-003';

ROLLBACK;

-- The first version is still there, with the same place and the same writer.
SELECT ctid, xmin, condition FROM copies WHERE code = 'C-003';

-- A report with several queries: with this level, all of them see the library at the same moment.
BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY;

SELECT count(*) AS open_loans FROM open_loans;

SELECT count(*) AS late_loans FROM open_loans WHERE days_late > 0;

SHOW transaction_isolation;

COMMIT;
