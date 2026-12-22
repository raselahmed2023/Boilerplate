-- Sample books, members and loans. The dates count back from today.

INSERT INTO authors (name) VALUES
  ('Brian Kernighan'),
  ('Dennis Ritchie'),
  ('Andrew Hunt'),
  ('David Thomas'),
  ('Jahanara Imam'),
  ('Zahir Raihan'),
  ('Rabindranath Tagore'),
  ('Kazi Nazrul Islam'),
  ('Humayun Ahmed'),
  ('Selina Hossain');

INSERT INTO books (title, category, published_year, isbn) VALUES
  ('The C Programming Language', 'Technology', 1988, '9780131103627'),
  ('The Pragmatic Programmer', 'Technology', 2019, '9780135957059'),
  ('Ekattorer Dinguli', 'History', 1986, NULL),
  ('Hajar Bachhar Dhare', 'Novel', 1964, NULL),
  ('Nondito Noroke', 'Novel', 1972, NULL),
  ('Gitanjali', 'Poetry', 1910, NULL),
  ('Agnibina', 'Poetry', 1922, NULL),
  ('English-Bangla Dictionary', 'Reference', NULL, NULL);

-- Finds the ids by name, so that no id has to be typed by hand.
INSERT INTO book_authors (book_id, author_id)
SELECT books.id, authors.id
FROM (VALUES
  ('The C Programming Language', 'Brian Kernighan'),
  ('The C Programming Language', 'Dennis Ritchie'),
  ('The Pragmatic Programmer', 'Andrew Hunt'),
  ('The Pragmatic Programmer', 'David Thomas'),
  ('Ekattorer Dinguli', 'Jahanara Imam'),
  ('Hajar Bachhar Dhare', 'Zahir Raihan'),
  ('Nondito Noroke', 'Humayun Ahmed'),
  ('Gitanjali', 'Rabindranath Tagore'),
  ('Agnibina', 'Kazi Nazrul Islam')
) AS pair (title, author)
JOIN books ON books.title = pair.title
JOIN authors ON authors.name = pair.author;

INSERT INTO copies (code, book_id, condition)
SELECT item.code, books.id, item.condition
FROM (VALUES
  ('C-001', 'The C Programming Language', 'good'),
  ('C-002', 'The C Programming Language', 'worn'),
  ('C-003', 'The Pragmatic Programmer', 'good'),
  ('C-004', 'Ekattorer Dinguli', 'good'),
  ('C-005', 'Ekattorer Dinguli', 'good'),
  ('C-006', 'Hajar Bachhar Dhare', 'good'),
  ('C-007', 'Nondito Noroke', 'good'),
  ('C-008', 'Gitanjali', 'good'),
  ('C-009', 'Agnibina', 'lost')
) AS item (code, title, condition)
JOIN books ON books.title = item.title;

INSERT INTO members (name, phone, email, joined_on) VALUES
  ('Nusrat Jahan', '01000000001', 'nusrat@example.com', CURRENT_DATE - 400),
  ('Tanvir Hasan', '01000000002', 'tanvir@example.com', CURRENT_DATE - 210),
  ('Mim Akter', '01000000003', NULL, CURRENT_DATE - 95),
  ('Rafi Islam', '01000000004', 'rafi@example.com', CURRENT_DATE - 10);

INSERT INTO loans (copy_id, member_id, borrowed_on, due_on, returned_on)
SELECT
  copies.id,
  members.id,
  CURRENT_DATE - loan.days_ago,
  CURRENT_DATE - loan.days_ago + 14,
  CURRENT_DATE - loan.returned_days_ago
FROM (VALUES
  ('C-008', 'Mim Akter', 90, 70),
  ('C-001', 'Nusrat Jahan', 60, 50),
  ('C-001', 'Tanvir Hasan', 45, 23),
  ('C-004', 'Nusrat Jahan', 40, 30),
  ('C-004', 'Mim Akter', 28, 14),
  ('C-006', 'Nusrat Jahan', 20, NULL),
  ('C-001', 'Mim Akter', 5, NULL),
  ('C-007', 'Tanvir Hasan', 3, NULL)
) AS loan (code, member, days_ago, returned_days_ago)
JOIN copies ON copies.code = loan.code
JOIN members ON members.name = loan.member;

-- The trigger runs only when a loan changes. These were late before they were added.
INSERT INTO fines (loan_id, amount)
SELECT id, late_fee(due_on, returned_on)
FROM loans
WHERE returned_on > due_on;

-- Mim has paid. Tanvir hasn't.
UPDATE fines
SET paid_at = now() - interval '69 days'
FROM loans
JOIN members ON members.id = loans.member_id
WHERE loans.id = fines.loan_id AND members.name = 'Mim Akter';
