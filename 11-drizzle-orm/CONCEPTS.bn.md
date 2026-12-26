# Drizzle ORM-এর ধারণাসমূহ

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

Drizzle দিয়ে TypeScript-এই SQL Query লেখা যায়, আর প্রতিটি ফলাফলের Type আগে থেকেই জানা থাকে। এখানকার ধারণাগুলো একটি ছোট শিক্ষাপ্রতিষ্ঠানের তথ্য সংরক্ষণের কোড থেকে নেওয়া হয়েছে, যারা অনলাইনে কোর্স বিক্রি করে এবং প্রতিটি কোর্সে আসন সীমিত। ডেটাবেস হিসেবে আছে PostgreSQL।

<!-- contents -->
**প্রাথমিক স্তর:** [SQL-কে প্রাধান্য দেওয়া](#sql-কে-প্রাধান্য-দেওয়া) · [Drizzle বনাম Prisma](#drizzle-বনাম-prisma) · [Schema তৈরি করা](#schema-তৈরি-করা) · [Drizzle Kit ও Migration](#drizzle-kit-ও-migration) · [Type-সহ Query](#type-সহ-query)

**মধ্যম স্তর:** [Relation তৈরি করা](#relation-তৈরি-করা) · [Join ও Aggregation](#join-ও-aggregation) · [Relational Query API](#relational-query-api) · [Prepared Statement](#prepared-statement) · [Transaction](#transaction)

**উচ্চতর স্তর:** [নিজের লেখা SQL ও Dynamic Query](#নিজের-লেখা-sql-ও-dynamic-query) · [Upsert](#upsert) · [CTE ও Window Function](#cte-ও-window-function) · [Cursor দিয়ে পাতা ভাগ করা](#cursor-দিয়ে-পাতা-ভাগ-করা) · [সারিতে Lock দেওয়া](#সারিতে-lock-দেওয়া)
<!-- /contents -->

## SQL-কে প্রাধান্য দেওয়া
<!-- id: sql-first; level: beginner -->

**ORM** ডেটাবেসের টেবিলের সঙ্গে কোডের Object-এর সম্পর্ক তৈরি করে। অনেক ORM নিজের Method-এর আড়ালে SQL লুকিয়ে রাখে। Drizzle করে ঠিক উল্টোটা। এর Function-গুলোর নাম SQL-এর মতোই, যেমন `select`, `from`, `where` ও `leftJoin`।

- SQL জানা থাকলে Drizzle-এর বেশির ভাগ কোড এমনিতেই বোঝা যায়।
- প্রতিটি Query থেকে একটিই SQL তৈরি হয়, আড়ালে বাড়তি কোনো Query চলে না।
- ব্যতিক্রমী কিছু দরকার হলে `sql` ব্যবহার করে নিজেই SQL লেখা যায়।

<!-- example -->
### বাস্তব উদাহরণ: যেসব শিক্ষার্থী এখনো কিছু কেনেনি

```ts src/services/reports.ts
    .select({ name: students.name, email: students.email })
    .from(students)
    .leftJoin(orders, eq(orders.studentId, students.id))
    .where(isNull(orders.id))
    .orderBy(students.id);
```

কোডটি জোরে পড়লেই SQL-টি বোঝা যায়। যেকোনো Query-র শেষে `.toSQL()` যোগ করলে হুবহু SQL-টি দেখতে পাবেন।

<!-- mistake -->
### সাধারণ ভুল: লেখা জোড়া দিয়ে SQL বানানো

`sql.raw("... where slug = '" + slug + "'")` লিখলে বাইরের কেউ এর ভেতর নিজের SQL ঢুকিয়ে দিতে পারে। এর বদলে `` sql`... where slug = ${slug}` `` লিখুন। তখন Drizzle মানটি আলাদা করে পাঠায়, তাই তা কখনো নির্দেশের অংশ হতে পারে না।

## Drizzle বনাম Prisma
<!-- id: drizzle-vs-prisma; level: beginner -->

দুটিতেই Type-সহ Query লেখা ও Migration চালানো যায়। পার্থক্য হলো কাজের ধরনে:

| প্রশ্ন | Drizzle | Prisma |
|---|---|---|
| Schema কোথায় থাকে? | TypeScript-এ | নিজস্ব ফাইল `schema.prisma`-তে |
| আলাদা করে কিছু তৈরি করতে হয়? | না | হ্যাঁ, `prisma generate` |
| Query দেখতে কেমন? | SQL-এর মতো | একটির ভেতর আরেকটি Object-এর মতো |
| কাদের জন্য মানানসই? | যাঁরা SQL পছন্দ করেন | যাঁরা SQL লিখতে চান না |

সব প্রকল্পের জন্য কোনো একটি সেরা নয়। SQL নিজের নিয়ন্ত্রণে রাখতে চাইলে Drizzle নিন, আর সম্পর্কযুক্ত তথ্য সবচেয়ে সহজ কোডে সামলাতে চাইলে Prisma।

<!-- example -->
### বাস্তব উদাহরণ: বাড়তি ধাপ ছাড়াই Type পাওয়া

```ts src/db/schema.ts
export type Course = typeof courses.$inferSelect;
export type NewCourse = typeof courses.$inferInsert;
```

`courses`-এ নতুন কলাম যোগ করলে সঙ্গে সঙ্গে দুটি Type-ই বদলে যায়। `NewCourse`-এ `id` দিতে হয় না, কারণ PostgreSQL নিজেই তা তৈরি করে।

<!-- mistake -->
### সাধারণ ভুল: একই প্রকল্পে দুটিই ব্যবহার করা

তখন দুটি টুল একই টেবিল সামলাতে চায়, আর অল্প দিনেই তাদের Migration-এ গরমিল দেখা দেয়। প্রতিটি ডেটাবেসের জন্য যেকোনো একটি বেছে নিন।

## Schema তৈরি করা
<!-- id: schema-definition; level: beginner -->

PostgreSQL-এর প্রতিটি টেবিলের বর্ণনা লেখা হয় `pgTable` দিয়ে। SQLite-এর জন্য আছে `sqliteTable`, আর MySQL-এর জন্য `mysqlTable`। কলামের ধরনগুলো আসে সেই ডেটাবেসের নিজস্ব Package থেকে, যেমন `drizzle-orm/pg-core`।

| Drizzle-এ | ডেটাবেসে |
|---|---|
| `.notNull()` | মান দিতেই হবে |
| `.unique()` | একই মান দুই সারিতে থাকতে পারবে না |
| `.references(() => …)` | অন্য টেবিলের দিকে নির্দেশ করা Foreign Key |
| `check(…)` | এমন নিয়ম, যা প্রতিটি সারিকে মানতে হবে |

<!-- example -->
### বাস্তব উদাহরণ: কোর্সের টেবিল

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

কোডে কোনো ভুল থাকলেও ডেটাবেস কখনো শূন্যের কম আসনসংখ্যা জমা রাখবে না।

<!-- mistake -->
### সাধারণ ভুল: `notNull()` লিখতে ভুলে যাওয়া

আলাদা করে না বললে প্রতিটি কলামই `null` গ্রহণ করে। তখন Type হয়ে যায় `string | null`, আর সব জায়গায় `null` কি না যাচাই করতে হয়। যে কলামে মান থাকা জরুরি, তাতে `.notNull()` যোগ করুন।

## Drizzle Kit ও Migration
<!-- id: migrations; level: beginner -->

**Migration** হলো একটি SQL ফাইল, যা ডেটাবেসকে এক সংস্করণ থেকে পরের সংস্করণে নিয়ে যায়। **Drizzle Kit** আপনার Schema-র সঙ্গে সবশেষ Migration মিলিয়ে দেখে নতুন ফাইলটি নিজেই লিখে দেয়।

1. `src/db/schema.ts` ফাইলে পরিবর্তন করুন।
2. `npm run generate` চালিয়ে `drizzle/` ফোল্ডারের নতুন ফাইলটি পড়ে দেখুন।
3. `npm run migrate` চালিয়ে তা ডেটাবেসে প্রয়োগ করুন।

`drizzle/`-এর ফাইলগুলো Commit করুন। তাহলে সব কম্পিউটারে একই রকম ডেটাবেস তৈরি হবে।

<!-- example -->
### বাস্তব উদাহরণ: নিজে থেকে তৈরি হওয়া Migration

```sql drizzle/0000_init.sql
CREATE TABLE "enrollments" (
	"student_id" integer NOT NULL,
	"course_id" integer NOT NULL,
	CONSTRAINT "enrollments_student_id_course_id_pk" PRIMARY KEY("student_id","course_id")
);
```

এটি সাধারণ SQL, তাই সত্যিকারের তথ্যে হাত পড়ার আগেই যাচাই করে নেওয়া যায়।

<!-- mistake -->
### সাধারণ ভুল: সত্যিকারের ডেটাবেসে `drizzle-kit push` চালানো

`push` সরাসরি টেবিল বদলে দেয়, কিন্তু কোনো ফাইল রেখে যায় না। পরীক্ষা-নিরীক্ষার সময় এটি সুবিধাজনক, তবে সত্যিকারের ডেটাবেসে কী বদলেছে তা পরে আর কেউ জানতে পারে না। সেখানে Migration ব্যবহার করুন, আর একবার প্রয়োগ করা Migration কখনো বদলাবেন না।

## Type-সহ Query
<!-- id: type-safe-queries; level: beginner -->

`select`, `insert`, `update` ও `delete` SQL-এর মতোই কাজ করে। শর্ত লেখার জন্য আছে Function, যেমন `eq` (সমান), `lte` (সর্বোচ্চ এত) এবং `ilike` (বড়-ছোট হাতের অক্ষর না দেখে একটি নমুনার সঙ্গে মেলানো, যেখানে `%` মানে যেকোনো লেখা)।

`returning()` বদলে যাওয়া সারিগুলো ফেরত দেয়, তাই দ্বিতীয়বার Query করতে হয় না।

<!-- example -->
### বাস্তব উদাহরণ: ইচ্ছামতো শর্ত দিয়ে খোঁজা

```ts src/services/courses.ts
  // and() leaves out every condition that is undefined.
  const where = and(
    text ? ilike(courses.title, `%${text}%`) : undefined,
    maxPrice === undefined ? undefined : lte(courses.price, maxPrice),
    withSeats ? gt(courses.seats, 0) : undefined,
  );
```

TypeScript মানগুলোও যাচাই করে। `lte(courses.price, "cheap")` লিখলে Editor-এই ভুল দেখা যাবে।

<!-- mistake -->
### সাধারণ ভুল: `where` ছাড়া `update` বা `delete`

SQL-এর মতোই `db.delete(courses)` সব কোর্স মুছে ফেলে। আগে `where` লিখে নিন, আর ঝুঁকিপূর্ণ কিছু করার সময় Transaction ব্যবহার করুন।

## Relation তৈরি করা
<!-- id: defining-relations; level: intermediate -->

Foreign Key তথ্যকে সুরক্ষা দেয়: যে শিক্ষার্থীর অস্তিত্বই নেই, তার নামে অর্ডার জমা হতে পারে না। **Relation** অন্য জিনিস। এটি Drizzle-কে জানায় কোন টেবিলের সঙ্গে কোনটির সম্পর্ক, যাতে `db.query` সেগুলো একসঙ্গে আনতে পারে।

| ধরন | উদাহরণ | উপায় |
|---|---|---|
| One-to-one | একজন ব্যবহারকারী ও তাঁর প্রোফাইল | দুই পাশেই `one()`, সঙ্গে Unique Key |
| One-to-many | একটি কোর্স ও তার পাঠগুলো | `many()` ও `one()` |
| Many-to-many | শিক্ষার্থী ও কোর্স | মাঝখানে আরেকটি টেবিল |

<!-- example -->
### বাস্তব উদাহরণ: কোর্স ও তার পাঠ

```ts src/db/schema.ts
export const coursesRelations = relations(courses, ({ many }) => ({
  lessons: many(lessons),
  enrollments: many(enrollments),
}));

export const lessonsRelations = relations(lessons, ({ one }) => ({
  course: one(courses, { fields: [lessons.courseId], references: [courses.id] }),
}));
```

যে পাশে Foreign Key আছে, সেখানে লিখতে হয় কোন কলামের সঙ্গে কোনটি মিলবে। অন্য পাশে শুধু `many` লিখলেই চলে।

<!-- mistake -->
### সাধারণ ভুল: `relations` তথ্যকে সুরক্ষা দেয় ভাবা

`relations()` ডেটাবেসে কিছুই তৈরি করে না। কলামে `.references()` না থাকলে অস্তিত্বহীন কোর্সের পাঠও PostgreSQL জমা নিয়ে নেবে। সাধারণত দুটিই দরকার হয়।

## Join ও Aggregation
<!-- id: joins-aggregations; level: intermediate -->

**Join** দুটি টেবিলের সারি একসঙ্গে জুড়ে দেয়। আর `count` বা `sum`-এর মতো **Aggregation** অনেকগুলো সারি থেকে একটি সংখ্যা বের করে।

- `innerJoin` শুধু সেই সারিগুলো রাখে, যেগুলো দুই পাশেই মেলে।
- `leftJoin` বাঁ পাশের সব সারি রাখে, মিল না থাকলেও।
- `groupBy` প্রতিটি দলের জন্য একটি করে ফল দেয়, যেমন প্রতিটি কোর্সের জন্য একটি।

<!-- example -->
### বাস্তব উদাহরণ: কোন কোর্স কত বিক্রি হলো

```ts src/services/reports.ts
    .from(courses)
    .leftJoin(orderItems, eq(orderItems.courseId, courses.id))
    .leftJoin(orders, and(eq(orders.id, orderItems.orderId), eq(orders.status, "paid")))
    .groupBy(courses.id)
```

`leftJoin` থাকায় যে কোর্স কেউ কেনেনি, সেটিও শূন্য বিক্রিসহ দেখা যায়। `innerJoin` দিলে সেটি তালিকাতেই থাকত না।

<!-- mistake -->
### সাধারণ ভুল: `sum` থেকে সংখ্যা পাওয়ার আশা করা

যোগফল এত বড় হতে পারে যে JavaScript তা নির্ভুলভাবে রাখতে পারে না। তাই PostgreSQL এটি লেখা হিসেবে পাঠায়, আর `sum()` থেকে পাওয়া যায় String অথবা `null`। যোগফল নিশ্চিতভাবেই ছোট হলে `.mapWith(Number)` যোগ করুন। তবে `count()` থেকে সংখ্যাই পাওয়া যায়।

## Relational Query API
<!-- id: relational-queries; level: intermediate -->

Join থেকে পাওয়া যায় সমতল সারি, তাই তিনটি পাঠ থাকলে একই কোর্স তিনবার আসে। `db.query` দেয় সাজানো Object: একটি কোর্স, আর তার ভেতরে পাঠের তালিকা। এর জন্যও মাত্র একটি SQL পাঠানো হয়।

- `columns` দিয়ে কোন কোন কলাম লাগবে তা বেছে নেওয়া হয়।
- `with` সম্পর্কযুক্ত তথ্য যোগ করে, যত গভীর পর্যন্ত দরকার।
- সম্পর্কযুক্ত সারির তালিকার জন্য `with`-এর ভেতরেও `where`, `orderBy` ও `limit` কাজ করে।

<!-- example -->
### বাস্তব উদাহরণ: একটি কোর্সের পাতা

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

ফলাফলটি সরাসরি ওয়েব পাতায় পাঠানো যায়, আর এর Type-এ ঠিক এই তথ্যগুলোই থাকে।

<!-- mistake -->
### সাধারণ ভুল: লুপের ভেতরে সম্পর্কযুক্ত তথ্য আনা

দশটি কোর্সের জন্য একটি Query, তারপর প্রতিটির পাঠের জন্য আরও একটি করে, মোট এগারোটি Query হয়ে যায়। একে বলে **N+1 সমস্যা**, আর তালিকা যত বড় হয় সমস্যাও তত বাড়ে। `with` দিয়ে সব একবারেই চেয়ে নিন।

## Prepared Statement
<!-- id: prepared-statements; level: intermediate -->

সাধারণত প্রতিবার Query চালানোর সময় Drizzle নতুন করে SQL তৈরি করে। `prepare` ব্যবহার করলে কাজটি একবারই হয়, আর PostgreSQL-ও তার নিজের পরিকল্পনা আবার ব্যবহার করতে পারে। যেসব Query খুব ঘন ঘন চলে, সেগুলোর জন্য এটি কাজে লাগান।

`sql.placeholder("slug")` বোঝায় যে মানটি পরে দেওয়া হবে।

<!-- example -->
### বাস্তব উদাহরণ: ঠিকানা দিয়ে কোর্স খোঁজা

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

অ্যাপ চালু হওয়ার সময় একবার `prepareFindCourse(db)` চালান এবং যে Function ফেরত আসে সেটি রেখে দিন।

<!-- mistake -->
### সাধারণ ভুল: প্রতিটি অনুরোধে `prepare` করা

প্রতিবার `prepare` করলে একই কাজ বারবার হয়, কোনো লাভ হয় না। আবার PgBouncer-এর পুরোনো সংস্করণের মতো কিছু Connection Pooler নামসহ Statement সমর্থন করে না। তাই আগে আপনারটি যাচাই করে নিন।

## Transaction
<!-- id: transactions; level: intermediate -->

একটি অর্ডারে কয়েকটি টেবিল বদলায়: আসন কমে, অর্ডার জমা হয়, আর শিক্ষার্থী কোর্সে যুক্ত হয়। **Transaction** নিশ্চিত করে যে এর সবগুলোই ঘটবে, না হলে একটিও ঘটবে না।

`db.transaction`-এর ভেতরে `db`-র বদলে `tx` ব্যবহার করুন। Function-টি কোনো Error দিলে সবকিছু আগের অবস্থায় ফিরে যায়।

<!-- example -->
### বাস্তব উদাহরণ: নিরাপদে একটি আসন নেওয়া

```ts src/services/orders.ts
      const [course] = await tx
        .update(courses)
        .set({ seats: sql`${courses.seats} - 1` })
        .where(and(eq(courses.slug, slug), gt(courses.seats, 0)))
        .returning({ courseId: courses.id, price: courses.price });
      // An error inside the function undoes everything.
      if (!course) throw new CourseError("NO_SEATS", `No seats left in "${slug}"`);
```

যাচাই ও পরিবর্তন একই নির্দেশে হয়। তাই দুজন শিক্ষার্থী একই মুহূর্তে ক্লিক করলেও শেষ আসনটি দুজনই পেতে পারে না।

<!-- mistake -->
### সাধারণ ভুল: Transaction-এর ভেতরে `db` ব্যবহার করা

`db` দিয়ে চালানো Query Transaction-এর বাইরে থাকে, তাই বাকি সব বাতিল হলেও সেটি থেকে যায়। এমনকি Transaction শেষ হওয়ার অপেক্ষায় সেটি চিরকাল আটকেও থাকতে পারে। ভেতরে সব সময় `tx` ব্যবহার করুন।

## নিজের লেখা SQL ও Dynamic Query
<!-- id: raw-sql-and-dynamic-queries; level: advanced -->

PostgreSQL এমন অনেক কিছু পারে, যার জন্য Drizzle-এ আলাদা Function নেই। `sql` Template দিয়ে সেই অংশটুকু সাধারণ Query-র মাঝখানেই নিজে লিখে নেওয়া যায়। `${}`-এর ভেতরে কী আছে, তার ওপর নির্ভর করে সেটি কীভাবে পাঠানো হবে:

| Template-এ যা লেখা | PostgreSQL যা পায় |
|---|---|
| `${courses.price}` | উদ্ধৃতিচিহ্নের ভেতরে কলামের নাম |
| `${minLessons}` | `$1`, আর মানটি আলাদা করে |
| `${sql.raw(text)}` | হুবহু লেখাটি, কোনো যাচাই ছাড়াই |

**Dynamic Query**-র অংশগুলো ঠিক হয় প্রোগ্রাম চলার সময়, কারণ কোন শর্তে খোঁজা হবে তা বেছে নেন ব্যবহারকারী। সাধারণত `where` বা `having` একবার লিখলে TypeScript সেটি আর লিখতে দেয় না। `.$dynamic()` দিলে সব Method থেকে যায়, তাই পরে `if`-এর ভেতরেও নতুন অংশ যোগ করা যায়।

<!-- example -->
### বাস্তব উদাহরণ: কোন ক্রমে সাজানো হবে তা ব্যবহারকারী ঠিক করেন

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

`sort` আসে পৃষ্ঠার ঠিকানা থেকে, তাই এতে যেকোনো কিছু থাকতে পারে। প্রোগ্রাম শুধু নির্দিষ্ট একটি তালিকায়, অর্থাৎ `SORTS`-এ সেটি খোঁজে। ব্যবহারকারীর লেখা কখনো SQL-এর অংশ হয় না।

<!-- mistake -->
### সাধারণ ভুল: `sql<number>`-এর Type বিশ্বাস করা

`sql<number>` হলো TypeScript-কে দেওয়া একটি কথা মাত্র, তা ঠিক কি না কেউ যাচাই করে না। সত্যিকারের সার্ভার থেকে `` sql<number>`count(*)` `` আসে `"3"` লেখা হিসেবে, তখন `total + 1`-এর ফল হয় `"31"`। ভেতরের PGlite কিন্তু সংখ্যাই দেয়, তাই পরীক্ষায় ভুলটি ধরা পড়ে না। সঙ্গে `.mapWith(Number)` যোগ করুন।

## Upsert
<!-- id: upserts; level: advanced -->

**Upsert** নতুন সারি যোগ করে, আর সারিটি আগে থেকে থাকলে সেটিই বদলায়। প্রোগ্রাম আগে খুঁজে দেখে পরে লিখলে মাঝখানে অন্য কোনো অনুরোধ একই সারি যোগ করে ফেলতে পারে। PostgreSQL দুটি কাজ একটি নির্দেশেই করে। Drizzle-এ এর নাম `onConflictDoUpdate`:

- `target` হলো সেই কলাম, যার মান একবারের বেশি থাকতে পারে না। ডেটাবেসে তার জন্য `UNIQUE` নিয়ম বা Primary Key থাকতে হবে।
- আগে থেকে থাকা সারিতে কী কী বদলাবে, তা লেখা হয় `set`-এ।
- `setWhere` একটি শর্ত। যে সারি শর্তটি পূরণ করে না, সেটি আগের মতোই থাকে।

যে সারিটি যোগ করা যায়নি, SQL-এ তার নাম `excluded`। পুরোনো সারিটি যেমন আছে তেমনই রাখতে চাইলে `onConflictDoNothing()` ব্যবহার করুন।

<!-- example -->
### বাস্তব উদাহরণ: দামের তালিকা থেকে তথ্য নেওয়া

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

পুরো তালিকার জন্য একটি নির্দেশই যথেষ্ট। `returning` শুধু নতুন বা বদলে যাওয়া কোর্সগুলো ফেরত দেয়, তাই প্রতিষ্ঠান সেগুলো মিলিয়ে দেখতে পারে। `is distinct from` কাজ করে `<>`-এর মতোই, তবে `NULL` থাকলেও ঠিক ফল দেয়।

<!-- mistake -->
### সাধারণ ভুল: সব সারির জন্য একই মান দেওয়া

`set: { price: list[0].price }` লিখলে আগে থেকে থাকা প্রতিটি কোর্সের দাম হয়ে যায় তালিকার প্রথম কোর্সের দাম। `excluded.price` লিখুন, সেটি প্রতিটি সারির নিজের মান। আরেকটি কথা: তালিকায় একটি কোর্স একবারই থাকতে পারে। দুবার থাকলে PostgreSQL পুরো তালিকাই ফিরিয়ে দেয়, আর বার্তা আসে `cannot affect row a second time`।

## CTE ও Window Function
<!-- id: ctes-and-window-functions; level: advanced -->

কিছু প্রশ্নের উত্তর পেতে দুটি ধাপ লাগে: আগে প্রতিটি কোর্সের মোট আয়, তারপর সেই যোগফলগুলোর তুলনা। এর জন্য SQL-এ আছে [`WITH`](../14-postgresql/CONCEPTS.bn.md#subquery-ও-with) ও [Window Function](../14-postgresql/CONCEPTS.bn.md#window-function)। Drizzle-এ এগুলো লিখতে হয় এভাবে:

1. `db.$with("sales").as(…)` প্রথম Query-টির একটি নাম দেয়। তখনো সেটি চলে না।
2. `db.with(sales)` সেটিকে দ্বিতীয় Query-র সামনে বসায়।
3. সেখানে `sales` ব্যবহার করা যায় টেবিলের মতো, আর `sales.revenue`-এর মতো কলামগুলোর Type-ও জানা থাকে।

Window-এর জন্য Drizzle-এ কোনো Function নেই, তাই `rank() over (…)` লিখতে হয় `sql` দিয়ে। সবকিছু মিলে একটি নির্দেশই পাঠানো হয়।

<!-- example -->
### বাস্তব উদাহরণ: প্রতিটি কোর্সের স্থান ও আয়ের অংশ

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

বিক্রি হওয়া প্রতিটি কোর্সের জন্য `sales`-এ একটি করে সারি আছে। `sum(…) over ()` সবগুলোর আয় যোগ করে, তবু প্রতিটি সারিতে তার নিজের আয় থেকে যায়। মোট ৳৫,৫০০ আয়ের মধ্যে ওয়েব কোর্সটি থেকে ৳৩,০০০ এলে তার সারিতে থাকে প্রথম স্থান ও ৫৫ শতাংশ।

<!-- mistake -->
### সাধারণ ভুল: হিসাব করা কলামের নাম না দেওয়া

`$with`-এর ভেতরে `sum(orderItems.price)`-এর এমন কোনো নাম নেই, যা দ্বিতীয় Query ব্যবহার করতে পারে। তাই Drizzle ত্রুটি দিয়ে থেমে যায়। এর পরে `.as("revenue")` লিখুন। `courses.title`-এর মতো সাধারণ কলামের নাম আগে থেকেই থাকে।

## Cursor দিয়ে পাতা ভাগ করা
<!-- id: cursor-pagination; level: advanced -->

`limit` ও `offset` ব্যবহার করলে আপনার পাতায় পৌঁছানোর আগে PostgreSQL-কে প্রতিবার আগের সব পাতার সারি গুনে আসতে হয়। আবার আপনি পড়ার সময় কেউ নতুন কোর্স যোগ করলে সবকিছু এক ঘর সরে যায়, ফলে একই কোর্স দুবার দেখা যায়।

**Cursor** মানে সবশেষে দেখা সারিটির অবস্থান। পরের পাতা শুরু হয় ঠিক তার পর থেকে।

| | `offset` | Cursor |
|---|---|---|
| সরাসরি ৭ নম্বর পাতায় যাওয়া | যায় | যায় না, শুধু পরের পাতায় যাওয়া যায় |
| পেছনের দিকের পাতা | ক্রমেই ধীর হয় | প্রথম পাতার মতোই দ্রুত, যদি সাজানোর কলামগুলোতে Index থাকে |
| নতুন সারি এলে | পাতাগুলো সরে যায় | সরে না |

তাই পাতার নম্বর দেখাতে চাইলে `offset` লাগবে, আর "আরও দেখুন" বোতামের জন্য Cursor বেশি ভালো।

<!-- example -->
### বাস্তব উদাহরণ: দামের ক্রমে আরও কোর্স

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

PostgreSQL আগে দাম মেলায়, আর দাম সমান হলে তবেই `id` দেখে। পরের পাতা আছে কি না জানার জন্য Query-টি একটি সারি বেশি চায়। ব্যবহারকারী আরও দেখতে চাইলে ব্রাউজার `next` আবার পাঠিয়ে দেয়।

<!-- mistake -->
### সাধারণ ভুল: এমন Cursor, যা একাধিক সারিতে মেলে

Cursor-এ শুধু দাম থাকলে পরের পাতা শুরু হয় `price > 2500` দিয়ে। তখন ৳২,৫০০ দামের বাকি সব কোর্স বাদ পড়ে যায়। `orderBy` ও Cursor দুটিরই শেষে `id`-এর মতো একটি Unique কলাম রাখুন।

## সারিতে Lock দেওয়া
<!-- id: row-locks; level: advanced -->

**Row Lock** থাকলে আপনার Transaction শেষ না হওয়া পর্যন্ত অন্য কোনো Transaction সারিটি বদলাতে পারে না। `update` তার সারিগুলোতে নিজেই Lock দেয়। কিন্তু আগে সারিটি পড়ে তারপর প্রোগ্রামে সিদ্ধান্ত নিলে `.for("update")` দিয়ে Lock চেয়ে নিতে হয়:

| Drizzle-এ যা লিখবেন | Lock অন্য কোনো Transaction-এর হাতে থাকলে |
|---|---|
| `.for("update")` | অপেক্ষা করে |
| `.for("update", { noWait: true })` | তখনই ত্রুটি দিয়ে থেমে যায় |
| `.for("update", { skipLocked: true })` | সারিটি বাদ দিয়ে পরেরটি নেয় |

সাধারণ `select` কোনো Lock চায় না, তাই তাকে অপেক্ষাও করতে হয় না। ভেতরের PGlite-এর সংযোগ মাত্র একটি। তাই অপেক্ষার ব্যাপারটি দেখা যায় শুধু সত্যিকারের সার্ভারে।

<!-- example -->
### বাস্তব উদাহরণ: কয়েকজন Worker-এর জন্য একটি কাজের সারি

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

যে পাঠের সময় ০ মিনিট লেখা, তার ভিডিওর দৈর্ঘ্য এখনো মাপা বাকি। একজন Worker প্রথম পাঠটি মাপার সময় দ্বিতীয় জন পেয়ে যায় পরেরটি। মাপতে গিয়ে ত্রুটি হলে Transaction বাতিল হয়, আর পাঠটি আবার কাজের তালিকায় ফিরে আসে। একই ফাইলের `reserveForTeam` ব্যবহার করে অপেক্ষা করার Lock, একটি কোর্সের শেষ আসনগুলোর জন্য।

<!-- mistake -->
### সাধারণ ভুল: Transaction-এর বাইরে Lock দেওয়া

Transaction শেষ হলে Lock-ও শেষ। শুধু `db.select()…for("update")` লিখলে Query-টি শেষ হওয়ামাত্রই Lock চলে যায়, তাই কিছুই রক্ষা হয় না। একই `tx` দিয়ে পড়ুন ও লিখুন। Transaction ছোটও রাখুন, কারণ অন্যরা তার জন্য অপেক্ষা করে, আর একটি সংযোগও ততক্ষণ আটকে থাকে।
