-- What each role may do.

-- Which rights did schema/03-roles.sql hand out?
SELECT
  role,
  has_table_privilege(role, 'loans', 'INSERT') AS lend_a_book,
  has_table_privilege(role, 'loans', 'DELETE') AS delete_a_loan,
  has_table_privilege(role, 'members', 'SELECT') AS read_members,
  has_table_privilege(role, 'popular_books', 'SELECT') AS read_popular_books
FROM (VALUES ('library_desk'), ('library_reports')) AS roles (role);

-- The desk may change one column of fines, but not the other.
SELECT
  has_column_privilege('library_desk', 'fines', 'paid_at', 'UPDATE') AS change_paid_at,
  has_column_privilege('library_desk', 'fines', 'amount', 'UPDATE') AS change_amount;

-- Work as the report role for a moment. The view is allowed, although the tables behind it aren't.
SET ROLE library_reports;

SELECT title, times_borrowed
FROM popular_books
ORDER BY times_borrowed DESC, title
LIMIT 3;

RESET ROLE;

-- Hand out a right and take it back.
GRANT SELECT ON books TO library_reports;

REVOKE SELECT ON books FROM library_reports;
