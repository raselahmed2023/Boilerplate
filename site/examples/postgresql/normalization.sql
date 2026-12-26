-- The member's phone number is written on every line
CREATE TEMPORARY TABLE paper_list (member text, phone text, book text);
INSERT INTO paper_list VALUES
  ('Mim', '01000000003', 'Gitanjali'),
  ('Mim', '01000000003', 'Ekattorer Dinguli');

-- Change one line and forget the other: which number is right now?
UPDATE paper_list SET phone = '01999999999' WHERE book = 'Gitanjali';
SELECT * FROM paper_list;

-- In the library's own tables, the number has one place
SELECT members.name, members.phone, count(loans.id) AS loans
FROM members
JOIN loans ON loans.member_id = members.id
WHERE members.name = 'Mim Akter'
GROUP BY members.id;
