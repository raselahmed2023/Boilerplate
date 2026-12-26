# PostgreSQL

[English](README.md) | [বাংলা](README.bn.md)

The database of a small library, written in plain SQL. It knows the books, who borrowed them and what a late member has to pay. Sixteen practice files ask it questions, from a first `SELECT` to full-text search and partitions.

**Step 3 of the [learning path](../LEARNING-PATH.md#step-3-databases).** You don't need to know anything about databases. Only the TypeScript files at the end use [Basic Types](../04-typescript/CONCEPTS.md#basic-types) and [async/await with fetch](../03-javascript/CONCEPTS.md#asyncawait-with-fetch).

## How to run

You need [Node.js](https://nodejs.org/) 22.18 or newer. You don't have to install PostgreSQL. By default the project uses [PGlite](https://pglite.dev/), a real PostgreSQL that runs inside Node.js and keeps its data in the `data/` folder.

```bash
cd 14-postgresql
npm install
npm run setup
npm run query queries/01-select.sql
```

The last command shows each question from the file with its answer. Open the file next to it, and read the SQL and the result together.

## Commands

| Command | What it does |
|---|---|
| `npm run setup` | Creates the tables, the rules and the sample data |
| `npm run query <file>` | Runs a SQL file and shows every answer |
| `npm start` | Lends and takes back books from TypeScript |
| `npm run check` | Checks the types |
| `npm test` | Runs the tests with a database in memory |

To start again, delete the `data/` folder and run `npm run setup`.

## The tables

```mermaid
erDiagram
    books ||--o{ copies : "has"
    copies ||--o{ loans : "is lent in"
    members ||--o{ loans : "makes"
    loans ||--o| fines : "may lead to"
    books ||--o{ book_authors : "is written by"
    authors ||--o{ book_authors : "writes"

    books {
        integer id PK
        text title
        text category
        smallint published_year
        text isbn UK
    }
    copies {
        integer id PK
        text code UK
        integer book_id FK
        text condition
    }
    members {
        integer id PK
        text name
        text phone UK
        text email UK
        date joined_on
    }
    loans {
        integer id PK
        integer copy_id FK
        integer member_id FK
        date borrowed_on
        date due_on
        date returned_on
    }
    fines {
        integer loan_id PK, FK
        integer amount
        timestamptz paid_at
    }
    authors {
        integer id PK
        text name UK
    }
    book_authors {
        integer book_id PK, FK
        integer author_id PK, FK
    }
```

[ER Diagrams](CONCEPTS.md#er-diagrams) explains how to read the lines.

## Read the code in this order

1. [`schema/01-tables.sql`](schema/01-tables.sql): the tables and the values they refuse. Compare it with the picture above.
2. [`queries/01-select.sql`](queries/01-select.sql) to [`05-subqueries.sql`](queries/05-subqueries.sql): run one file at a time. Guess each answer before you look.
3. [`schema/02-views-and-functions.sql`](schema/02-views-and-functions.sql), then [`queries/06-views-and-functions.sql`](queries/06-views-and-functions.sql): rules that live in the database, and what they do.
4. [`queries/07-normalization.sql`](queries/07-normalization.sql): how a messy spreadsheet becomes tidy tables.
5. [`queries/08-indexes.sql`](queries/08-indexes.sql) to [`10-roles.sql`](queries/10-roles.sql): speed, changes to a table, and who may do what.
6. [`src/library.ts`](src/library.ts): the same SQL, used safely from a program.
7. [`queries/11-window-functions.sql`](queries/11-window-functions.sql) to [`16-partitioning.sql`](queries/16-partitioning.sql): the advanced topics. You can read these files in any order.

## Files

| File | What it contains |
|---|---|
| `schema/01-tables.sql` | Tables, keys, rules and indexes |
| `schema/02-views-and-functions.sql` | Two views, two functions, a procedure and a trigger |
| `schema/03-roles.sql` | What the desk and the reports may do |
| `schema/04-sample-data.sql` | Sample books, members and loans |
| `queries/` | Sixteen practice files, from easy to hard |
| `src/db.ts` | Opens the built-in PostgreSQL or a real server |
| `src/library.ts` | Search, borrow and return |
| `src/retry.ts` | Runs a strict transaction again after a conflict |
| `src/sql-files.ts`, `src/setup.ts`, `src/query.ts` | The programs behind `setup` and `query` |
| `src/main.ts` | The example program |
| `tests/` | 31 tests |
| `CONCEPTS.md` | Every PostgreSQL concept used here, explained |

## Try it

1. Create `queries/practice.sql` with a question of your own, for example which books Nusrat has borrowed. Run it with `npm run query queries/practice.sql`.
2. In the same file, write `INSERT INTO copies (code, book_id) VALUES ('C-001', 1);`. Read the error message, and find the rule in `schema/01-tables.sql`.
3. In `queries/08-indexes.sql`, put `--` in front of the `CREATE INDEX` line and run the file again. Compare the execution times.

## Use a real PostgreSQL server

1. [Install PostgreSQL](https://www.postgresql.org/download/) 17 or newer, and create an empty database with `createdb -U postgres library`.
2. Copy `.env.example` to `.env` and write your password in it.
3. Run `npm run setup` again.

Nothing else changes. The SQL files also work in `psql`, PostgreSQL's own command line:

```bash
psql -U postgres -d library -f queries/01-select.sql
```

## Use it in your project

Copy `src/db.ts`, `src/sql-files.ts`, `src/setup.ts` and `src/query.ts`, and write your own tables in `schema/`. In `src/sql-files.ts`, replace `loans` with the name of one of your tables. Set your own `TIME_ZONE` in `src/db.ts`.

For a database that is already in use, you also need [migrations](../11-drizzle-orm/CONCEPTS.md#drizzle-kit-and-migrations). The next project shows them.

---

**Next:** [Drizzle ORM](../11-drizzle-orm/README.md), or go back to the [learning path](../LEARNING-PATH.md).
