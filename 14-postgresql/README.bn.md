# PostgreSQL

[English](README.md) | [বাংলা](README.bn.md)

এটি একটি ছোট গ্রন্থাগারের ডেটাবেস, পুরোটাই সাধারণ SQL-এ লেখা। কোন কোন বই আছে, কে কোনটি নিয়েছেন এবং দেরিতে ফেরত দিলে কত টাকা দিতে হবে, সবই এখানে রাখা আছে। সঙ্গে আছে অনুশীলনের ষোলটি ফাইল। প্রথম `SELECT` থেকে শুরু করে Full-Text Search ও Partition পর্যন্ত নানা প্রশ্নের উত্তর সেগুলোতে পাবেন।

**[শেখার পথের](../LEARNING-PATH.bn.md#ধাপ-৩-ডেটাবেস) তৃতীয় ধাপ।** ডেটাবেস সম্পর্কে আগে থেকে কিছু জানতে হবে না। শুধু শেষের TypeScript ফাইলগুলোতে [মৌলিক Type](../04-typescript/CONCEPTS.bn.md#মৌলিক-type) ও [fetch-এর সঙ্গে async/await](../03-javascript/CONCEPTS.bn.md#fetch-এর-সঙ্গে-asyncawait) কাজে লাগবে।

## যেভাবে চালাবেন

[Node.js](https://nodejs.org/) ২২.১৮ বা তার পরের সংস্করণ লাগবে। PostgreSQL আলাদা করে ইনস্টল করতে হবে না। শুরুতে এতে [PGlite](https://pglite.dev/) ব্যবহার করা হয়, যা Node.js-এর ভেতরেই চলা সত্যিকারের PostgreSQL। এর তথ্য থাকে `data/` ফোল্ডারে।

```bash
cd 14-postgresql
npm install
npm run setup
npm run query queries/01-select.sql
```

শেষ কমান্ডটি ফাইলের প্রতিটি প্রশ্ন ও তার উত্তর দেখায়। ফাইলটি পাশে খুলে রাখুন, তারপর SQL ও ফলাফল মিলিয়ে পড়ুন।

## কমান্ডের তালিকা

| কমান্ড | যা করে |
|---|---|
| `npm run setup` | টেবিল, নিয়ম ও নমুনা তথ্য তৈরি করে |
| `npm run query <file>` | একটি SQL ফাইল চালিয়ে সব উত্তর দেখায় |
| `npm start` | TypeScript থেকে বই ধার দেয় ও ফেরত নেয় |
| `npm run check` | Type যাচাই করে |
| `npm test` | মেমোরিতে থাকা ডেটাবেসে পরীক্ষাগুলো চালায় |

সবকিছু নতুন করে শুরু করতে চাইলে `data/` ফোল্ডারটি মুছে আবার `npm run setup` চালান।

## টেবিলগুলো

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

দাগগুলোর অর্থ কীভাবে বুঝবেন, তা [ER Diagram](CONCEPTS.bn.md#er-diagram) অংশে বলা আছে।

## এই ক্রমে কোড পড়ুন

1. [`schema/01-tables.sql`](schema/01-tables.sql): টেবিলগুলো এবং কোন কোন মান সেখানে রাখা যাবে না। ওপরের ছবির সঙ্গে মিলিয়ে দেখুন।
2. [`queries/01-select.sql`](queries/01-select.sql) থেকে [`05-subqueries.sql`](queries/05-subqueries.sql): একবারে একটি ফাইল চালান। উত্তর দেখার আগে নিজে অনুমান করুন।
3. [`schema/02-views-and-functions.sql`](schema/02-views-and-functions.sql), তারপর [`queries/06-views-and-functions.sql`](queries/06-views-and-functions.sql): ডেটাবেসের ভেতরে রাখা নিয়ম এবং সেগুলোর কাজ।
4. [`queries/07-normalization.sql`](queries/07-normalization.sql): এলোমেলো একটি তালিকা কীভাবে গোছানো টেবিল হয়ে ওঠে।
5. [`queries/08-indexes.sql`](queries/08-indexes.sql) থেকে [`10-roles.sql`](queries/10-roles.sql): গতি, টেবিলে পরিবর্তন এবং কে কী করতে পারবে।
6. [`src/library.ts`](src/library.ts): একই SQL একটি প্রোগ্রাম থেকে নিরাপদে ব্যবহার করা।
7. [`queries/11-window-functions.sql`](queries/11-window-functions.sql) থেকে [`16-partitioning.sql`](queries/16-partitioning.sql): উচ্চতর স্তরের বিষয়গুলো। এই ফাইলগুলো যেকোনো ক্রমে পড়তে পারেন।

## ফাইলের তালিকা

| ফাইল | যা আছে |
|---|---|
| `schema/01-tables.sql` | টেবিল, Key, নিয়ম ও Index |
| `schema/02-views-and-functions.sql` | দুটি View, দুটি Function, একটি Procedure ও একটি Trigger |
| `schema/03-roles.sql` | গ্রন্থাগারের কর্মী ও প্রতিবেদনের প্রোগ্রাম কী কী করতে পারবে |
| `schema/04-sample-data.sql` | নমুনা বই, সদস্য ও ধার দেওয়ার হিসাব |
| `queries/` | সহজ থেকে কঠিন ক্রমে সাজানো অনুশীলনের ষোলটি ফাইল |
| `src/db.ts` | ভেতরের PostgreSQL বা সত্যিকারের সার্ভারের সঙ্গে সংযোগ করে |
| `src/library.ts` | বই খোঁজা, ধার দেওয়া ও ফেরত নেওয়া |
| `src/retry.ts` | দ্বন্দ্বের কারণে থেমে যাওয়া Transaction আবার চালায় |
| `src/sql-files.ts`, `src/setup.ts`, `src/query.ts` | `setup` ও `query` কমান্ডের প্রোগ্রাম |
| `src/main.ts` | উদাহরণের প্রোগ্রাম |
| `tests/` | ৩১টি পরীক্ষা |
| `CONCEPTS.bn.md` | এখানে ব্যবহৃত PostgreSQL-এর প্রতিটি ধারণার ব্যাখ্যা |

## নিজে পরীক্ষা করুন

1. `queries/practice.sql` নামে একটি ফাইল তৈরি করে নিজের একটি প্রশ্ন লিখুন, যেমন নুসরাত কোন কোন বই নিয়েছেন। `npm run query queries/practice.sql` দিয়ে সেটি চালান।
2. একই ফাইলে `INSERT INTO copies (code, book_id) VALUES ('C-001', 1);` লিখুন। ত্রুটির বার্তাটি পড়ুন, তারপর `schema/01-tables.sql` ফাইল থেকে নিয়মটি খুঁজে বের করুন।
3. `queries/08-indexes.sql` ফাইলে `CREATE INDEX` লেখা লাইনটির শুরুতে `--` বসিয়ে ফাইলটি আবার চালান। আগের ও পরের সময় মিলিয়ে দেখুন।

## সত্যিকারের PostgreSQL সার্ভার ব্যবহার করা

1. [PostgreSQL ইনস্টল করুন](https://www.postgresql.org/download/), ১৭ বা তার পরের সংস্করণ। তারপর `createdb -U postgres library` দিয়ে একটি ফাঁকা ডেটাবেস তৈরি করুন।
2. `.env.example` ফাইলটি কপি করে `.env` নাম দিন এবং সেখানে নিজের পাসওয়ার্ড লিখুন।
3. আবার `npm run setup` চালান।

আর কিছুই বদলাতে হবে না। SQL ফাইলগুলো PostgreSQL-এর নিজস্ব কমান্ড লাইন `psql`-এও চলে:

```bash
psql -U postgres -d library -f queries/01-select.sql
```

## নিজের প্রকল্পে ব্যবহার করুন

`src/db.ts`, `src/sql-files.ts`, `src/setup.ts` ও `src/query.ts` কপি করুন এবং `schema/` ফোল্ডারে নিজের টেবিলগুলো লিখুন। `src/sql-files.ts` ফাইলে `loans`-এর জায়গায় নিজের কোনো টেবিলের নাম দিন। `src/db.ts` ফাইলে নিজের `TIME_ZONE` ঠিক করে নিন।

যে ডেটাবেস আগে থেকেই ব্যবহার হচ্ছে, তার জন্য [Migration](../11-drizzle-orm/CONCEPTS.bn.md#drizzle-kit-ও-migration)-ও লাগবে। পরের প্রকল্পে সেটি দেখানো হয়েছে।

---

**এরপর পড়ুন:** [Drizzle ORM](../11-drizzle-orm/README.bn.md), অথবা [শেখার পথ](../LEARNING-PATH.bn.md) পৃষ্ঠায় ফিরে যান।
