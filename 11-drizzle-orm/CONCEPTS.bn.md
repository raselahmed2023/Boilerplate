# Drizzle ORM-এর ধারণাসমূহ

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

Drizzle দিয়ে TypeScript-এই SQL Query লেখা যায়, আর প্রতিটি ফলাফলের Type আগে থেকেই জানা থাকে। এখানকার ধারণাগুলো একটি ছোট শিক্ষাপ্রতিষ্ঠানের তথ্য সংরক্ষণের কোড থেকে নেওয়া হয়েছে, যারা অনলাইনে কোর্স বিক্রি করে এবং প্রতিটি কোর্সে আসন সীমিত। ডেটাবেস হিসেবে আছে PostgreSQL।

<!-- contents -->
**প্রাথমিক স্তর:** [SQL-কে প্রাধান্য দেওয়া](#sql-কে-প্রাধান্য-দেওয়া) · [Drizzle বনাম Prisma](#drizzle-বনাম-prisma) · [Schema তৈরি করা](#schema-তৈরি-করা) · [Drizzle Kit ও Migration](#drizzle-kit-ও-migration) · [Type-সহ Query](#type-সহ-query)

**মধ্যম স্তর:** [Relation তৈরি করা](#relation-তৈরি-করা) · [Join ও Aggregation](#join-ও-aggregation) · [Relational Query API](#relational-query-api) · [Prepared Statement](#prepared-statement) · [Transaction](#transaction)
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
