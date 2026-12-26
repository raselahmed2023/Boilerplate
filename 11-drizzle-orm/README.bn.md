# Drizzle ORM

[English](README.md) | [বাংলা](README.bn.md)

এটি একটি ছোট শিক্ষাপ্রতিষ্ঠানের তথ্য সংরক্ষণের অংশ, যারা অনলাইনে কোর্স বিক্রি করে। TypeScript, [Drizzle](https://orm.drizzle.team/) ও PostgreSQL দিয়ে এটি লেখা। প্রতিটি কোর্সে আসন সীমিত। শিক্ষার্থীরা কোর্স কেনে, আর প্রতিষ্ঠান দেখতে পায় কোনটি কেমন বিক্রি হচ্ছে।

**[শেখার পথের](../LEARNING-PATH.bn.md#ধাপ-৩-ডেটাবেস) তৃতীয় ধাপ।** আগে পড়ুন: [মৌলিক Type](../04-typescript/CONCEPTS.bn.md#মৌলিক-type), [fetch-এর সঙ্গে async/await](../03-javascript/CONCEPTS.bn.md#fetch-এর-সঙ্গে-asyncawait) এবং [PostgreSQL](../14-postgresql/README.bn.md)-এর প্রাথমিক স্তরের বিষয়গুলো।

## যেভাবে চালাবেন

[Node.js](https://nodejs.org/) ২২.১৮ বা তার পরের সংস্করণ লাগবে। PostgreSQL আলাদা করে ইনস্টল করতে হবে না। শুরুতে এতে [PGlite](https://pglite.dev/) ব্যবহার করা হয়, যা Node.js-এর ভেতরেই চলা সত্যিকারের PostgreSQL। এর তথ্য থাকে `data/` ফোল্ডারে।

```bash
cd 11-drizzle-orm
npm install
cp .env.example .env
npm run migrate
npm run seed
npm start
```

প্রোগ্রামটি কোর্সের তালিকা দেখায়, দুটি কোর্স বিক্রি করে, আসন শেষ হওয়া কোর্সের অর্ডার ফিরিয়ে দেয় এবং বিক্রির প্রতিবেদন দেখায়। শেষে অর্ডারটি বাতিল করে দেয়, তাই এটি আবারও চালানো যায়।

## সত্যিকারের PostgreSQL সার্ভার ব্যবহার করা

`.env` ফাইলে তার ঠিকানা লিখুন। আর কিছুই বদলাতে হবে না।

```bash
DATABASE_URL=postgres://USER:PASSWORD@localhost:5432/courses
```

## কমান্ডের তালিকা

| কমান্ড | যা করে |
|---|---|
| `npm run generate` | Schema বদলানোর পর নতুন Migration লেখে |
| `npm run migrate` | নতুন Migration ডেটাবেসে প্রয়োগ করে |
| `npm run seed` | নমুনা কোর্স ও শিক্ষার্থীদের মধ্যে যা নেই তা যোগ করে |
| `npm start` | উদাহরণটি চালায় |
| `npm run check` | Type যাচাই করে |
| `npm test` | মেমোরিতে থাকা ডেটাবেসে পরীক্ষাগুলো চালায় |

## এই ক্রমে কোড পড়ুন

1. [`src/db/schema.ts`](src/db/schema.ts): টেবিলগুলো ও তাদের সম্পর্ক। এখান থেকেই শুরু করুন, কারণ বাকি সবকিছু এগুলো ব্যবহার করে।
2. [`drizzle/0000_init.sql`](drizzle/0000_init.sql): আগের ফাইলটি দেখে Drizzle Kit যে SQL লিখেছে। দুটি মিলিয়ে দেখুন।
3. [`src/services/courses.ts`](src/services/courses.ts): সহজ Query, যা দিয়ে তথ্য খোঁজা, যোগ করা, বদলানো ও মোছা যায়।
4. [`src/services/orders.ts`](src/services/orders.ts): এক Transaction-এর ভেতরে কয়েকটি পরিবর্তন।
5. [`src/services/reports.ts`](src/services/reports.ts): Join ও মোট হিসাব।
6. [`src/main.ts`](src/main.ts): সবগুলোকে একসঙ্গে কাজে লাগায়। `npm start`-এর ফলাফলের সঙ্গে মিলিয়ে দেখুন।

## ফাইলের তালিকা

| ফাইল | যা আছে |
|---|---|
| `src/db/schema.ts` | টেবিল, Relation ও Type |
| `src/db/client.ts` | ভেতরের বা সত্যিকারের PostgreSQL-এর সঙ্গে সংযোগ করে |
| `src/db/migrate.ts`, `src/db/seed.ts` | `migrate` ও `seed` কমান্ডের প্রোগ্রাম |
| `src/db/seed-data.ts` | নমুনা কোর্স ও শিক্ষার্থী |
| `src/services/courses.ts` | কোর্স খোঁজা, যোগ করা, বদলানো ও মুছে ফেলা |
| `src/services/orders.ts` | Transaction-এর মাধ্যমে অর্ডার নেওয়া ও বাতিল করা |
| `src/services/reports.ts` | Join ও মোট হিসাব |
| `src/main.ts` | উদাহরণের প্রোগ্রাম |
| `advanced/` | উচ্চতর স্তরের প্রতিটি বিষয়ের জন্য ছোট একটি ফাইল, যেমন Upsert ও সারিতে Lock দেওয়া |
| `drizzle/` | Drizzle Kit-এর তৈরি করা Migration |
| `tests/` | ২১টি পরীক্ষা। একটির জন্য সত্যিকারের সার্ভার লাগে, না থাকলে সেটি বাদ যায়। |
| `CONCEPTS.bn.md` | এখানে ব্যবহৃত Drizzle-এর প্রতিটি ধারণার ব্যাখ্যা |

## নিজে পরীক্ষা করুন

1. `src/db/schema.ts` ফাইলে `courses`-এর মধ্যে `level: text().notNull().default("beginner")` যোগ করুন। `npm run generate` চালিয়ে নতুন SQL ফাইলটি পড়ুন, তারপর `npm run migrate` চালান।
2. `src/services/courses.ts` ফাইলে `eq(courses.slug, slug)` বদলে `eq(courses.slug, 42)` লিখে `npm run check` চালান। TypeScript ভুলটি ধরে ফেলবে।
3. `src/services/reports.ts` ফাইলে `salesByCourse`-এর প্রথম `leftJoin` বদলে `innerJoin` লিখে `npm start` চালান। যেসব কোর্স বিক্রি হয়নি, সেগুলো আর দেখা যাবে না।

## নিজের প্রকল্পে ব্যবহার করুন

`drizzle.config.ts`, `src/db/client.ts` ও `src/db/migrate.ts` কপি করুন। `schema.ts` ফাইলে নিজের টেবিলগুলো লিখুন, `drizzle/`-এর পুরোনো ফাইলগুলো মুছে ফেলুন এবং `npm run generate` চালান। শুধু সত্যিকারের সার্ভার ব্যবহার করলে `client.ts` ও `package.json` থেকে PGlite বাদ দিন।

---

**এরপর পড়ুন:** [Prisma ORM](../10-prisma-orm/README.bn.md), অথবা [শেখার পথ](../LEARNING-PATH.bn.md) পৃষ্ঠায় ফিরে যান।
