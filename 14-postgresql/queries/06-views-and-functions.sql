-- The rules from schema/02-views-and-functions.sql at work. ROLLBACK at the end undoes the changes.

-- A view is a saved query. Read it like a table.
SELECT title, member, due_on, days_late
FROM open_loans
ORDER BY due_on;

-- A function gives back a value: the fee for a book that is a week late.
SELECT late_fee(DATE '2026-03-01', DATE '2026-03-08') AS taka;

-- You can use it in any query. What would each late member pay today?
SELECT member, title, late_fee(due_on, CURRENT_DATE) AS taka
FROM open_loans
WHERE days_late > 0;

BEGIN;

-- The late book comes back. Nothing here mentions a fine.
UPDATE loans
SET returned_on = CURRENT_DATE
FROM copies
WHERE copies.id = loans.copy_id AND copies.code = 'C-006' AND loans.returned_on IS NULL
RETURNING loans.id, loans.due_on, loans.returned_on;

-- The trigger added it.
SELECT members.name, fines.amount, fines.paid_at
FROM fines
JOIN loans ON loans.id = fines.loan_id
JOIN members ON members.id = loans.member_id
ORDER BY loans.returned_on DESC
LIMIT 1;

-- A procedure does something. The library is closed for the next three weeks.
CALL close_for_holiday(CURRENT_DATE, CURRENT_DATE + 20);

-- All books are now due on the first day after the holiday.
SELECT title, due_on
FROM open_loans
ORDER BY title;

ROLLBACK;
