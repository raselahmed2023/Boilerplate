# Drizzle ORM

[English](README.md) | [বাংলা](README.bn.md)

The data layer of a small school that sells online courses, written in TypeScript with [Drizzle](https://orm.drizzle.team/) and PostgreSQL. Students buy courses with a limited number of seats, and the school sees what sells.

## How to run

You need [Node.js](https://nodejs.org/) 22.18 or newer. You don't have to install PostgreSQL. By default the code uses [PGlite](https://pglite.dev/), a real PostgreSQL that runs inside Node.js and keeps its data in the `data/` folder.

```bash
cd 11-drizzle-orm
npm install
cp .env.example .env
npm run migrate
npm run seed
npm start
```

The program lists courses, sells two of them, refuses an order for a full course and prints a sales report. Then it cancels the order, so you can run it again.

## Use a real PostgreSQL server

Put its address in `.env`. Nothing else changes.

```bash
DATABASE_URL=postgres://USER:PASSWORD@localhost:5432/courses
```

## Commands

| Command | What it does |
|---|---|
| `npm run generate` | Writes a migration after you change the schema |
| `npm run migrate` | Applies new migrations to the database |
| `npm run seed` | Adds the sample courses and students that are missing |
| `npm start` | Runs the example |
| `npm run check` | Checks the types |
| `npm test` | Runs the tests with a database in memory |

## Files

| File | What it contains |
|---|---|
| `src/db/schema.ts` | Tables, relations and types |
| `src/db/client.ts` | Opens the embedded or the real PostgreSQL |
| `src/db/migrate.ts`, `src/db/seed.ts` | The programs behind `migrate` and `seed` |
| `src/db/seed-data.ts` | The sample courses and students |
| `src/services/courses.ts` | Search, add, change and delete courses |
| `src/services/orders.ts` | Placing and cancelling orders in a transaction |
| `src/services/reports.ts` | Joins and totals |
| `src/main.ts` | The example program |
| `drizzle/` | Migrations created by Drizzle Kit |
| `tests/` | 11 tests |
| `CONCEPTS.md` | Every Drizzle concept used here, explained |

## Try it

1. Add `level: text().notNull().default("beginner")` to `courses` in `src/db/schema.ts`. Run `npm run generate`, read the new SQL file, and then run `npm run migrate`.
2. In `src/services/courses.ts`, change `eq(courses.slug, slug)` to `eq(courses.slug, 42)` and run `npm run check`. TypeScript finds the mistake.
3. In `src/services/reports.ts`, change the first `leftJoin` in `salesByCourse` to `innerJoin` and run `npm start`. Courses without sales disappear.

## Use it in your project

Copy `drizzle.config.ts`, `src/db/client.ts` and `src/db/migrate.ts`. Write your own tables in `schema.ts`, delete the old files in `drizzle/`, and run `npm run generate`. If you use only a real server, remove PGlite from `client.ts` and `package.json`.
