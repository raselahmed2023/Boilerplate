-- Views, functions, a procedure and a trigger: rules that live in the database.

-- Every book that is out now, who has it and how many days late it is.
CREATE VIEW open_loans AS
SELECT
  loans.id,
  members.name AS member,
  books.title,
  copies.code,
  loans.due_on,
  GREATEST(CURRENT_DATE - loans.due_on, 0) AS days_late
FROM loans
JOIN members ON members.id = loans.member_id
JOIN copies ON copies.id = loans.copy_id
JOIN books ON books.id = copies.book_id
WHERE loans.returned_on IS NULL;

-- How often each book was borrowed. It names no members.
CREATE VIEW popular_books AS
SELECT books.id, books.title, count(loans.id) AS times_borrowed
FROM books
LEFT JOIN copies ON copies.book_id = books.id
LEFT JOIN loans ON loans.copy_id = copies.id
GROUP BY books.id;

-- 5 taka for each day after the due date.
CREATE FUNCTION late_fee(due_on date, returned_on date) RETURNS integer
LANGUAGE sql IMMUTABLE
RETURN GREATEST(returned_on - due_on, 0) * 5;

-- The library is closed for a holiday: books due on those days are due the day after.
CREATE PROCEDURE close_for_holiday(first_day date, last_day date)
LANGUAGE sql
AS $$
  UPDATE loans
  SET due_on = last_day + 1
  WHERE returned_on IS NULL AND due_on BETWEEN first_day AND last_day;
$$;

-- Runs when a book comes back late, and saves the fine.
CREATE FUNCTION add_late_fine() RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO fines (loan_id, amount)
  VALUES (NEW.id, late_fee(NEW.due_on, NEW.returned_on));
  RETURN NEW;
END;
$$;

CREATE TRIGGER loans_add_late_fine
AFTER UPDATE OF returned_on ON loans
FOR EACH ROW
WHEN (OLD.returned_on IS NULL AND NEW.returned_on > NEW.due_on)
EXECUTE FUNCTION add_late_fine();
