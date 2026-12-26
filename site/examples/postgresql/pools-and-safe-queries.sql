-- $1 is a gap for a value. The value never becomes part of the command.
PREPARE find_member (text) AS
SELECT name, phone FROM members WHERE name = $1;

EXECUTE find_member('Mim Akter');

-- An attack is only a strange name that nobody has
EXECUTE find_member(''' OR true --');

-- What happens when a program joins the text itself
SELECT name, phone FROM members WHERE name = '' OR true --';
