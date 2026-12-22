# Prisma ORM-এর ধারণাসমূহ

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

Prisma থাকলে SQL না লিখে TypeScript-এর Type-সহ Method দিয়েই ডেটাবেসের কাজ করা যায়। এখানকার ধারণাগুলো একটি অনলাইন দোকানের তথ্য সংরক্ষণের কোড থেকে নেওয়া হয়েছে, যেখানে আছে ব্যবহারকারী, পণ্য ও অর্ডার।

<!-- contents -->
**প্রাথমিক স্তর:** [ORM কী](#orm-কী) · [schema.prisma ও Datasource](#schemaprisma-ও-datasource) · [Model](#model) · [Migration](#migration) · [Prisma Client দিয়ে CRUD](#prisma-client-দিয়ে-crud) · [Seeding](#seeding)

**মধ্যম স্তর:** [One-to-One, One-to-Many ও Many-to-Many Relation](#one-to-one-one-to-many-ও-many-to-many-relation) · [Filtering, Sorting ও Pagination](#filtering-sorting-ও-pagination) · [Nested Write](#nested-write) · [include ও select](#include-ও-select) · [Transaction](#transaction) · [শুরু থেকে শেষ পর্যন্ত Type Safety](#শুরু-থেকে-শেষ-পর্যন্ত-type-safety)
<!-- /contents -->

## ORM কী
<!-- id: what-is-an-orm; level: beginner -->

ডেটাবেসে তথ্য থাকে টেবিলের সারিতে, কিন্তু কোডে আমরা কাজ করি Object নিয়ে। **ORM** (Object-Relational Mapper) এই দুইয়ের মধ্যে অনুবাদকের কাজ করে। আপনি লেখেন `db.product.findMany()`, আর ORM প্রয়োজনীয় SQL পাঠিয়ে ফলাফল Object হিসেবে এনে দেয়।

| যা পাওয়া যায় | যা ছাড়তে হয় |
|---|---|
| একই কোড বারবার লিখতে হয় না | SQL-এর ওপর কিছুটা নিয়ন্ত্রণ |
| প্রতিটি ফলাফলের Type জানা থাকে | সামান্য গতি |
| ব্যবহারকারীর দেওয়া তথ্য নিরাপদে সামলানো হয় | ডেটাবেস কীভাবে কাজ করে তা তবু জানতে হয় |

Prisma-র তিনটি অংশ: **Schema** টেবিলের বর্ণনা দেয়, **Migrate** সেগুলো তৈরি করে, আর **Client** তথ্য পড়ে ও লেখে।

<!-- example -->
### বাস্তব উদাহরণ: দাম বদলানো

```ts src/products.ts
export async function changePrice(db: Database, slug: string, price: number) {
  return db.product.update({ where: { slug }, data: { price } });
}
```

SQL-এ এটি হতো `UPDATE Product SET price = ? WHERE slug = ?`।

<!-- mistake -->
### সাধারণ ভুল: SQL শেখা এড়াতে ORM ব্যবহার করা

ORM ধীর Query আড়াল করতে পারে, কিন্তু ঠিক করতে পারে না। টেবিল, Key, Index ও Join কী তা শিখে নিন। তাহলে বুঝতে পারবেন Prisma আপনার হয়ে আসলে কী করছে।

## schema.prisma ও Datasource
<!-- id: schema-and-datasource; level: beginner -->

`prisma/schema.prisma` ফাইলে পুরো ডেটাবেসের বর্ণনা এক জায়গায় থাকে। এতে তিন ধরনের অংশ আছে:

- `datasource` জানায় কোন ধরনের ডেটাবেস ব্যবহার হচ্ছে, যেমন `sqlite` বা `postgresql`।
- `generator` জানায় Prisma কী তৈরি করবে, এখানে একটি TypeScript Client।
- `model` একটি টেবিলের বর্ণনা দেয়।

ডেটাবেসের ঠিকানা এই ফাইলে থাকে না। সেটি `prisma.config.ts`-এর মাধ্যমে `DATABASE_URL` থেকে আসে, তাই কোডের মধ্যে কখনো পাসওয়ার্ড চলে আসে না।

<!-- example -->
### বাস্তব উদাহরণ: Schema-র শুরু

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

SQLite পুরো ডেটাবেস একটি ফাইলেই রাখে, তাই শেখার জন্য এটি খুব সুবিধাজনক। PostgreSQL-এ কীভাবে যাবেন তা README-তে লেখা আছে।

<!-- mistake -->
### সাধারণ ভুল: নতুন করে Client তৈরি করতে ভুলে যাওয়া

Schema বদলানোর পর প্রতিবার `npm run generate` চালান। `npm run migrate` চালালেও এটি হয়ে যায়। তা না হলে TypeScript শুধু পুরোনো Field-গুলোই চিনবে।

## Model
<!-- id: models; level: beginner -->

একটি **Model** থেকে একটি টেবিল হয়, আর এর প্রতিটি লাইন থেকে হয় একটি কলাম। প্রতি লাইনে থাকে নাম, Type এবং প্রয়োজন হলে `@` দিয়ে শুরু হওয়া Attribute।

| Attribute | অর্থ |
|---|---|
| `@id` | Primary Key |
| `@unique` | একই মান দুই সারিতে থাকতে পারবে না |
| `@default(…)` | কিছু না দিলে যে মান বসবে |
| `@@index([…])` | এই Field-গুলো দিয়ে দ্রুত খোঁজা যায় |

`String?`-এর মতো শেষে প্রশ্নচিহ্ন থাকলে বোঝায় যে মানটি না-ও থাকতে পারে।

<!-- example -->
### বাস্তব উদাহরণ: একটি পণ্য

```prisma prisma/schema.prisma
model Product {
  id    Int    @id @default(autoincrement())
  slug  String @unique
  name  String
  price Int
  stock Int    @default(0)
```

দাম রাখা হয়েছে পূর্ণ টাকায়। দশমিক দরকার হলে `Decimal` ব্যবহার করুন, অথবা সবচেয়ে ছোট এককে হিসাব রাখুন।

<!-- mistake -->
### সাধারণ ভুল: টাকার অঙ্ক `Float` হিসেবে রাখা

`Float` ০.১-এর মতো মান নির্ভুলভাবে রাখতে পারে না, তাই মোট হিসাব ধীরে ধীরে ভুল হতে থাকে। টাকার জন্য `Int` বা `Decimal` ব্যবহার করুন।

## Migration
<!-- id: migrations; level: beginner -->

**Migration** হলো একটি SQL ফাইল, যা ডেটাবেসকে এক সংস্করণ থেকে পরের সংস্করণে নিয়ে যায়। আগের Migration-গুলোর সঙ্গে আপনার Schema মিলিয়ে Prisma নিজেই এটি লেখে।

| কমান্ড | কোথায় | যা করে |
|---|---|---|
| `prisma migrate dev` | নিজের কম্পিউটারে | Migration লেখে ও প্রয়োগ করে |
| `prisma migrate deploy` | সত্যিকারের সার্ভারে | শুধু বাকি থাকা Migration-গুলো প্রয়োগ করে |

`prisma/migrations/` ফোল্ডারটি Commit করুন, যাতে সব কম্পিউটারে একই রকম ডেটাবেস তৈরি হয়।

<!-- example -->
### বাস্তব উদাহরণ: নতুন একটি কলাম

```bash Terminal
npm run migrate -- --name add-product-photo
```

এতে তারিখ ও এই নাম দিয়ে একটি ফোল্ডার তৈরি হয়। Commit করার আগে ভেতরের SQL-টি পড়ে দেখুন।

<!-- mistake -->
### সাধারণ ভুল: সত্যিকারের সার্ভারে `migrate dev` চালানো

কোনো সমস্যা পেলে `migrate dev` ডেটাবেস **Reset** করতে চাইতে পারে, আর তাতে সব তথ্য মুছে যায়। সার্ভারে শুধু `migrate deploy` ব্যবহার করুন।

## Prisma Client দিয়ে CRUD
<!-- id: client-crud; level: beginner -->

Client-এ প্রতিটি Model-এর জন্য আলাদা অংশ থাকে, যেমন `db.product`। সবগুলোতে একই Method পাওয়া যায়:

| কাজ | Method |
|---|---|
| তৈরি | `create`, `createMany` |
| পড়া | `findUnique`, `findFirst`, `findMany` |
| বদলানো | `update`, `updateMany`, `upsert` |
| মুছে ফেলা | `delete`, `deleteMany` |

সারিটি আগে থেকে থাকলে `upsert` সেটি বদলায়, না থাকলে নতুন করে তৈরি করে।

<!-- example -->
### বাস্তব উদাহরণ: পণ্য মুছে ফেলা

```ts src/products.ts
  const { count } = await db.product.deleteMany({ where: { slug } });
  return count === 1;
```

`deleteMany` জানিয়ে দেয় কয়টি সারি মুছেছে। আর `delete` কিছু খুঁজে না পেলে Error দেয়।

<!-- mistake -->
### সাধারণ ভুল: প্রতিটি অনুরোধে নতুন Client তৈরি করা

প্রতিটি `PrismaClient` নিজের আলাদা Connection খোলে, ফলে ডেটাবেসের Connection দ্রুত ফুরিয়ে যায়। অ্যাপ চালু হওয়ার সময় একটি তৈরি করুন এবং সবখানে সেটিই ব্যবহার করুন।

## Seeding
<!-- id: seeding; level: beginner -->

নতুন ডেটাবেসে শুরুর তথ্য বসানোকে বলে **Seeding**, যেমন নমুনা পণ্য বা প্রথম ব্যবহারকারী। কমান্ডটি ঠিক করা থাকে `prisma.config.ts`-এ, আর `npx prisma db seed` তা চালায়।

ভালো Seed বারবার চালালেও একই তথ্য দুবার তৈরি হয় না।

<!-- example -->
### বাস্তব উদাহরণ: যে ব্যবহারকারী একবারই যোগ হয়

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

খালি `update`-এর অর্থ হলো "এই ব্যবহারকারী আগে থেকেই থাকলে কিছুই বদলাবে না"।

<!-- mistake -->
### সাধারণ ভুল: Seed-এর শুরুতেই `deleteMany()` চালানো

নিজের কম্পিউটারে এটি ভালোই চলে, যত দিন না কেউ সত্যিকারের ডেটাবেসে তা চালিয়ে ফেলে। আগে সব না মুছে বরং যা নেই শুধু তা-ই যোগ করুন।

## One-to-One, One-to-Many ও Many-to-Many Relation
<!-- id: relations; level: intermediate -->

**Relation** দুটি Model-কে যুক্ত করে। ডেটাবেসে এটি আসলে একটি কলাম, যেখানে অন্য সারির `id` লেখা থাকে। একে বলে **Foreign Key**।

| ধরন | উদাহরণ | Schema-তে |
|---|---|---|
| One-to-one | একজন ব্যবহারকারী ও তাঁর প্রোফাইল | Foreign Key-তে `@unique` থাকে |
| One-to-many | একজন ব্যবহারকারী ও তাঁর অনেক অর্ডার | "এক" পাশে `Order[]` |
| Many-to-many | পণ্য ও বিভাগ | দুই পাশেই তালিকা |

সাধারণ Many-to-many সম্পর্কে মাঝের টেবিলটি Prisma নিজেই তৈরি করে। সেই টেবিলে পরিমাণের মতো নিজস্ব কলাম লাগলে তা আলাদা Model হিসেবে লিখুন।

<!-- example -->
### বাস্তব উদাহরণ: অর্ডারের পণ্যগুলো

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

`onDelete: Cascade` থাকায় অর্ডার মুছলে তার পণ্যের তালিকাও মুছে যায়। কিন্তু কোনো পণ্য একবার অর্ডার হয়ে গেলে সেটি আর মোছা যায় না, কারণ অর্ডারগুলোর সেটি তখনো দরকার।

<!-- mistake -->
### সাধারণ ভুল: One-to-one সম্পর্কে `@unique` না দেওয়া

শুধু `userId Int` লিখলে একজন ব্যবহারকারীর অনেকগুলো প্রোফাইল হতে পারত। Prisma এটি যাচাই করে এবং `@unique` যোগ করতে বলে।

## Filtering, Sorting ও Pagination
<!-- id: filtering-sorting-pagination; level: intermediate -->

কী চান তা `findMany`-কে একটি Object দিয়ে জানানো হয়:

- `where` দিয়ে বাছাই করা হয়। এতে `lte` (সর্বোচ্চ এত), `contains` ও `in`-এর মতো শর্ত থাকে।
- `orderBy` দিয়ে এক বা একাধিক Field ধরে সাজানো হয়।
- `skip` ও `take` দিয়ে একটি পাতা বেছে নেওয়া হয়।

সম্পর্কযুক্ত তথ্য ধরেও বাছাই করা যায়। `some` মানে "অন্তত একটি মিলতে হবে"।

SQLite-এ `contains` ইংরেজির বড় ও ছোট হাতের অক্ষরে পার্থক্য করে না। PostgreSQL করে, তাই সেখানে `mode: "insensitive"` যোগ করতে হয়।

<!-- example -->
### বাস্তব উদাহরণ: ইচ্ছামতো শর্ত দিয়ে খোঁজা

```ts src/products.ts
  const where: Prisma.ProductWhereInput = {
    ...(text && { name: { contains: text } }),
    ...(category && { categories: { some: { slug: category } } }),
    ...(maxPrice !== undefined && { price: { lte: maxPrice } }),
    ...(inStock && { stock: { gt: 0 } }),
  };
```

`findMany` ও `count` দুটিতেই একই `where` যায়, তাই তালিকা ও মোট সংখ্যা সব সময় মেলে।

<!-- mistake -->
### সাধারণ ভুল: শর্তের মান `undefined` থেকে যাওয়া

কোনো শর্তের মান `undefined` হলে Prisma সেটি উপেক্ষা করে। ভুলে `userId` না থাকলে `deleteMany({ where: { userId } })` সব ব্যবহারকারীর সারি মুছে ফেলবে। তাই গুরুত্বপূর্ণ মান ব্যবহারের আগেই যাচাই করুন।

## Nested Write
<!-- id: nested-writes; level: intermediate -->

সম্পর্কযুক্ত সারিগুলো একবারেই জমা দেওয়া যায়। Prisma হয় সবগুলো জমা রাখে, নয়তো কোথাও সমস্যা হলে একটিও রাখে না।

| শব্দ | যা করে |
|---|---|
| `create` | নতুন সম্পর্কযুক্ত সারি বানায় |
| `connect` | আগে থেকে থাকা সারির সঙ্গে যুক্ত করে |
| `connectOrCreate` | যুক্ত করে, না থাকলে আগে বানিয়ে নেয় |
| `disconnect` | শুধু সম্পর্কটি সরায়, সারিটি নয় |

<!-- example -->
### বাস্তব উদাহরণ: প্রোফাইলসহ ব্যবহারকারী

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

কোথাও `userId` লিখতে হয়নি। Prisma নিজেই তা বসিয়ে দেয়।

<!-- mistake -->
### সাধারণ ভুল: যা আছে তার জন্যও `create` ব্যবহার করা

বিভাগটি আগে থেকেই থাকলে `categories: { create: { slug: "home", name: "Home" } }` ব্যর্থ হবে, কারণ এর `slug` একবারের বেশি থাকতে পারে না। `connect` বা `connectOrCreate` ব্যবহার করুন।

## include ও select
<!-- id: include-and-select; level: intermediate -->

আলাদা করে না বললে একটি Query শুধু একটি Model-এর সব কলাম দেয়, সম্পর্কযুক্ত তথ্য দেয় না।

- `include` সব কলামের সঙ্গে সম্পর্কযুক্ত তথ্যও যোগ করে।
- `select` শুধু আপনার বলে দেওয়া Field-গুলোই দেয়, সম্পর্কযুক্তগুলোসহ।

দুটিই একটির ভেতরে আরেকটি লেখা যায়, তবে একই জায়গায় যেকোনো একটিই ব্যবহার করা যায়।

<!-- example -->
### বাস্তব উদাহরণ: ক্রেতার নিজের পাতা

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

এতে সব অর্ডার নয়, সবচেয়ে নতুন পাঁচটি অর্ডার আসে।

<!-- mistake -->
### সাধারণ ভুল: পুরো সারি ব্রাউজারে পাঠিয়ে দেওয়া

টেবিলে পাসওয়ার্ডের Hash বা ফোন নম্বর থাকলে `findMany()` সেগুলোও দিয়ে দেয়। সবার জন্য উন্মুক্ত পাতায় `select` দিয়ে প্রতিটি Field-এর নাম বলে দিন।

## Transaction
<!-- id: transactions; level: intermediate -->

**Transaction**-এ কয়েকটি পরিবর্তন হয় একসঙ্গে সফল হয়, নয়তো একসঙ্গে বাতিল হয়। Prisma-তে এটি দুভাবে লেখা যায়:

- `db.$transaction([a, b])` এমন কয়েকটি Query চালায়, যেগুলো একে অপরের ওপর নির্ভর করে না।
- `db.$transaction(async (tx) => { … })` দিয়ে এক ধাপের ফল পরের ধাপে ব্যবহার করা যায়।

Function-টি কোনো Error দিলে ভেতরের সবকিছু আগের অবস্থায় ফিরে যায়।

<!-- example -->
### বাস্তব উদাহরণ: অর্ডার নেওয়া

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

দ্বিতীয় পণ্যটি শেষ হয়ে গিয়ে থাকলে প্রথমটির মজুতও আগের অবস্থায় ফিরে যায়।

<!-- mistake -->
### সাধারণ ভুল: আগে মজুত পড়ে কোডে যাচাই করা

যাচাই ও পরিবর্তনের মাঝের সময়টুকুতে আরেকজন ক্রেতা শেষ ব্যাগটি নিয়ে নিতে পারেন। তাই শর্তটি পরিবর্তনের ভেতরেই দিন: `where: { slug, stock: { gte: quantity } }`। তারপর `count` দেখুন।

## শুরু থেকে শেষ পর্যন্ত Type Safety
<!-- id: type-safety; level: intermediate -->

Prisma আপনার Schema থেকে Type তৈরি করে। তাই ভুল ধরা পড়ে Editor-এই, ক্রেতার সামনে নয়। ফলাফলের Type আবার Query-র ওপরও নির্ভর করে: যে Field আপনি চাননি, Type-এও তা থাকে না।

- `Prisma.ProductWhereInput` হলো বাছাইয়ের শর্তের Type।
- `Prisma.OrderGetPayload<…>` হলো ফলাফলের Type।
- `satisfies` একটি Object যাচাই করে, কিন্তু তার নির্দিষ্ট Type অক্ষুণ্ন রাখে।

<!-- example -->
### বাস্তব উদাহরণ: যে Type Query অনুসরণ করে

```ts src/orders.ts
const orderDetails = {
  items: {
    select: { quantity: true, unitPrice: true, product: { select: { name: true } } },
  },
} satisfies Prisma.OrderInclude;

// The type follows from the query above. Change one, and the other changes too.
export type OrderWithItems = Prisma.OrderGetPayload<{ include: typeof orderDetails }>;
```

অর্ডারের Type কখনো হাতে লিখতে হয় না, তাই তা পুরোনোও হয়ে যায় না।

<!-- mistake -->
### সাধারণ ভুল: বাইরে থেকে আসা তথ্যে Type-এর ওপর ভরসা করা

প্রোগ্রাম চলার সময় Type আর থাকে না। তাই ওয়েব ফর্ম থেকে দাম হিসেবে `"free"` লেখাও চলে আসতে পারে। এমন তথ্য আগে যাচাই করুন, যেমন Zod দিয়ে, তারপর Prisma-কে দিন।
