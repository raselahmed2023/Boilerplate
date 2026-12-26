BEGIN;
DELETE FROM fines;
SELECT count(*) AS inside FROM fines;
ROLLBACK;

-- Nothing was lost
SELECT count(*) AS after FROM fines;

BEGIN;
UPDATE copies SET condition = 'worn' WHERE code = 'C-003';
COMMIT;
SELECT code, condition FROM copies WHERE code = 'C-003';
