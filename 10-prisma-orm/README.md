# Prisma ORM

[English](README.md) | [বাংলা](README.bn.md)

The data layer of an online shop, written in TypeScript with [Prisma](https://www.prisma.io/). It stores users, products, categories and orders in SQLite, so there is no database server to install.

**Step 3 of the [learning path](../LEARNING-PATH.md#step-3-databases).** Read first: [Basic Types](../04-typescript/CONCEPTS.md#basic-types) and [async/await with fetch](../03-javascript/CONCEPTS.md#asyncawait-with-fetch).

## How to run

You need [Node.js](https://nodejs.org/) 22.18 or newer (not 23).

```bash
cd 10-prisma-orm
npm install
cp .env.example .env
npm run migrate
npm run seed
npm start
```

`migrate` creates the database file `shop.db` and the typed client. The program then lists gifts, places an order, refuses an order that is too large and shows the customer's page. At the end it cancels the order, so you can run it again.

## Commands

| Command | What it does |
|---|---|
| `npm run migrate` | Creates and applies a migration, then generates the client |
| `npm run generate` | Only generates the client |
| `npm run seed` | Adds the sample user and products that are missing |
| `npm start` | Runs the example |
| `npm run studio` | Opens Prisma Studio, where you can see the data in a browser |
| `npm run check` | Checks the types |
| `npm test` | Runs the tests on a temporary database |

If you have just cloned the project and only want to run the tests, run `npm run generate` first.

## Read the code in this order

1. [`prisma/schema.prisma`](prisma/schema.prisma): the tables and how they belong together. Start here, because everything else uses them.
2. [`src/database.ts`](src/database.ts): opens the database, once for the whole program.
3. [`src/products.ts`](src/products.ts): simple queries, to find, add, change and delete.
4. [`src/users.ts`](src/users.ts): saves and loads a user together with related data.
5. [`src/orders.ts`](src/orders.ts): several changes in one transaction.
6. [`src/main.ts`](src/main.ts): calls all of them. Compare it with what `npm start` prints.

## Files

| File | What it contains |
|---|---|
| `prisma/schema.prisma` | The tables and their relations |
| `prisma/migrations/` | SQL files that create the tables |
| `prisma/seed.ts`, `src/seed-data.ts` | The sample data and the program that adds it |
| `prisma.config.ts` | Settings for the Prisma commands |
| `src/database.ts` | Creates the client |
| `src/users.ts` | A user with a profile, and the customer's page |
| `src/products.ts` | Search, add, change and delete products |
| `src/orders.ts` | Placing and cancelling orders in a transaction |
| `src/main.ts` | The example program |
| `advanced/` | The code of the advanced lessons: extensions, raw SQL, the N+1 problem, sales at the same moment, safe migrations |
| `tests/` | 17 tests |
| `CONCEPTS.md` | Every Prisma concept used here, explained |

## Try it

1. Add `photo String?` to `Product` in `prisma/schema.prisma`. Run `npm run migrate -- --name add-product-photo` and read the new SQL file.
2. In `src/main.ts`, change `product.name` to `product.price`. `npm run check` finds the mistake, because the query doesn't ask for the price.
3. In `src/users.ts`, add `phone: true` next to `address: true` in `getUserPage`, and run `npm start` again.

## Use PostgreSQL instead

1. Run `npm install @prisma/adapter-pg@7.10.1`.
2. In `prisma/schema.prisma`, change `provider = "sqlite"` to `provider = "postgresql"`.
3. In `src/database.ts`, use `new PrismaPg({ connectionString: url })` from `@prisma/adapter-pg`.
4. Put the server's address in `.env`, delete `prisma/migrations/` and run `npm run migrate -- --name init`.
5. In `src/products.ts`, change `{ contains: text }` to `{ contains: text, mode: "insensitive" }`. PostgreSQL treats capital and small letters as different, but SQLite doesn't.

The tests build a SQLite file, so they need their own PostgreSQL database after this change.

## Use it in your project

Copy `prisma.config.ts`, `src/database.ts` and the `prisma/` folder. Replace the models with your own and create a new first migration. The Prisma packages in `package.json` have fixed versions, because all of them must match. Update them together.

---

**Next:** [MongoDB](../09-mongodb/README.md), or go back to the [learning path](../LEARNING-PATH.md).
