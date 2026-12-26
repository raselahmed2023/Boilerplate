# Drizzle ORM concepts

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

Drizzle lets you write SQL queries in TypeScript, and it knows the type of every result. These concepts come from the data layer of a small school that sells online courses with a limited number of seats. The database is PostgreSQL.

<!-- contents -->
**Beginner:** [SQL-First Approach](#sql-first-approach) · [Drizzle vs Prisma](#drizzle-vs-prisma) · [Schema Definition](#schema-definition) · [Drizzle Kit and Migrations](#drizzle-kit-and-migrations) · [Type-Safe Queries](#type-safe-queries)

**Intermediate:** [Defining Relations](#defining-relations) · [Joins and Aggregations](#joins-and-aggregations) · [Relational Query API](#relational-query-api) · [Prepared Statements](#prepared-statements) · [Transactions](#transactions)

**Advanced:** [Raw SQL and Dynamic Queries](#raw-sql-and-dynamic-queries) · [Upserts](#upserts) · [CTEs and Window Functions](#ctes-and-window-functions) · [Cursor Pagination](#cursor-pagination) · [Row Locks](#row-locks)
<!-- /contents -->

## SQL-First Approach
<!-- id: sql-first; level: beginner -->

An **ORM** connects the tables of a database with the objects in your code. Many ORMs hide SQL behind their own methods. Drizzle does the opposite: its functions have the same names as SQL, such as `select`, `from`, `where` and `leftJoin`.

- If you know SQL, you can already read most Drizzle code.
- Each query becomes one SQL statement, so there are no hidden extra queries.
- For anything unusual, you can write SQL yourself with `sql`.

<!-- example -->
### Real-world example: finding students without orders

```ts src/services/reports.ts
    .select({ name: students.name, email: students.email })
    .from(students)
    .leftJoin(orders, eq(orders.studentId, students.id))
    .where(isNull(orders.id))
    .orderBy(students.id);
```

Read it aloud, and you have the SQL. Add `.toSQL()` to any query to see the exact text.

<!-- mistake -->
### Common mistake: building SQL by joining strings

`sql.raw("... where slug = '" + slug + "'")` lets a visitor add their own SQL. Write `` sql`... where slug = ${slug}` `` instead. Drizzle then sends the value separately, so it can never become part of the command.

## Drizzle vs Prisma
<!-- id: drizzle-vs-prisma; level: beginner -->

Both give you typed queries and migrations. They differ in how they work:

| Question | Drizzle | Prisma |
|---|---|---|
| Where is the schema? | In TypeScript | In its own file, `schema.prisma` |
| Is there a build step? | No | Yes, `prisma generate` |
| How do queries look? | Like SQL | Like nested objects |
| Who suits it? | People who like SQL | People who prefer not to write SQL |

Neither is better for every project. Choose Drizzle when you want control over the SQL, and Prisma when you want the simplest code for related data.

<!-- example -->
### Real-world example: types without a build step

```ts src/db/schema.ts
export type Course = typeof courses.$inferSelect;
export type NewCourse = typeof courses.$inferInsert;
```

When you add a column to `courses`, both types change at once. `NewCourse` has no `id`, because PostgreSQL creates it.

<!-- mistake -->
### Common mistake: using both in one project

Then two tools want to manage the same tables, and their migrations soon disagree. Pick one for each database.

## Schema Definition
<!-- id: schema-definition; level: beginner -->

You describe each table with `pgTable` for PostgreSQL. For SQLite there is `sqliteTable`, and for MySQL `mysqlTable`. The column types come from the matching package, such as `drizzle-orm/pg-core`.

| In Drizzle | In the database |
|---|---|
| `.notNull()` | A value is required |
| `.unique()` | No two rows can share the value |
| `.references(() => …)` | A foreign key to another table |
| `check(…)` | A rule that every row must follow |

<!-- example -->
### Real-world example: the courses table

```ts src/db/schema.ts
export const courses = pgTable(
  "courses",
  {
    id: id(),
    slug: text().notNull().unique(),
    title: text().notNull(),
    price: integer().notNull(),
    seats: integer().notNull(),
  },
  (table) => [
    index("courses_price_idx").on(table.price),
    check("courses_price_positive", sql`${table.price} > 0`),
    check("courses_seats_not_negative", sql`${table.seats} >= 0`),
  ],
);
```

Even if some code has a bug, the database refuses to store a negative number of seats.

<!-- mistake -->
### Common mistake: forgetting `notNull()`

Columns accept `null` unless you say otherwise. Then the type is `string | null`, and you have to check for `null` everywhere. Add `.notNull()` to every column that must have a value.

## Drizzle Kit and Migrations
<!-- id: migrations; level: beginner -->

A **migration** is a SQL file that takes the database from one version to the next. **Drizzle Kit** compares your schema with the last migration and writes the new file for you.

1. Change `src/db/schema.ts`.
2. Run `npm run generate`, and read the new file in `drizzle/`.
3. Run `npm run migrate` to apply it.

Commit the files in `drizzle/`. Every computer then builds the same database.

<!-- example -->
### Real-world example: a generated migration

```sql drizzle/0000_init.sql
CREATE TABLE "enrollments" (
	"student_id" integer NOT NULL,
	"course_id" integer NOT NULL,
	CONSTRAINT "enrollments_student_id_course_id_pk" PRIMARY KEY("student_id","course_id")
);
```

It is ordinary SQL, so you can check it before it touches real data.

<!-- mistake -->
### Common mistake: using `drizzle-kit push` on a real database

`push` changes the tables directly and leaves no file behind. It is handy for trying things out, but on a real database nobody can see what changed. Use migrations there, and never edit one that has already been applied.

## Type-Safe Queries
<!-- id: type-safe-queries; level: beginner -->

`select`, `insert`, `update` and `delete` do what they do in SQL. Conditions are functions, such as `eq` (equal), `lte` (at most) and `ilike` (matches a pattern, ignoring capital letters, where `%` stands for any text).

`returning()` gives back the changed rows. That saves a second query.

<!-- example -->
### Real-world example: a search with optional filters

```ts src/services/courses.ts
  // and() leaves out every condition that is undefined.
  const where = and(
    text ? ilike(courses.title, `%${text}%`) : undefined,
    maxPrice === undefined ? undefined : lte(courses.price, maxPrice),
    withSeats ? gt(courses.seats, 0) : undefined,
  );
```

TypeScript checks the values too. `lte(courses.price, "cheap")` is an error in your editor.

<!-- mistake -->
### Common mistake: `update` or `delete` without `where`

`db.delete(courses)` removes every course, just as in SQL. Write the `where` first, and use a transaction when you try something risky.

## Defining Relations
<!-- id: defining-relations; level: intermediate -->

A foreign key protects your data: an order can't belong to a student who doesn't exist. A **relation** is something else. It tells Drizzle how tables belong together, so that `db.query` can load them together.

| Kind | Example | How |
|---|---|---|
| One-to-one | A user and a profile | `one()` on both sides, with a unique key |
| One-to-many | A course and its lessons | `many()` and `one()` |
| Many-to-many | Students and courses | A table in between |

<!-- example -->
### Real-world example: a course and its lessons

```ts src/db/schema.ts
export const coursesRelations = relations(courses, ({ many }) => ({
  lessons: many(lessons),
  enrollments: many(enrollments),
}));

export const lessonsRelations = relations(lessons, ({ one }) => ({
  course: one(courses, { fields: [lessons.courseId], references: [courses.id] }),
}));
```

The side with the foreign key says which columns match. The other side only needs `many`.

<!-- mistake -->
### Common mistake: thinking that `relations` protects the data

`relations()` creates nothing in the database. Without `.references()` on the column, PostgreSQL would accept a lesson for a course that doesn't exist. You usually need both.

## Joins and Aggregations
<!-- id: joins-aggregations; level: intermediate -->

A **join** combines rows from two tables. An **aggregation**, such as `count` or `sum`, turns many rows into one number.

- `innerJoin` keeps only rows that match on both sides.
- `leftJoin` keeps every row on the left, even without a match.
- `groupBy` gives one result for each group, for example for each course.

<!-- example -->
### Real-world example: sales for each course

```ts src/services/reports.ts
    .from(courses)
    .leftJoin(orderItems, eq(orderItems.courseId, courses.id))
    .leftJoin(orders, and(eq(orders.id, orderItems.orderId), eq(orders.status, "paid")))
    .groupBy(courses.id)
```

With `leftJoin`, a course that nobody bought appears with 0 sales. With `innerJoin`, it would be missing.

<!-- mistake -->
### Common mistake: expecting `sum` to return a number

A sum can be larger than JavaScript can count exactly, so PostgreSQL sends it as text, and `sum()` gives you a string or `null`. Add `.mapWith(Number)` when the total is sure to be small enough. `count()` already returns a number.

## Relational Query API
<!-- id: relational-queries; level: intermediate -->

A join gives you flat rows, so a course with three lessons appears three times. `db.query` gives you nested objects instead: one course with a list of lessons. It still sends only one SQL statement.

- `columns` chooses the fields.
- `with` adds related data, as deep as you like.
- `where`, `orderBy` and `limit` also work inside `with`, for a list of related rows.

<!-- example -->
### Real-world example: a course page

```ts src/services/courses.ts
  return db.query.courses.findFirst({
    where: eq(courses.slug, slug),
    columns: { title: true, price: true },
    with: {
      lessons: {
        columns: { position: true, title: true },
        orderBy: (lesson) => asc(lesson.position),
      },
    },
  });
```

The result is ready to send to a web page, and its type lists exactly these fields.

<!-- mistake -->
### Common mistake: loading related data in a loop

One query for ten courses and then one query for the lessons of each makes eleven queries. This is called the **N+1 problem**, and it gets worse as the list grows. Ask for everything at once with `with`.

## Prepared Statements
<!-- id: prepared-statements; level: intermediate -->

Normally Drizzle builds the SQL text each time you run a query. With `prepare`, it does this once, and PostgreSQL can also reuse its own plan. Use this for queries that run very often.

`sql.placeholder("slug")` marks a value that comes later.

<!-- example -->
### Real-world example: finding a course by its address

```ts src/services/courses.ts
  const query = db
    .select()
    .from(courses)
    .where(eq(courses.slug, sql.placeholder("slug")))
    .prepare("find_course");

  return async (slug: string): Promise<Course | undefined> => {
    const [course] = await query.execute({ slug });
    return course;
  };
```

Call `prepareFindCourse(db)` once, when the app starts, and keep the function that it returns.

<!-- mistake -->
### Common mistake: preparing inside every request

If you call `prepare` each time, you do the same work again and gain nothing. Some connection poolers, such as older versions of PgBouncer, also don't support named statements, so check yours first.

## Transactions
<!-- id: transactions; level: intermediate -->

An order changes several tables: it takes seats, saves the order and enrolls the student. A **transaction** makes sure that all of this happens, or none of it.

Inside `db.transaction`, use `tx` instead of `db`. If the function throws an error, everything is undone.

<!-- example -->
### Real-world example: taking a seat safely

```ts src/services/orders.ts
      const [course] = await tx
        .update(courses)
        .set({ seats: sql`${courses.seats} - 1` })
        .where(and(eq(courses.slug, slug), gt(courses.seats, 0)))
        .returning({ courseId: courses.id, price: courses.price });
      // An error inside the function undoes everything.
      if (!course) throw new CourseError("NO_SEATS", `No seats left in "${slug}"`);
```

The check and the change are one statement. Two students who click at the same moment can't both get the last seat.

<!-- mistake -->
### Common mistake: using `db` inside a transaction

A query on `db` runs outside the transaction, so it isn't undone with the rest. It may even wait forever for the transaction to finish. Always use `tx` inside.

## Raw SQL and Dynamic Queries
<!-- id: raw-sql-and-dynamic-queries; level: advanced -->

PostgreSQL can do more than Drizzle has functions for. With the `sql` template, you write such a part yourself, in the middle of a normal query. What you put into `${}` decides how it is sent:

| In the template | What PostgreSQL gets |
|---|---|
| `${courses.price}` | The name of the column, in quotes |
| `${minLessons}` | `$1`, and the value separately |
| `${sql.raw(text)}` | The text itself, unchecked |

A **dynamic query** gets its parts while the program runs, because the visitor chooses the filters. Normally, TypeScript hides `where` and `having` after you have used them once. `.$dynamic()` keeps all methods, so you can still add a part inside an `if`.

<!-- example -->
### Real-world example: the visitor chooses the order

```ts advanced/dynamic-search.ts
  const order = Object.hasOwn(SORTS, sort) ? SORTS[sort as keyof typeof SORTS] : SORTS.price;
  let query = db
    .select({ title: courses.title, price: courses.price, lessons: count(lessons.id) })
    .from(courses)
    .leftJoin(lessons, eq(lessons.courseId, courses.id))
    .where(and(...words.map((word) => ilike(courses.title, `%${word}%`))))
    .groupBy(courses.id)
    .orderBy(order, courses.id)
    .$dynamic();

  if (minLessons) query = query.having(sql`count(${lessons.id}) >= ${minLessons}`);
  return query;
```

`sort` comes from the address of the page, so it can contain anything. The program only looks it up in `SORTS`, a fixed list. Text from a visitor never becomes part of the SQL.

<!-- mistake -->
### Common mistake: believing the type in `sql<number>`

`sql<number>` is only a promise to TypeScript, and nobody checks it. From a real server, `` sql<number>`count(*)` `` arrives as the text `"3"`, and `total + 1` gives `"31"`. The embedded PGlite gives a number, so your tests don't notice. Add `.mapWith(Number)`.

## Upserts
<!-- id: upserts; level: advanced -->

An **upsert** adds a row, or changes the one that already exists. If your program looks first and then writes, another request can add the same row in between. PostgreSQL does both in one statement, and Drizzle calls it `onConflictDoUpdate`:

- `target` is the column that has to be unique. The database needs a `UNIQUE` rule or a primary key for it.
- `set` lists what changes in the row that exists.
- `setWhere` is a condition. Rows that don't meet it stay as they are.

In the SQL, `excluded` is the row that couldn't be added. If the old row should simply stay, use `onConflictDoNothing()`.

<!-- example -->
### Real-world example: reading a price list

```ts advanced/upserts.ts
    .insert(courses)
    .values(list)
    .onConflictDoUpdate({
      target: courses.slug,
      // "excluded" is the row that couldn't be added. The seats aren't here, because students have taken some.
      set: { title: sql`excluded.title`, price: sql`excluded.price` },
      setWhere: sql`(${courses.title}, ${courses.price}) is distinct from (excluded.title, excluded.price)`,
    })
    .returning({ slug: courses.slug, price: courses.price, seats: courses.seats });
```

One statement handles the whole list. `returning` gives back only the courses that are new or different, so the school can check them. `is distinct from` compares like `<>`, but it also works with `NULL`.

<!-- mistake -->
### Common mistake: one value for all rows

`set: { price: list[0].price }` gives every course that exists the price of the first one. Use `excluded.price`, which belongs to each row. Also, a list may name each course only once. Otherwise PostgreSQL refuses it, because the statement "cannot affect row a second time".

## CTEs and Window Functions
<!-- id: ctes-and-window-functions; level: advanced -->

Some questions need two steps: first a total for each course, then a comparison of these totals. SQL has [`WITH`](../14-postgresql/CONCEPTS.md#subqueries-and-with) and [window functions](../14-postgresql/CONCEPTS.md#window-functions) for this. In Drizzle, you write them like this:

1. `db.$with("sales").as(…)` gives the first query a name. It doesn't run yet.
2. `db.with(sales)` puts it in front of the second query.
3. There you use `sales` like a table, with typed columns such as `sales.revenue`.

Drizzle has no functions for windows, so you write `rank() over (…)` with `sql`. All of it is sent as one statement.

<!-- example -->
### Real-world example: the place and the share of each course

```ts advanced/sales-ranking.ts
  return db
    .with(sales)
    .select({
      place: sql<number>`rank() over (order by ${sales.revenue} desc)`.mapWith(Number),
      title: sales.title,
      revenue: sales.revenue,
      percent: sql<number>`round(100.0 * ${sales.revenue} / sum(${sales.revenue}) over ())`.mapWith(Number),
    })
    .from(sales)
    .orderBy(desc(sales.revenue), sales.title);
```

`sales` holds one row for each course that was sold. `sum(…) over ()` adds up all of them, and each row still keeps its own revenue. If the web course earned ৳3,000 of ৳5,500, its row says place 1 and 55 percent.

<!-- mistake -->
### Common mistake: a calculated column without a name

Inside `$with`, `sum(orderItems.price)` has no name that the second query could use, and Drizzle stops with an error. Write `.as("revenue")` after it. Normal columns such as `courses.title` already have a name.

## Cursor Pagination
<!-- id: cursor-pagination; level: advanced -->

With `limit` and `offset`, PostgreSQL counts the rows of all earlier pages again before it reaches yours. And if somebody adds a course while you read, everything moves by one place, so you see a course twice.

A **cursor** is the place of the last row that you saw. The next page begins right after it.

| | `offset` | Cursor |
|---|---|---|
| Jump to page 7 | Yes | No, only to the next page |
| Later pages | Slower and slower | As fast as the first, with an index on the sorted columns |
| New rows | Move the pages | Don't move them |

So page numbers need `offset`, and a "Show more" button works better with a cursor.

<!-- example -->
### Real-world example: more courses, sorted by price

```ts advanced/cursor-pages.ts
  const rows = await db
    .select()
    .from(courses)
    .where(cursor && sql`(${courses.price}, ${courses.id}) > (${cursor.price}, ${cursor.id})`)
    .orderBy(asc(courses.price), asc(courses.id))
    .limit(limit + 1);

  const page = rows.slice(0, limit);
  const last = page.at(-1);
  const next: Cursor | undefined = last && rows.length > limit ? { price: last.price, id: last.id } : undefined;
```

PostgreSQL compares the prices first, and the ids only when the prices are equal. The query asks for one row too many, to learn whether there is another page. The browser sends `next` back when the visitor wants more.

<!-- mistake -->
### Common mistake: a cursor that isn't unique

If the cursor holds only the price, the next page begins with `price > 2500`. Every other course that costs ৳2,500 is then missing. Put a unique column such as `id` at the end of both the `orderBy` and the cursor.

## Row Locks
<!-- id: row-locks; level: advanced -->

A **row lock** stops other transactions from changing a row until yours ends. An `update` locks its rows by itself. If you read first and decide in your program, ask for the lock with `.for("update")`:

| In Drizzle | If another transaction has the lock |
|---|---|
| `.for("update")` | Waits for it |
| `.for("update", { noWait: true })` | Stops with an error at once |
| `.for("update", { skipLocked: true })` | Leaves the row out and takes the next one |

A normal `select` doesn't ask for a lock, so it never waits for one. The embedded PGlite has a single connection, so you only see the waiting on a real server.

<!-- example -->
### Real-world example: a queue for several workers

```ts advanced/row-locks.ts
    const [lesson] = await tx
      .select({ id: lessons.id, title: lessons.title })
      .from(lessons)
      .where(eq(lessons.minutes, 0))
      .orderBy(asc(lessons.id))
      .limit(1)
      .for("update", { skipLocked: true });
    if (!lesson) return undefined;

    const minutes = await measure(lesson.title);
    await tx.update(lessons).set({ minutes }).where(eq(lessons.id, lesson.id));
```

A lesson with 0 minutes waits for somebody to measure its video. While one worker measures the first lesson, a second worker gets the next one. If the measuring fails, the transaction is undone and the lesson is back in the queue. `reserveForTeam` in the same file uses the lock that waits, for the last seats of a course.

<!-- mistake -->
### Common mistake: a lock outside a transaction

The lock ends with its transaction. With `db.select()…for("update")` alone, this is right after the query, so it protects nothing. Read and write with the same `tx`. Keep the transaction short too, because others wait for it, and it keeps a connection busy.
