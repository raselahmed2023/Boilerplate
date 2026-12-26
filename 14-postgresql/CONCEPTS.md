# PostgreSQL concepts

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

PostgreSQL is a free and very widely used database. These concepts come from the database of a small library: its books, copies, members and loans. Everything is plain SQL, so it helps you with any tool that you use later.

<!-- contents -->
**Beginner:** [Tables, Rows and Columns](#tables-rows-and-columns) · [PostgreSQL and psql](#postgresql-and-psql) · [Data Types](#data-types) · [Constraints](#constraints) · [Primary, Candidate and Foreign Keys](#primary-candidate-and-foreign-keys) · [SELECT, WHERE and ORDER BY](#select-where-and-order-by) · [NULL and COALESCE](#null-and-coalesce) · [INSERT, UPDATE and DELETE](#insert-update-and-delete) · [ER Diagrams](#er-diagrams)

**Intermediate:** [Normalization](#normalization) · [Deleting Related Rows](#deleting-related-rows) · [Joins](#joins) · [GROUP BY and HAVING](#group-by-and-having) · [Dates and Time Zones](#dates-and-time-zones) · [Subqueries and WITH](#subqueries-and-with) · [Transactions and Locks](#transactions-and-locks) · [Views](#views) · [Functions and Procedures](#functions-and-procedures) · [Triggers](#triggers) · [Indexes and EXPLAIN](#indexes-and-explain) · [ALTER TABLE](#alter-table) · [Roles and Privileges](#roles-and-privileges) · [Pools and Safe Queries from Node.js](#pools-and-safe-queries-from-nodejs)

**Advanced:** [Window Functions](#window-functions) · [Recursive Queries](#recursive-queries) · [JSONB](#jsonb) · [Full-Text Search](#full-text-search) · [Isolation Levels](#isolation-levels) · [Partitioning](#partitioning)
<!-- /contents -->

## Tables, Rows and Columns
<!-- id: relational-model; level: beginner -->

A **database** keeps data so that many people and programs can use it at the same time. The program that looks after it, such as PostgreSQL, is a **DBMS** (database management system).

PostgreSQL is **relational**: all data is in tables.

- A **table** holds one kind of thing, such as books.
- A **row** is one of them, such as *Gitanjali*.
- A **column** is one fact about each of them, such as the title. It has a name and a type.

You use **SQL** to talk to it. You say what you want, and PostgreSQL decides how to find it.

<!-- example -->
### Real-world example: the authors of the library

```sql schema/01-tables.sql
CREATE TABLE authors (
  id   integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL UNIQUE
);
```

The table has two columns. PostgreSQL fills in `id` by itself: 1, 2, 3 and so on.

<!-- mistake -->
### Common mistake: expecting rows in a fixed order

A table has no order. Without `ORDER BY`, the rows can come back differently after any change. If the order matters, always ask for it.

## PostgreSQL and psql
<!-- id: postgresql-and-psql; level: beginner -->

PostgreSQL is a **server**: a program that waits for questions. You ask them with a **client**. Your own code is one, and so is `psql`, the command line that comes with PostgreSQL. **pgAdmin** does the same with windows and buttons.

One server can hold many databases. `CREATE DATABASE library;` makes a new one, and `DROP DATABASE library;` deletes it with everything inside.

| In `psql` | What it does |
|---|---|
| `\l` | Lists the databases |
| `\c library` | Connects to one of them |
| `\dt` | Lists the tables |
| `\d loans` | Shows the columns and rules of a table |
| `\q` | Closes `psql` |

<!-- example -->
### Real-world example: this project without a server

```ts src/db.ts
// "postgres://..." connects to a server. Anything else is a folder for the PostgreSQL inside Node.js.
export async function openDatabase(url = getDatabaseUrl()): Promise<Database> {
  return /^postgres(ql)?:/.test(url) ? openServer(url) : openEmbedded(url);
}
```

PGlite is good for learning and for tests. A real product needs a server, because several programs have to connect at once.

<!-- mistake -->
### Common mistake: forgetting the semicolon in `psql`

`psql` waits for `;` before it runs anything. If nothing happens after Enter and the prompt changes to `-#` or `->`, type `;` and press Enter again.

## Data Types
<!-- id: data-types; level: beginner -->

Every column has a type. PostgreSQL refuses a value that doesn't fit, so `'soon'` can never end up in a date column.

| Type | For |
|---|---|
| `integer`, `bigint` | Whole numbers |
| `numeric(10, 2)` | Exact numbers with decimals, such as prices |
| `text` | Text of any length |
| `boolean` | `true` or `false` |
| `date` | A day |
| `timestamptz` | An exact moment |
| `jsonb` | JSON, for data without a fixed shape |

<!-- example -->
### Real-world example: a book

```sql schema/01-tables.sql
CREATE TABLE books (
  id             integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title          text NOT NULL,
  category       text NOT NULL,
  published_year smallint CHECK (published_year BETWEEN 1000 AND 2100),
  -- Old books have no ISBN, so this column may stay empty.
  isbn           text UNIQUE CHECK (isbn ~ '^[0-9]{13}$')
);
```

An ISBN looks like a number, but it is text: nobody adds up two ISBNs. The same is true for phone numbers, and as a number `01712345678` would even lose the zero at the front.

<!-- mistake -->
### Common mistake: using `real` for money

`real` and `double precision` only store numbers approximately, so `0.1 + 0.2` isn't exactly `0.3`. Use `numeric`, or count the smallest unit in an `integer`.

## Constraints
<!-- id: constraints; level: beginner -->

A **constraint** is a rule that every row must follow. Your program checks the data too, but a constraint also works when a program has a bug, or when someone changes the data by hand.

| Constraint | What it means |
|---|---|
| `NOT NULL` | A value is required |
| `UNIQUE` | No two rows share the value |
| `CHECK (…)` | The condition must not be false |
| `PRIMARY KEY` | `UNIQUE` and `NOT NULL`: the name of the row |
| `REFERENCES …` | The row must exist in the other table |

`DEFAULT` isn't a rule. It gives a value when you leave the column out.

<!-- example -->
### Real-world example: a loan can't end before it begins

```sql schema/01-tables.sql
  CONSTRAINT loans_due_after_borrowed CHECK (due_on >= borrowed_on),
  CONSTRAINT loans_returned_after_borrowed CHECK (returned_on >= borrowed_on)
```

A constraint for one column can stand next to it. These two compare columns, so they come at the end of the table. Their names appear in the error message, so choose names that explain the problem.

<!-- mistake -->
### Common mistake: thinking that `CHECK` refuses `NULL`

`returned_on >= borrowed_on` is neither true nor false while `returned_on` is empty, and `CHECK` lets that pass. Here this is right. Where a value is required, add `NOT NULL` as well.

## Primary, Candidate and Foreign Keys
<!-- id: keys; level: beginner -->

A **key** is a column, or several together, that points to exactly one row.

- **Super key:** any columns that are unique together, even with some that aren't needed, such as `id` and `name`.
- **Candidate key:** a super key with nothing extra. A copy has two: `id` and `code`.
- **Primary key:** the candidate key that you choose. The others are **alternate keys**, and you protect them with `UNIQUE`.
- **Composite key:** a key made of several columns.
- **Foreign key:** a column that holds the key of a row in another table.

<!-- example -->
### Real-world example: books and their authors

```sql schema/01-tables.sql
CREATE TABLE book_authors (
  book_id   integer NOT NULL REFERENCES books (id) ON DELETE CASCADE,
  author_id integer NOT NULL REFERENCES authors (id),
  PRIMARY KEY (book_id, author_id)
);
```

This table has a composite primary key and two foreign keys. The same author can't be added to a book twice, and neither can an author who doesn't exist.

<!-- mistake -->
### Common mistake: using a real-life value as the primary key

A phone number is unique today, but people change theirs. Then you have to change every row that points to it. Use an `id` without a meaning, and make the phone number `UNIQUE`.

## SELECT, WHERE and ORDER BY
<!-- id: select-and-filter; level: beginner -->

`SELECT` reads data. Its parts always come in the same order:

1. `SELECT` names the columns, and `AS` gives a column another name in the result.
2. `FROM` names the table.
3. `WHERE` keeps only some rows.
4. `ORDER BY` sorts them. `DESC` means from high to low.
5. `LIMIT` and `OFFSET` take one page: how many rows, and how many to skip first.

| In `WHERE` | What it finds |
|---|---|
| `=`, `<>`, `<`, `>=` | Equal, different, smaller, at least |
| `AND`, `OR`, `NOT` | Several conditions together |
| `IN ('Novel', 'Poetry')` | One of the values in the list |
| `BETWEEN 1970 AND 1989` | Both ends and everything in between |
| `LIKE 'The%'` | Text that begins with `The`. `%` stands for anything. |
| `ILIKE` | The same, but capital letters don't matter |

<!-- example -->
### Real-world example: old novels and poetry

```sql queries/01-select.sql
SELECT title, published_year
FROM books
WHERE category IN ('Novel', 'Poetry') AND published_year < 1970
ORDER BY published_year;
```

<!-- mistake -->
### Common mistake: mixing `AND` and `OR` without brackets

`AND` is stronger than `OR`. So `category = 'Novel' OR category = 'Poetry' AND published_year < 1970` finds every novel, new ones too. Write brackets around the part with `OR`, or use `IN`.

## NULL and COALESCE
<!-- id: null; level: beginner -->

`NULL` means "we don't know" or "there is none". It isn't zero, and it isn't empty text.

Any comparison with `NULL` gives `NULL` again: is an unknown number larger than 5? Nobody can say. `WHERE` keeps only the rows whose answer is true, so these rows disappear.

- Use `IS NULL` and `IS NOT NULL` to look for it.
- `COALESCE(a, b)` gives the first value that isn't `NULL`.

<!-- example -->
### Real-world example: how to reach a member

```sql queries/01-select.sql
SELECT name, COALESCE(email, 'no email, call ' || phone) AS contact
FROM members
ORDER BY name;
```

`||` joins texts together. Mim has no email address, so the desk sees the phone number instead.

<!-- mistake -->
### Common mistake: `NOT IN` with a list that contains `NULL`

`WHERE id NOT IN (1, 2, NULL)` never finds anything, because no `id` is certainly different from an unknown value. When the list comes from a query, use `NOT EXISTS`.

## INSERT, UPDATE and DELETE
<!-- id: insert-update-delete; level: beginner -->

- `INSERT` adds rows.
- `UPDATE … SET` changes the rows that `WHERE` finds.
- `DELETE` removes the rows that `WHERE` finds.

`RETURNING` shows the rows after the change, so you don't need another query to get a new `id`.

<!-- example -->
### Real-world example: add a member, or change the one that exists

```sql queries/02-change-data.sql
INSERT INTO members (name, phone, email)
VALUES ('Rafi Islam', '01000000004', 'rafi.islam@example.com')
ON CONFLICT (phone) DO UPDATE SET email = EXCLUDED.email
RETURNING id, name, email;
```

The phone number is unique, and it is known already. `ON CONFLICT` changes that row instead of stopping with an error. `EXCLUDED` is the row that couldn't be added.

<!-- mistake -->
### Common mistake: leaving out `WHERE`

`DELETE FROM loans;` deletes every loan. Write the `WHERE` first and try it with `SELECT`. When you work by hand, begin with `BEGIN;`, so that `ROLLBACK;` can undo a mistake.

## ER Diagrams
<!-- id: er-diagrams; level: beginner -->

An **ER diagram** (entity–relationship diagram) is a drawing of the tables and how they belong together. Make one before you write any SQL:

1. Describe the work in plain sentences: "A member borrows a copy of a book."
2. The nouns become tables, and their facts become columns.
3. The verbs become lines between the tables.
4. At each end of a line, write how many there can be. This is the **cardinality**.

| Relationship | Example | In SQL |
|---|---|---|
| One-to-one | A loan and its fine | The foreign key is also the primary key |
| One-to-many | A book and its copies | A foreign key on the "many" side |
| Many-to-many | Books and authors | A table in between, called a **junction table** |

<!-- example -->
### Real-world example: the library as text

```mermaid README.md
erDiagram
    books ||--o{ copies : "has"
    copies ||--o{ loans : "is lent in"
    members ||--o{ loans : "makes"
    loans ||--o| fines : "may lead to"
```

This language is called **Mermaid**, and GitHub draws a picture from it. You can see the whole one in the [README](README.md#the-tables). `||` means exactly one, `o{` means none or many, and `o|` means none or one.

<!-- mistake -->
### Common mistake: putting a list into one column

`authors = 'Kernighan, Ritchie'` looks simpler than a junction table. But then you can't find all books by Ritchie with an index, rename an author in one place or stop typing mistakes.

## Normalization
<!-- id: normalization; level: intermediate -->

If the same fact is written in two places, sooner or later the two places disagree. **Normalization** means splitting tables until every fact has one place. Without it, three things go wrong:

- **Update:** you change a phone number on one row and forget the others.
- **Insert:** you can't add a member who hasn't borrowed anything yet.
- **Delete:** you remove the last loan, and the member is gone too.

There are three steps:

| Form | Rule | In the library |
|---|---|---|
| **1NF** | One value in each cell | Two books on one slip become two rows |
| **2NF** | Nothing depends on only a part of the key | The title depends on the copy, not on the slip |
| **3NF** | Nothing depends on a column that isn't a key | The phone number depends on the member, not on the slip |

"Depends on" has a simple test: if you know the copy's code, do you know the title? Then the title depends on the code. This is called a **functional dependency**.

<!-- example -->
### Real-world example: from a spreadsheet to 1NF

```sql queries/07-normalization.sql
CREATE TEMPORARY TABLE first_form AS
SELECT slip, split_part(item, ': ', 1) AS code, split_part(item, ': ', 2) AS title, member, phone, borrowed_on
FROM sheet, string_to_table(copies, '; ') AS item;
```

`string_to_table` cuts a list into rows. Run the file to see all three forms, one after the other.

<!-- mistake -->
### Common mistake: removing copies that aren't copies

The price in an order looks like the price of the product, but it is another fact: what the customer paid on that day. Keep it in the order. Otherwise a new price changes the old bills.

## Deleting Related Rows
<!-- id: referential-integrity; level: intermediate -->

A foreign key promises that the other row exists. This is called **referential integrity**. PostgreSQL checks it when you add a row, and also when you delete the row that others point to. You choose what happens then:

| `ON DELETE` | What happens to the rows that point to it |
|---|---|
| `NO ACTION` (the default) or `RESTRICT` | They stay, and the deletion is refused |
| `CASCADE` | They are deleted too |
| `SET NULL` | They stay, and their foreign key becomes `NULL` |

<!-- example -->
### Real-world example: a fine belongs to its loan

```sql schema/01-tables.sql
CREATE TABLE fines (
  loan_id integer PRIMARY KEY REFERENCES loans (id) ON DELETE CASCADE,
  amount  integer NOT NULL CHECK (amount > 0),
  paid_at timestamptz
);
```

A fine means nothing without its loan, so they go together. A member with loans can't be deleted at all, because `loans.member_id` has no `CASCADE`.

<!-- mistake -->
### Common mistake: writing `CASCADE` everywhere

If books, copies and loans were all joined by `CASCADE`, deleting one book would also delete its whole history without asking. Use it only for parts that can't exist alone.

## Joins
<!-- id: joins; level: intermediate -->

A **join** puts rows from two tables next to each other. `ON` says which rows belong together. The kinds differ in one thing: what happens to a row without a partner.

| Join | What it keeps |
|---|---|
| `JOIN` or `INNER JOIN` | Only the rows with a partner |
| `LEFT JOIN` | Every row of the left table |
| `RIGHT JOIN` | Every row of the right table |
| `FULL JOIN` | Every row of both |
| `CROSS JOIN` | Every combination, without `ON` |

Where the partner is missing, its columns are `NULL`.

<!-- example -->
### Real-world example: members who never borrowed a book

```sql queries/04-joins.sql
SELECT members.name
FROM members
LEFT JOIN loans ON loans.member_id = members.id
WHERE loans.id IS NULL;
```

The `LEFT JOIN` keeps every member. Those without a loan have `NULL` in the loan's columns, and `WHERE` keeps only them.

<!-- mistake -->
### Common mistake: a condition on the right table in `WHERE`

`LEFT JOIN loans … WHERE loans.returned_on > '2026-01-01'` loses every member without a loan, because `NULL` never passes the comparison. The condition belongs in `ON`. Also avoid `NATURAL JOIN`: it joins on every column with the same name, so a new column can silently change your results.

## GROUP BY and HAVING
<!-- id: group-by-having; level: intermediate -->

An **aggregate function** turns many rows into one value: `count`, `sum`, `avg`, `min` and `max`. `GROUP BY` does this for each group instead of the whole table.

- `count(*)` counts rows. `count(email)` counts only those where `email` isn't `NULL`.
- `WHERE` filters rows before counting. `HAVING` filters groups after it.
- `FILTER (WHERE …)` counts only some rows of each group.

<!-- example -->
### Real-world example: members with more than one loan

```sql queries/03-groups-and-dates.sql
SELECT members.name, count(*) AS loans
FROM loans
JOIN members ON members.id = loans.member_id
GROUP BY members.id
HAVING count(*) > 1
ORDER BY loans DESC, members.name;
```

It groups by `id` and not by `name`, because two members can have the same name.

<!-- mistake -->
### Common mistake: joining two lists before counting

A book with two authors and three copies gives six rows, so `count(copies.id)` says 6. Count each list in its own subquery, as `searchBooks` does in `src/library.ts`.

## Dates and Time Zones
<!-- id: dates-and-times; level: intermediate -->

- `date` is a day, such as a due date. A date minus a date gives a number of days, and `date + 14` is two weeks later.
- `timestamptz` is an exact moment, such as a payment. PostgreSQL stores it in UTC and shows it in the time zone of your connection.
- `interval` is a length of time, such as `interval '3 months'`.

Useful functions are `now()`, `CURRENT_DATE`, `age(a, b)` for the time between two dates, `date_trunc('month', d)` for the beginning of the month, and `to_char` to write a date your way.

<!-- example -->
### Real-world example: loans in each month

```sql queries/03-groups-and-dates.sql
SELECT to_char(date_trunc('month', borrowed_on), 'YYYY-MM') AS month, count(*) AS loans
FROM loans
GROUP BY date_trunc('month', borrowed_on)
ORDER BY month;
```

<!-- mistake -->
### Common mistake: trusting the server's "today"

Many servers use UTC. In Dhaka, their `CURRENT_DATE` is still yesterday until 6 in the morning, and a fine can be one day wrong. This project sets the time zone of every connection to `Asia/Dhaka` in `src/db.ts`. For moments, use `timestamptz` and never plain `timestamp`, which forgets the time zone.

## Subqueries and WITH
<!-- id: subqueries-and-ctes; level: intermediate -->

A **subquery** is a query inside another one. What it gives back decides where you can use it:

| It gives | Where to use it |
|---|---|
| One value | In `SELECT`, or after `=` and `<` |
| A list | After `IN` |
| Any row at all, or none | After `EXISTS` |
| A table | In `FROM`, with a name |

`WITH` gives a subquery a name and puts it first. This is a **CTE** (common table expression). A long query then reads from top to bottom, like the steps of a recipe.

<!-- example -->
### Real-world example: copies that you can borrow now

```sql queries/05-subqueries.sql
WHERE copies.condition <> 'lost'
  AND NOT EXISTS (
    SELECT 1 FROM loans WHERE loans.copy_id = copies.id AND loans.returned_on IS NULL
  )
```

The subquery uses `copies.id` from outside, so it asks about each copy: is there an open loan? `EXISTS` stops at the first row it finds.

<!-- mistake -->
### Common mistake: a subquery that gives several rows after `=`

`WHERE author_id = (SELECT id FROM authors WHERE name ILIKE '%a%')` works while one author matches, and fails when a second one is added. Use `IN` when there can be more than one.

## Transactions and Locks
<!-- id: transactions-and-locks; level: intermediate -->

A **transaction** makes several statements one unit. After `BEGIN`, nothing is final until `COMMIT`. `ROLLBACK`, or a lost connection, undoes all of it.

Its four promises are called **ACID**: all or nothing (Atomic), the rules always hold (Consistent), others don't see half-finished work (Isolated), and what is committed survives a crash (Durable).

A **lock** makes others wait. PostgreSQL locks the rows that you change. `SELECT … FOR UPDATE` locks a row that you only read, because you will decide something based on it.

<!-- example -->
### Real-world example: at most three books for each member

```ts src/library.ts
    // Locks the member's row: a second desk waits here until this transaction ends.
    const [member] = await tx.query("SELECT id FROM members WHERE id = $1 FOR UPDATE", [memberId]);
    if (!member) throw new LibraryError("NOT_FOUND", `There is no member ${memberId}`);
```

Without the lock, two desks could count "one book" at the same moment and lend two more each. With it, the second desk counts after the first one has finished.

<!-- mistake -->
### Common mistake: checking first and trusting the answer

"Is the copy free?" and "lend it" are two steps, and someone can come in between. Let the database decide in one step. Here a unique index allows only one open loan for each copy, whatever the program does.

## Views
<!-- id: views; level: intermediate -->

A **view** is a query with a name. You read it like a table, but it stores nothing: PostgreSQL runs the query each time, so the answer is always up to date.

Use a view for a query that many places need, or to show only a part of the data to someone.

<!-- example -->
### Real-world example: the most popular books

```sql schema/02-views-and-functions.sql
CREATE VIEW popular_books AS
SELECT books.id, books.title, count(loans.id) AS times_borrowed
FROM books
LEFT JOIN copies ON copies.book_id = books.id
LEFT JOIN loans ON loans.copy_id = copies.id
GROUP BY books.id;
```

`SELECT * FROM popular_books` is now enough. The view names no members, so everyone may read it.

<!-- mistake -->
### Common mistake: expecting a view to be faster

A view saves typing, not time. If a slow report can be a little old, use a `MATERIALIZED VIEW`. It stores the result until you run `REFRESH MATERIALIZED VIEW`.

## Functions and Procedures
<!-- id: functions-and-procedures; level: intermediate -->

Both give a name to some SQL and keep it in the database.

| Question | Function | Procedure |
|---|---|---|
| What is it for? | Working out a value | Doing a job |
| How do you use it? | Inside a query: `SELECT late_fee(…)` | On its own: `CALL close_for_holiday(…)` |
| Does it give a value back? | Yes | Not normally |

Simple ones are written in SQL. For variables, `IF` and loops there is **PL/pgSQL**, PostgreSQL's own programming language.

<!-- example -->
### Real-world example: one rule for the late fee

```sql schema/02-views-and-functions.sql
-- 5 taka for each day after the due date.
CREATE FUNCTION late_fee(due_on date, returned_on date) RETURNS integer
LANGUAGE sql IMMUTABLE
RETURN GREATEST(returned_on - due_on, 0) * 5;
```

The trigger, the reports and the program all use this function, so the price is written in one place. `IMMUTABLE` promises that the same input always gives the same result.

<!-- mistake -->
### Common mistake: moving the whole program into the database

Functions in the database are harder to test, to find and to change than your normal code. Keep the rules there that protect the data or that several programs share. Leave the rest in the program.

## Triggers
<!-- id: triggers; level: intermediate -->

A **trigger** runs a function by itself when rows change. You choose the moment:

- `BEFORE` can still change the new row or refuse it. `AFTER` is for work in other tables.
- `INSERT`, `UPDATE` and `DELETE` say which change starts it.
- `WHEN` adds a condition.

Inside the function, `NEW` is the row after the change and `OLD` is the row before it.

<!-- example -->
### Real-world example: a fine for every late book

```sql schema/02-views-and-functions.sql
CREATE TRIGGER loans_add_late_fine
AFTER UPDATE OF returned_on ON loans
FOR EACH ROW
WHEN (OLD.returned_on IS NULL AND NEW.returned_on > NEW.due_on)
EXECUTE FUNCTION add_late_fine();
```

It doesn't matter which program takes the book back. The fine is saved in the same transaction, so nobody can forget it.

<!-- mistake -->
### Common mistake: hiding surprises in triggers

You can't see a trigger where you write the `UPDATE`, so its effects are hard to follow. Use few of them, keep them short, and write them down. For a rule about one row, a `CHECK` is simpler.

## Indexes and EXPLAIN
<!-- id: indexes-and-explain; level: intermediate -->

Without an index, PostgreSQL reads the whole table to find a few rows. An **index** is a second, sorted structure that leads straight to them, like the index at the end of a book. The usual kind is called a **B-tree**.

It has a price: it needs space, and every `INSERT` has to update it. So add one for a reason:

- Primary keys and `UNIQUE` columns already have one.
- Foreign keys don't, and joins need them often.
- In an index on several columns, the first column matters most.

`EXPLAIN ANALYZE` runs a query and shows how PostgreSQL did it. `Seq Scan` means it read the whole table. `Index Scan` and `Bitmap Index Scan` mean it used an index.

<!-- example -->
### Real-world example: one member among 200,000 loans

```sql queries/08-indexes.sql
CREATE INDEX loan_history_member_idx ON loan_history (member_id, borrowed_on);

-- With the index, it goes straight to them. Compare the execution times.
EXPLAIN (ANALYZE, BUFFERS OFF)
SELECT * FROM loan_history WHERE member_id = 42;
```

Before, PostgreSQL read 200,000 rows and threw 199,960 away. Run the file and compare the last line of each plan.

<!-- mistake -->
### Common mistake: an index that the query can't use

`WHERE title ILIKE '%pro%'` can't use a normal index, because the beginning of the text is unknown. `WHERE lower(email) = …` needs an index on `lower(email)`. And on a small table, `Seq Scan` is right, because reading everything is faster.

## ALTER TABLE
<!-- id: alter-table; level: intermediate -->

A database in use can't be deleted and created again. `ALTER TABLE` changes a table and keeps its rows. You can add, rename and delete columns, change a type, and add or remove constraints.

In PostgreSQL, these changes also belong to a transaction. If one step fails, `ROLLBACK` undoes all of them.

<!-- example -->
### Real-world example: a language for every book

```sql queries/09-alter-table.sql
-- A new column. The rows that exist already get the default value.
ALTER TABLE books ADD COLUMN language text NOT NULL DEFAULT 'Bangla';

UPDATE books SET language = 'English' WHERE category = 'Technology';
```

Without the `DEFAULT`, PostgreSQL would refuse, because the old rows would break `NOT NULL`.

<!-- mistake -->
### Common mistake: changing a real database by hand

Then nobody knows what changed, and the other computers have a different database. Write each change in a file and save it in Git. This is a **migration**, and [Drizzle Kit](../11-drizzle-orm/CONCEPTS.md#drizzle-kit-and-migrations) can write it for you.

## Roles and Privileges
<!-- id: roles-and-privileges; level: intermediate -->

A **role** is a user or a group of users. A new role can't read your tables. You hand out each right, called a **privilege**, with `GRANT` and take it back with `REVOKE`.

Give every program only what it needs. If someone steals the password of the report program, they still can't read a phone number or delete a loan.

<!-- example -->
### Real-world example: the desk and the reports

```sql schema/03-roles.sql
GRANT INSERT, UPDATE ON members, loans TO library_desk;
-- It can mark a fine as paid, but it can't change the amount.
GRANT INSERT, UPDATE (paid_at) ON fines TO library_desk;

-- The yearly report needs no names or phone numbers.
GRANT SELECT ON popular_books TO library_reports;
```

These roles are groups. For a program, create a user in one of them: `CREATE ROLE desk_app LOGIN PASSWORD '…' IN ROLE library_desk;`.

<!-- mistake -->
### Common mistake: letting the program connect as `postgres`

`postgres` is the **superuser**, and no permission check stops it. One bug or one leaked password is then enough to lose everything. Use it only to set up the server.

## Pools and Safe Queries from Node.js
<!-- id: pools-and-safe-queries; level: intermediate -->

Opening a connection takes time, and a server allows only a limited number, 100 by default. A **pool** opens a few and lends them out: each query takes one, uses it and gives it back.

Always send a query and its values separately. In the SQL you write `$1` and `$2`, and the values go in a list. PostgreSQL then never reads a value as a command. This stops **SQL injection**, where a visitor types SQL into a form.

<!-- example -->
### Real-world example: opening the pool

```ts src/db.ts
  const pool = new pg.Pool({ connectionString: url, max: 10, options: `-c TimeZone=${TIME_ZONE}` });
```

Create one pool when the program starts and use it everywhere. `searchBooks` in `src/library.ts` shows a query with `$1`, `$2` and `$3`.

<!-- mistake -->
### Common mistake: `BEGIN` on the pool

`pool.query("BEGIN")` may use one connection and the next query another, so the transaction protects nothing. Take one connection with `pool.connect()`, use it for all the steps, and call `release()` in `finally`. `transaction` in `src/db.ts` does this for you.

## Window Functions
<!-- id: window-functions; level: advanced -->

`GROUP BY` turns many rows into one. A **window function** also looks at many rows, but every row stays in the result. You recognize it by `OVER (…)`, which says which rows to look at:

- `OVER ()` means all rows of the result.
- `PARTITION BY member_id` makes a separate group for each member.
- `ORDER BY borrowed_on` puts the rows of each group in order. A sum then becomes a running total.

| Function | What it gives |
|---|---|
| `row_number()` | 1, 2, 3, 4 |
| `rank()` | 1, 2, 2, 4: equal rows share a place |
| `dense_rank()` | 1, 2, 2, 3: the same, without a gap |
| `lag(x)`, `lead(x)` | The value from the row before or after |

<!-- example -->
### Real-world example: how soon do members come back?

```sql queries/11-window-functions.sql
SELECT
  members.name,
  loans.borrowed_on,
  row_number() OVER per_member AS visit,
  loans.borrowed_on - lag(loans.borrowed_on) OVER per_member AS days_later
FROM loans
JOIN members ON members.id = loans.member_id
WINDOW per_member AS (PARTITION BY loans.member_id ORDER BY loans.borrowed_on)
ORDER BY members.name, visit;
```

Nusrat came back after 20 days each time, and Mim once after 62. The first loan of each member has no row before it, so `days_later` is `NULL` there. `WINDOW` gives the rule a name, so you write it only once.

<!-- mistake -->
### Common mistake: a window function in `WHERE`

`WHERE row_number() OVER (…) = 1` gives an error, because window functions are calculated after `WHERE`. Put the query into a `WITH` and filter outside it. The last query in the file finds the latest loan of each member this way.

## Recursive Queries
<!-- id: recursive-queries; level: advanced -->

The categories of a shop, the folders on a disk and the replies to a comment all form a **tree**: each row points to its parent in the same table. With normal joins, you need one join for each level, and you don't know how many levels there are.

`WITH RECURSIVE` does this in two parts, with `UNION ALL` between them:

1. The first part finds the rows to begin with, such as the sections at the top.
2. The second part uses the name of the query itself. It takes the rows that were found last, and looks for their children.

PostgreSQL repeats the second part until it finds no more rows.

<!-- example -->
### Real-world example: the sections of the library

```sql queries/12-recursive-queries.sql
WITH RECURSIVE tree AS (
  SELECT id, name, 1 AS level, name AS path
  FROM sections
  WHERE parent_id IS NULL
  UNION ALL
  SELECT child.id, child.name, tree.level + 1, tree.path || ' > ' || child.name
  FROM tree
  JOIN sections AS child ON child.parent_id = tree.id
)
SELECT level, name, path
FROM tree
ORDER BY path;
```

For Technology, `path` is `Knowledge > Science > Technology`. Websites show such a path above a page. If you begin with one section instead of all those at the top, you get that section and everything below it.

<!-- mistake -->
### Common mistake: a circle in the data

If section A is inside B, and B is inside A, the query never ends. `CYCLE id SET is_circle USING way`, written after the closing bracket, stops at a row that it has seen before and marks it. It's even better if your program refuses such a change.

## JSONB
<!-- id: jsonb; level: advanced -->

Some facts exist for only a few books: an award, a translator, a list of topics. A `jsonb` column holds such facts as JSON, and you can search inside it. What every book has, such as the title, belongs in a normal column. There you get types, constraints and foreign keys.

| Operator | What it does |
|---|---|
| `facts -> 'awards'` | Gives the value as JSON |
| `facts ->> 'language'` | Gives the value as text |
| `facts @> '{"language": "Bangla"}'` | Asks whether this is inside |
| `facts ? 'awards'` | Asks whether there is such a key |

A **GIN index** lists every key and every value inside the JSON, with the rows where they occur. So `@>` and `?` find their rows without reading the whole table.

<!-- example -->
### Real-world example: 100 Urdu books among 50,000

```sql queries/13-jsonb.sql
CREATE INDEX archive_facts_idx ON archive USING gin (facts);

ANALYZE archive;

-- A GIN index knows every key and value inside the JSON, and @> can use it.
EXPLAIN (ANALYZE, BUFFERS OFF)
SELECT * FROM archive WHERE facts @> '{"language": "Urdu"}';
```

The plan says `Bitmap Index Scan`: PostgreSQL goes straight to the 100 rows. The queries before this one in the file show the other operators, and how to change a single key.

<!-- mistake -->
### Common mistake: searching with `->>` and expecting the index to help

`facts ->> 'language' = 'Urdu'` finds the same books, but it reads all 50,000 rows, because the GIN index doesn't know this operator. Write the condition with `@>`. If you always ask for the same key, a normal index on `(facts ->> 'language')` works too.

## Full-Text Search
<!-- id: full-text-search; level: advanced -->

`ILIKE '%writing%'` compares letters, so it doesn't find "writes". **Full-text search** compares words:

- A **tsvector** is a text that is ready to be searched. It holds the basic form of each word, so "writes" and "writing" both become `write`. Words such as "the" are left out.
- A **tsquery** is the question. `websearch_to_tsquery` makes one from whatever people type. As in a search engine, quotes keep words together, and a minus excludes a word.
- `@@` asks whether the two match.
- `ts_rank` says how well they match, so that the best result can come first.

A GIN index on the tsvector keeps the search fast in a large table.

<!-- example -->
### Real-world example: searching the summaries

```sql queries/14-full-text-search.sql
SELECT
  title,
  round(ts_rank(search, query)::numeric, 2) AS score,
  ts_headline('english', body, query) AS found
FROM summaries, websearch_to_tsquery('english', 'programming') AS query
WHERE search @@ query
ORDER BY score DESC, title;
```

`search` is a **generated column**: PostgreSQL fills it from the title and the text, and words in the title count more. So *The C Programming Language* comes before *The Pragmatic Programmer*, which only mentions "programs" in its text. `ts_headline` marks the words that were found.

<!-- mistake -->
### Common mistake: searching Bangla texts with `'english'`

`'english'` knows only the word forms of English, and PostgreSQL has no dictionary for Bangla. Use `'simple'` for Bangla texts. It keeps every word as it is, so a search for `বই` doesn't find `বইগুলো`. If that matters to your readers, you need another tool.

## Isolation Levels
<!-- id: isolation-levels; level: advanced -->

While your transaction runs, others commit their changes. The **isolation level** decides which of them you see:

| Level | What your queries see |
|---|---|
| Read Committed (the default) | Each query sees what was committed before it began |
| Repeatable Read | All queries see the moment of the first one |
| Serializable | The same, and the result is as if the transactions had run one after another |

This works because an `UPDATE` doesn't overwrite the row. It writes a new version, and the old one stays for those who still need it. This is called **MVCC** (multi-version concurrency control), and it's why a normal `SELECT` doesn't wait for an `UPDATE`.

The two stricter levels have a price. PostgreSQL may stop your transaction with error `40001`, a **serialization failure**. Then you have to run it again.

<!-- example -->
### Real-world example: one copy has to stay

```ts src/retry.ts
  for (let attempt = 1; ; attempt++) {
    try {
      return await db.transaction(async (tx) => {
        await tx.run("SET TRANSACTION ISOLATION LEVEL SERIALIZABLE");
        return work(tx);
      });
    } catch (error) {
      const { code = "" } = error as { code?: string };
      if (attempt === attempts || !TRY_AGAIN.includes(code)) throw error;
```

The library has two copies of a book, and one of them must always stay. Two desks each lend a different copy at the same moment, and each still sees the other copy on the shelf. No row is changed twice, so only Serializable notices the problem. It stops one desk with `40001`. That desk tries again, sees a single copy and refuses.

You need two connections to watch this. `queries/15-isolation-levels.sql` shows what one connection can see: the old and the new version of a row.

<!-- mistake -->
### Common mistake: repeating only the last query

After `40001`, the whole transaction is undone, and what it read before may be out of date. Begin again with the first query. Send messages only after the `COMMIT`, or a member gets the same SMS twice.

## Partitioning
<!-- id: partitioning; level: advanced -->

A table with many millions of rows is hard to look after. Its indexes are huge, and deleting old rows takes hours. **Partitioning** stores one table as several smaller ones, the partitions. You still read and write the one table.

`PARTITION BY RANGE` divides by periods, such as years. `LIST` divides by fixed values, such as branches, and `HASH` divides evenly.

- A query with the date in `WHERE` reads only the partitions that it needs. This is called **partition pruning**.
- Old data goes at once, with one `DROP TABLE`.
- The primary key must contain the column that divides the table.

Most tables never need this. The PostgreSQL manual suggests it for tables that are larger than the memory of the server.

<!-- example -->
### Real-world example: the visits of each year

```sql queries/16-partitioning.sql
CREATE TEMPORARY TABLE visits (
  id         bigint NOT NULL,
  member_id  integer NOT NULL,
  visited_on date NOT NULL,
  PRIMARY KEY (id, visited_on)
) PARTITION BY RANGE (visited_on);

-- The first day belongs to the partition, the last one doesn't.
CREATE TEMPORARY TABLE visits_2024 PARTITION OF visits
  FOR VALUES FROM ('2024-01-01') TO ('2025-01-01');
```

`visits` itself holds no rows. `INSERT INTO visits` puts each row into the right year. The tables are temporary only because this is a practice file. In a real project, leave out `TEMPORARY`.

<!-- mistake -->
### Common mistake: no partition for the next year

On 1 January, every `INSERT` then fails with "no partition of relation "visits" found for row". Create the next partitions early, with a job that runs by itself. A `DEFAULT` partition catches rows that fit nowhere, but look into it often, because it should stay empty.
