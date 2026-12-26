-- JOIN: only members with a loan
SELECT members.name, loans.borrowed_on
FROM members
JOIN loans ON loans.member_id = members.id AND loans.returned_on IS NULL
ORDER BY members.name;

-- LEFT JOIN: every member. Rafi has never borrowed a book.
SELECT members.name, count(loans.id) AS loans
FROM members
LEFT JOIN loans ON loans.member_id = members.id
GROUP BY members.id
ORDER BY loans DESC, members.name;
