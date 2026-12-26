# Prisma ORM concepts

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

Prisma lets you work with a database through typed TypeScript methods instead of SQL. These concepts come from the data layer of an online shop: its users, products and orders.

<!-- contents -->
**Beginner:** [What an ORM Is](#what-an-orm-is) · [schema.prisma and Datasources](#schemaprisma-and-datasources) · [Models](#models) · [Migrations](#migrations) · [Prisma Client CRUD](#prisma-client-crud) · [Seeding](#seeding)

**Intermediate:** [One-to-One, One-to-Many and Many-to-Many Relations](#one-to-one-one-to-many-and-many-to-many-relations) · [Filtering, Sorting and Pagination](#filtering-sorting-and-pagination) · [Nested Writes](#nested-writes) · [include and select](#include-and-select) · [Transactions](#transactions) · [End-to-End Type Safety](#end-to-end-type-safety)

**Advanced:** [Client Extensions](#client-extensions) · [Raw SQL Queries](#raw-sql-queries) · [The N+1 Problem](#the-n1-problem) · [Optimistic Concurrency](#optimistic-concurrency) · [Migrations without Downtime](#migrations-without-downtime)
<!-- /contents -->

## What an ORM Is
<!-- id: what-is-an-orm; level: beginner -->

A database stores rows in tables, but your code works with objects. An **ORM** (object-relational mapper) translates between the two. You write `db.product.findMany()`, and the ORM sends the SQL and gives you objects.

| You gain | You give up |
|---|---|
| Less repeated code | Some control over the SQL |
| Types for every result | A little speed |
| Safe handling of user input | You still need to know how databases work |

Prisma has three parts: the **schema** describes the tables, **Migrate** creates them, and the **Client** reads and writes the data.

<!-- example -->
### Real-world example: changing a price

```ts src/products.ts
export async function changePrice(db: Database, slug: string, price: number) {
  return db.product.update({ where: { slug }, data: { price } });
}
```

In SQL this would be `UPDATE Product SET price = ? WHERE slug = ?`.

<!-- mistake -->
### Common mistake: using an ORM to avoid learning SQL

An ORM can hide a slow query, but it can't fix one. Learn what tables, keys, indexes and joins are. Then you will understand what Prisma does for you.

## schema.prisma and Datasources
<!-- id: schema-and-datasource; level: beginner -->

The file `prisma/schema.prisma` describes the whole database in one place. It has three kinds of blocks:

- `datasource` says which kind of database you use, such as `sqlite` or `postgresql`.
- `generator` says what Prisma should create, here a TypeScript client.
- `model` describes one table.

The address of the database isn't in this file. It comes from `DATABASE_URL` through `prisma.config.ts`, so a password never ends up in your code.

<!-- example -->
### Real-world example: the start of the schema

```prisma prisma/schema.prisma
generator client {
  provider            = "prisma-client"
  output              = "../src/generated"
  importFileExtension = "ts"
}

datasource db {
  provider = "sqlite"
}
```

SQLite keeps the whole database in one file, which is ideal for learning. The README shows how to change to PostgreSQL.

<!-- mistake -->
### Common mistake: forgetting to generate the client again

After each change to the schema, run `npm run generate`, or `npm run migrate`, which does it too. Otherwise TypeScript still knows only the old fields.

## Models
<!-- id: models; level: beginner -->

A **model** becomes a table, and each line in it becomes a column. A line has a name, a type and optional attributes that start with `@`.

| Attribute | Meaning |
|---|---|
| `@id` | The primary key |
| `@unique` | No two rows can share the value |
| `@default(…)` | The value when you don't give one |
| `@@index([…])` | Makes searches by these fields faster |

A question mark, as in `String?`, means that the value can be missing.

<!-- example -->
### Real-world example: a product

```prisma prisma/schema.prisma
model Product {
  id    Int    @id @default(autoincrement())
  slug  String @unique
  name  String
  price Int
  stock Int    @default(0)
```

The price is a whole number of taka. With decimals, use `Decimal` or count in the smallest unit.

<!-- mistake -->
### Common mistake: storing money as `Float`

A `Float` can't hold values such as 0.1 exactly, so totals slowly drift away from the truth. Use `Int` or `Decimal` for money.

## Migrations
<!-- id: migrations; level: beginner -->

A **migration** is a SQL file that takes the database from one version to the next. Prisma writes it by comparing your schema with the earlier migrations.

| Command | Where | What it does |
|---|---|---|
| `prisma migrate dev` | Your computer | Writes a migration and applies it |
| `prisma migrate deploy` | The real server | Only applies migrations that are waiting |

Commit the `prisma/migrations/` folder, so that every computer builds the same database.

<!-- example -->
### Real-world example: a new column

```bash Terminal
npm run migrate -- --name add-product-photo
```

This creates a folder with the date and this name. Read the SQL in it before you commit.

<!-- mistake -->
### Common mistake: running `migrate dev` on the real server

If `migrate dev` finds a problem, it may ask to **reset** the database, which deletes everything. On a server, use only `migrate deploy`.

## Prisma Client CRUD
<!-- id: client-crud; level: beginner -->

The client has one property for each model, such as `db.product`. Each has the same methods:

| Job | Methods |
|---|---|
| Create | `create`, `createMany` |
| Read | `findUnique`, `findFirst`, `findMany` |
| Update | `update`, `updateMany`, `upsert` |
| Delete | `delete`, `deleteMany` |

`upsert` updates a row if it exists, and creates it if it doesn't.

<!-- example -->
### Real-world example: deleting a product

```ts src/products.ts
  const { count } = await db.product.deleteMany({ where: { slug } });
  return count === 1;
```

`deleteMany` tells you how many rows it deleted. `delete` throws an error when it finds nothing.

<!-- mistake -->
### Common mistake: creating a client for every request

Each `PrismaClient` opens its own connections, and the database soon has none left. Create one when the app starts, and share it.

## Seeding
<!-- id: seeding; level: beginner -->

**Seeding** fills a new database with starting data, such as sample products or a first user. The command is set in `prisma.config.ts`, and `npx prisma db seed` runs it.

A good seed can run many times without creating duplicates.

<!-- example -->
### Real-world example: a user who is added only once

```ts src/seed-data.ts
  await db.user.upsert({
    where: { email: "nusrat@example.com" },
    update: {},
    create: {
      name: "Nusrat Jahan",
      email: "nusrat@example.com",
      profile: { create: { phone: "01712345678", address: "Mirpur, Dhaka" } },
    },
  });
```

The empty `update` means "if this user exists, change nothing".

<!-- mistake -->
### Common mistake: starting a seed with `deleteMany()`

It works well on your computer, until someone runs it on the real database. Add what is missing instead of deleting everything first.

## One-to-One, One-to-Many and Many-to-Many Relations
<!-- id: relations; level: intermediate -->

A **relation** connects two models. In the database, it is a column that holds the `id` of the other row, called a **foreign key**.

| Kind | Example | In the schema |
|---|---|---|
| One-to-one | A user and a profile | The foreign key is `@unique` |
| One-to-many | A user and many orders | `Order[]` on the "one" side |
| Many-to-many | Products and categories | A list on both sides |

For a simple many-to-many relation, Prisma creates the table in between. If that table needs its own columns, such as a quantity, write it as a model.

<!-- example -->
### Real-world example: the products in an order

```prisma prisma/schema.prisma
model OrderItem {
  order     Order   @relation(fields: [orderId], references: [id], onDelete: Cascade)
  orderId   Int
  product   Product @relation(fields: [productId], references: [id])
  productId Int

  quantity  Int
  // The price on the day of the order.
  unitPrice Int

  @@id([orderId, productId])
}
```

`onDelete: Cascade` removes the items when their order is deleted. A product that has been ordered can't be deleted, because the orders still need it.

<!-- mistake -->
### Common mistake: leaving `@unique` out of a one-to-one relation

`userId Int` alone would let one user have many profiles. Prisma checks this and asks you to add `@unique`.

## Filtering, Sorting and Pagination
<!-- id: filtering-sorting-pagination; level: intermediate -->

`findMany` takes one object that describes what you want:

- `where` filters, with conditions such as `lte` (at most), `contains` and `in`.
- `orderBy` sorts, by one field or by several.
- `skip` and `take` choose one page.

You can filter by related data too. `some` means "at least one of them matches".

In SQLite, `contains` ignores capital letters. In PostgreSQL it doesn't, unless you add `mode: "insensitive"`.

<!-- example -->
### Real-world example: a search with optional filters

```ts src/products.ts
  const where: Prisma.ProductWhereInput = {
    ...(text && { name: { contains: text } }),
    ...(category && { categories: { some: { slug: category } } }),
    ...(maxPrice !== undefined && { price: { lte: maxPrice } }),
    ...(inStock && { stock: { gt: 0 } }),
  };
```

The same `where` goes to `findMany` and to `count`, so the list and the total always agree.

<!-- mistake -->
### Common mistake: a filter that is `undefined`

Prisma ignores a condition whose value is `undefined`. If `userId` is missing by accident, `deleteMany({ where: { userId } })` deletes the rows of all users. Check important values before you use them.

## Nested Writes
<!-- id: nested-writes; level: intermediate -->

You can save related rows in one call. Prisma saves all of them, or none if something fails.

| Word | What it does |
|---|---|
| `create` | Makes a new related row |
| `connect` | Links to a row that exists |
| `connectOrCreate` | Links to it, or makes it first |
| `disconnect` | Removes the link, not the row |

<!-- example -->
### Real-world example: a user with a profile

```ts src/users.ts
  return db.user.create({
    data: {
      name,
      email,
      profile: { create: { phone, address } },
    },
    include: { profile: true },
  });
```

You don't write `userId` anywhere. Prisma fills it in.

<!-- mistake -->
### Common mistake: using `create` for something that exists

`categories: { create: { slug: "home", name: "Home" } }` fails when the category is already there, because its slug is unique. Use `connect` or `connectOrCreate`.

## include and select
<!-- id: include-and-select; level: intermediate -->

By default, a query returns all the columns of one model and no related data.

- `include` adds related data to all the columns.
- `select` returns only the fields that you name, including related ones.

You can nest both, but in one place you can use only one of them.

<!-- example -->
### Real-world example: a customer's page

```ts src/users.ts
    select: {
      name: true,
      profile: { select: { address: true } },
      orders: {
        select: { id: true, status: true, total: true },
        orderBy: { id: "desc" },
        take: 5,
      },
    },
```

It loads the five newest orders, not all of them.

<!-- mistake -->
### Common mistake: sending whole rows to the browser

If a table has a password hash or a phone number, `findMany()` returns that too. For public pages, use `select` and name each field.

## Transactions
<!-- id: transactions; level: intermediate -->

A **transaction** makes several changes succeed or fail together. Prisma has two forms:

- `db.$transaction([a, b])` runs a list of queries that don't depend on each other.
- `db.$transaction(async (tx) => { … })` lets you use one result in the next step.

If the function throws an error, everything inside is undone.

<!-- example -->
### Real-world example: placing an order

```ts src/orders.ts
  return db.$transaction(async (tx) => {
    const items = [];
    for (const item of cart) {
      items.push(await takeStock(tx, item));
    }
    const total = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    return tx.order.create({
      data: { userId, total, items: { create: items } },
      include: orderDetails,
    });
  });
```

If the second product is sold out, the stock of the first goes back to what it was.

<!-- mistake -->
### Common mistake: reading the stock first and checking it in code

Between the check and the change, another customer can take the last bag. Put the condition in the update itself: `where: { slug, stock: { gte: quantity } }`. Then look at `count`.

## End-to-End Type Safety
<!-- id: type-safety; level: intermediate -->

Prisma creates types from your schema, so a mistake shows up in your editor and not in front of a customer. The result type also depends on the query: a field that you didn't select isn't in the type.

- `Prisma.ProductWhereInput` is the type of a filter.
- `Prisma.OrderGetPayload<…>` is the type of a result.
- `satisfies` checks an object without losing its exact type.

<!-- example -->
### Real-world example: a type that follows the query

```ts src/orders.ts
const orderDetails = {
  items: {
    select: { quantity: true, unitPrice: true, product: { select: { name: true } } },
  },
} satisfies Prisma.OrderInclude;

// The type follows from the query above. Change one, and the other changes too.
export type OrderWithItems = Prisma.OrderGetPayload<{ include: typeof orderDetails }>;
```

You never write the type of an order by hand, so it can't become outdated.

<!-- mistake -->
### Common mistake: trusting types for data from outside

Types are gone when the program runs. A web form can still send a price of `"free"`. Check such data first, for example with Zod, and then give it to Prisma.

## Client Extensions
<!-- id: client-extensions; level: advanced -->

`$extends` adds your own parts to the Prisma client. It returns a new client that uses the same connections. The old client stays as it was.

| Part | What it adds |
|---|---|
| `result` | A field on every row |
| `model` | A method next to `findMany` and `create` |
| `query` | Code that runs around a query |
| `client` | A method on the client itself |

A field that you add with `result` is a **computed field**. It isn't stored in the table. `needs` lists the columns that it uses, and Prisma loads them for you. `compute` works out the value when your code reads it. TypeScript knows the new fields and methods too.

<!-- example -->
### Real-world example: a label and a question for every product

```ts advanced/client-extensions.ts
    result: {
      product: {
        label: {
          needs: { name: true, price: true },
          compute: ({ name, price }) => `${name}: ৳${price}`,
        },
      },
    },
    model: {
      product: {
        async isAvailable(slug: string, quantity: number) {
          const products = Prisma.getExtensionContext(this);
          return (await products.count({ where: { slug, stock: { gte: quantity } } })) === 1;
        },
      },
    },
```

Every product from the new client has a `label`, such as "Jute Tote Bag: ৳850", and `product.isAvailable("tote-bag", 2)` works like a built-in method. `getExtensionContext(this)` gives you the model on which the method was called.

<!-- mistake -->
### Common mistake: searching by a computed field

`where: { label: "…" }` fails, because the database has no such column. Search by the real columns, here `name` and `price`. If you must search or sort by a value, store it in a column.

## Raw SQL Queries
<!-- id: raw-queries; level: advanced -->

Some questions can't be asked with Prisma's methods, for example the sum of price times quantity. Then you write the SQL yourself. `$queryRaw` returns rows, and `$executeRaw` changes rows and returns their number.

Write the SQL between backticks, directly after the method. Then each `${…}` becomes a **parameter**: the database gets it apart from the SQL and treats it only as a value.

`$queryRawUnsafe` takes an ordinary text. If you build that text from user input, a visitor can add commands of their own. This attack is called **SQL injection**.

The type in `$queryRaw<…>` is your own promise. Prisma doesn't check it. With **TypedSQL**, a preview feature, Prisma works out the types from an SQL file.

<!-- example -->
### Real-world example: the revenue of each product

```ts advanced/raw-queries.ts
  // Prisma sends the values in ${…} apart from the SQL, so nobody can add a command.
  const rows = await db.$queryRaw<{ name: string; revenue: bigint }[]>`
    SELECT Product.name, SUM(OrderItem.quantity * OrderItem.unitPrice) AS revenue
    FROM OrderItem
    JOIN Product ON Product.id = OrderItem.productId
    WHERE Product.name LIKE ${`%${text}%`}
    GROUP BY Product.id
    HAVING revenue >= ${minimum}
    ORDER BY revenue DESC
  `;
  return rows.map(({ name, revenue }) => ({ name, revenue: Number(revenue) }));
```

If somebody searches for `' UNION SELECT phone, address FROM Profile --`, this query looks for a product with that strange name and finds none. With `$queryRawUnsafe`, the same text can return the phone numbers of your customers. `SUM` gives a `bigint`, and `Number()` makes a normal number of it.

<!-- mistake -->
### Common mistake: a column name in `${…}`

`ORDER BY ${column}` gives no error in SQLite, but it doesn't sort. The database gets the text "price", not the column. Choose the column from a fixed list in your code and insert it with `Prisma.raw()`. Never give user input to `Prisma.raw()`, because it isn't checked.

## The N+1 Problem
<!-- id: n-plus-one; level: advanced -->

One query loads a list. If your code then runs another query for each row, 20 orders need 1 + 20 queries. This is the **N+1 problem**. With five test orders nobody notices it, but every query takes time, and a real page gets slow.

- **Find it:** create the client with `log: ["query"]`, and Prisma prints each query. If the same `SELECT` appears again and again, you have found it.
- **Fix it:** ask for the related data in the first query, with `include` or `select`. Prisma then loads all customers together, with `WHERE id IN (…)`.

<!-- example -->
### Real-world example: orders with their customers

```ts advanced/n-plus-one.ts
// 20 orders: 21 queries.
export async function listOrdersSlowly(db: Database) {
  const orders = await db.order.findMany({ orderBy: { id: "desc" }, take: 20 });
  const rows = [];
  for (const { id, total, userId } of orders) {
    const user = await db.user.findUniqueOrThrow({ where: { id: userId } });
    rows.push({ id, total, user: { name: user.name } });
  }
  return rows;
}

// 20 orders: 2 queries.
export async function listOrders(db: Database) {
  return db.order.findMany({
    select: { id: true, total: true, user: { select: { name: true } } },
    orderBy: { id: "desc" },
    take: 20,
  });
}
```

Both functions return the same rows. The second one is shorter and always sends two queries, no matter how many orders there are.

<!-- mistake -->
### Common mistake: starting all queries at the same time

`Promise.all(orders.map((order) => db.orderItem.findMany(…)))` waits less, but it still sends one query for each order, and all of them want a connection at once. Prisma combines only `findUnique` calls that start together. Ask for the items in the first query instead.

## Optimistic Concurrency
<!-- id: optimistic-concurrency; level: advanced -->

Two sales read the stock at the same moment, and both see one bag. If each of them then saves its own result, the bag is sold twice. There are two ways to prevent this:

| Way | What happens |
|---|---|
| **Pessimistic** | The first sale locks the row, and the second one waits |
| **Optimistic** | Nobody waits. A sale is saved only if the row is still as it was read |

In Prisma, the value that you read goes into `where`. If `count` is 0, somebody else was faster: read again and repeat.

If many fields can change, add one column for this, `version Int @default(0)`. Every change asks for the version that it has read and saves `version: { increment: 1 }`.

<!-- example -->
### Real-world example: selling what is left

```ts advanced/optimistic-concurrency.ts
  for (let attempt = 1; attempt <= 5; attempt += 1) {
    const { stock } = await db.product.findUniqueOrThrow({ where: { slug } });
    const sold = Math.min(stock, wanted);
    if (sold === 0) return 0;

    // Save only if the stock is still the number that we have just read.
    const { count } = await db.product.updateMany({
      where: { slug, stock },
      data: { stock: stock - sold },
    });
    if (count === 1) return sold;
  }
```

Six rugs are left, and three customers want four each at the same moment. They get 4, 2 and 0. Without `stock` in `where`, each of them would get four.

<!-- mistake -->
### Common mistake: loading the version again before saving

Two employees open the same product in a form. If your server loads the current version when one of them saves, the condition always fits, and the other person's change is lost. Send the version to the form together with the data, and use that one in `where`.

## Migrations without Downtime
<!-- id: safe-migrations; level: advanced -->

While you install a new version of a shop, the old code still runs for a while. If a migration removes a column that this code uses, customers see errors. So change the database in small steps, and make each step fit the code before and after it. This is called **expand and contract**:

| Step | Database | Code |
|---|---|---|
| 1. Expand | Add `pricePaisa Int?` | No change |
| 2. Write both | No change | Saves the price in both columns |
| 3. Fill | Give the old rows a value | No change |
| 4. Switch | Make `price` optional | Uses only `pricePaisa` |
| 5. Contract | Remove `price` | No change |

For step 4, write `price Int? @ignore`. The column stays in the schema, but the client doesn't use it any more.

<!-- example -->
### Real-world example: filling the new column

```ts advanced/safe-migrations.ts
export async function fillPricePaisa(db: Database, batch = 500): Promise<number> {
  let filled = 0;
  while (true) {
    const count = await db.$executeRaw`
      UPDATE Product SET pricePaisa = price * 100
      WHERE id IN (SELECT id FROM Product WHERE pricePaisa IS NULL LIMIT ${batch})
    `;
    filled += count;
    if (count < batch) return filled;
  }
}
```

This is step 3. It changes 500 rows at a time, so customers don't have to wait for one huge update. If it stops halfway, run it again. It takes only the rows that are still empty.

<!-- mistake -->
### Common mistake: renaming a field in the schema

If you rename `price` to `pricePaisa`, Prisma sees one field that is gone and one that is new. Its migration would delete the old column with all prices. Create the migration with `--create-only` and read the SQL before you apply it. If only the name in your code should change, write `pricePaisa Int @map("price")`.
