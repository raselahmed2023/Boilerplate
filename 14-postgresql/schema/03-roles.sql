-- Who may do what. A role gets only the rights that its work needs.

-- Roles belong to the whole server, not to one database, so they may exist already.
DO $$
BEGIN
  CREATE ROLE library_desk;
EXCEPTION
  WHEN duplicate_object THEN NULL;
END;
$$;

DO $$
BEGIN
  CREATE ROLE library_reports;
EXCEPTION
  WHEN duplicate_object THEN NULL;
END;
$$;

-- The desk lends books and looks after members. It can't delete anything.
GRANT SELECT ON authors, books, book_authors, copies, members, loans, fines TO library_desk;
GRANT SELECT ON open_loans, popular_books TO library_desk;
GRANT INSERT, UPDATE ON members, loans TO library_desk;
-- It can mark a fine as paid, but it can't change the amount.
GRANT INSERT, UPDATE (paid_at) ON fines TO library_desk;

-- The yearly report needs no names or phone numbers.
GRANT SELECT ON popular_books TO library_reports;
