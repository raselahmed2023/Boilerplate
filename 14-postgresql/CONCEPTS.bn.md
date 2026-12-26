# PostgreSQL-এর ধারণাসমূহ

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

PostgreSQL বিনা মূল্যের ও বহুল ব্যবহৃত একটি ডেটাবেস। এখানকার ধারণাগুলো একটি ছোট গ্রন্থাগারের ডেটাবেস থেকে নেওয়া: তার বই, বইয়ের কপি, সদস্য ও ধার দেওয়ার হিসাব। সবকিছু সাধারণ SQL-এ লেখা, তাই পরে যে টুলই ব্যবহার করুন, এগুলো কাজে লাগবে।

<!-- contents -->
**প্রাথমিক স্তর:** [টেবিল, সারি ও কলাম](#টেবিল-সারি-ও-কলাম) · [PostgreSQL ও psql](#postgresql-ও-psql) · [Data Type](#data-type) · [Constraint](#constraint) · [Primary, Candidate ও Foreign Key](#primary-candidate-ও-foreign-key) · [SELECT, WHERE ও ORDER BY](#select-where-ও-order-by) · [NULL ও COALESCE](#null-ও-coalesce) · [INSERT, UPDATE ও DELETE](#insert-update-ও-delete) · [ER Diagram](#er-diagram)

**মধ্যম স্তর:** [Normalization](#normalization) · [সম্পর্কযুক্ত সারি মোছা](#সম্পর্কযুক্ত-সারি-মোছা) · [Join](#join) · [GROUP BY ও HAVING](#group-by-ও-having) · [তারিখ ও Time Zone](#তারিখ-ও-time-zone) · [Subquery ও WITH](#subquery-ও-with) · [Transaction ও Lock](#transaction-ও-lock) · [View](#view) · [Function ও Procedure](#function-ও-procedure) · [Trigger](#trigger) · [Index ও EXPLAIN](#index-ও-explain) · [ALTER TABLE](#alter-table) · [Role ও Privilege](#role-ও-privilege) · [Node.js থেকে Pool ও নিরাপদ Query](#nodejs-থেকে-pool-ও-নিরাপদ-query)

**উচ্চতর স্তর:** [Window Function](#window-function) · [Recursive Query](#recursive-query) · [JSONB](#jsonb) · [Full-Text Search](#full-text-search) · [Isolation Level](#isolation-level) · [Partitioning](#partitioning)
<!-- /contents -->

## টেবিল, সারি ও কলাম
<!-- id: relational-model; level: beginner -->

**ডেটাবেস** এমনভাবে তথ্য রাখে, যাতে অনেক মানুষ ও প্রোগ্রাম একই সময়ে তা ব্যবহার করতে পারে। যে প্রোগ্রাম এই তথ্যের দেখাশোনা করে, যেমন PostgreSQL, তাকে বলে **DBMS** (Database Management System)।

PostgreSQL একটি **Relational** ডেটাবেস, অর্থাৎ এর সব তথ্য টেবিলে থাকে।

- একটি **টেবিলে** এক ধরনের জিনিস থাকে, যেমন বই।
- একটি **সারি** মানে তার একটি, যেমন *Gitanjali*।
- একটি **কলাম** মানে প্রতিটির একটি করে তথ্য, যেমন বইয়ের নাম। প্রতিটি কলামের নাম ও ধরন ঠিক করা থাকে।

এর সঙ্গে কথা বলার ভাষা হলো **SQL**। আপনি শুধু বলেন কী চান, আর সেটি কীভাবে খুঁজে আনতে হবে তা PostgreSQL ঠিক করে।

<!-- example -->
### বাস্তব উদাহরণ: গ্রন্থাগারের লেখকদের তালিকা

```sql schema/01-tables.sql
CREATE TABLE authors (
  id   integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL UNIQUE
);
```

টেবিলটিতে দুটি কলাম আছে। `id`-এর মান PostgreSQL নিজেই বসায়: ১, ২, ৩, এভাবে।

<!-- mistake -->
### সাধারণ ভুল: সারিগুলো নির্দিষ্ট ক্রমে আসবে ধরে নেওয়া

টেবিলের নিজস্ব কোনো ক্রম নেই। `ORDER BY` না লিখলে যেকোনো পরিবর্তনের পর সারিগুলো অন্যভাবে সাজানো অবস্থায় আসতে পারে। ক্রম গুরুত্বপূর্ণ হলে সব সময় তা বলে দিন।

## PostgreSQL ও psql
<!-- id: postgresql-and-psql; level: beginner -->

PostgreSQL একটি **সার্ভার**, অর্থাৎ এমন একটি প্রোগ্রাম যা প্রশ্নের অপেক্ষায় থাকে। প্রশ্ন করা হয় একটি **Client** দিয়ে। আপনার নিজের কোড একটি Client, আবার PostgreSQL-এর সঙ্গে আসা কমান্ড লাইন `psql`-ও একটি Client। **pgAdmin** একই কাজ করে জানালা ও বোতাম দিয়ে।

একটি সার্ভারে অনেকগুলো ডেটাবেস থাকতে পারে। `CREATE DATABASE library;` লিখলে নতুন একটি তৈরি হয়, আর `DROP DATABASE library;` লিখলে ভেতরের সবকিছুসহ সেটি মুছে যায়।

| `psql`-এ যা লিখবেন | যা হয় |
|---|---|
| `\l` | সব ডেটাবেসের তালিকা দেখায় |
| `\c library` | নির্দিষ্ট একটি ডেটাবেসে যুক্ত হয় |
| `\dt` | সব টেবিলের তালিকা দেখায় |
| `\d loans` | একটি টেবিলের কলাম ও নিয়ম দেখায় |
| `\q` | `psql` বন্ধ করে |

<!-- example -->
### বাস্তব উদাহরণ: সার্ভার ছাড়াই এই প্রকল্প চালানো

```ts src/db.ts
// "postgres://..." connects to a server. Anything else is a folder for the PostgreSQL inside Node.js.
export async function openDatabase(url = getDatabaseUrl()): Promise<Database> {
  return /^postgres(ql)?:/.test(url) ? openServer(url) : openEmbedded(url);
}
```

শেখা ও পরীক্ষার জন্য PGlite ভালো। কিন্তু সত্যিকারের পণ্যে সার্ভার লাগে, কারণ সেখানে একই সময়ে অনেকগুলো প্রোগ্রামকে যুক্ত হতে হয়।

<!-- mistake -->
### সাধারণ ভুল: `psql`-এ সেমিকোলন দিতে ভুলে যাওয়া

`;` না পাওয়া পর্যন্ত `psql` কিছুই চালায় না। Enter চাপার পর যদি কিছু না ঘটে এবং লাইনের শুরুতে `-#` বা `->` দেখা যায়, তাহলে `;` লিখে আবার Enter চাপুন।

## Data Type
<!-- id: data-types; level: beginner -->

প্রতিটি কলামের একটি নির্দিষ্ট ধরন থাকে। যে মান তার সঙ্গে মেলে না, PostgreSQL তা নেয় না। তাই তারিখের কলামে কখনোই `'soon'` লেখা থাকতে পারে না।

| Type | যার জন্য |
|---|---|
| `integer`, `bigint` | পূর্ণ সংখ্যা |
| `numeric(10, 2)` | দশমিকসহ নিখুঁত সংখ্যা, যেমন দাম |
| `text` | যেকোনো দৈর্ঘ্যের লেখা |
| `boolean` | `true` অথবা `false` |
| `date` | একটি দিন |
| `timestamptz` | একটি সুনির্দিষ্ট মুহূর্ত |
| `jsonb` | JSON, অর্থাৎ যে তথ্যের গঠন আগে থেকে ঠিক করা নেই |

<!-- example -->
### বাস্তব উদাহরণ: একটি বই

```sql schema/01-tables.sql
CREATE TABLE books (
  id             integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title          text NOT NULL,
  category       text NOT NULL,
  published_year smallint CHECK (published_year BETWEEN 1000 AND 2100),
  -- Old books have no ISBN, so this column may stay empty.
  isbn           text UNIQUE CHECK (isbn ~ '^[0-9]{13}$')
);
```

ISBN দেখতে সংখ্যার মতো হলেও আসলে লেখা। দুটি ISBN কেউ যোগ করে না। ফোন নম্বরের বেলাতেও একই কথা। সংখ্যা হিসেবে রাখলে `01712345678`-এর শুরুর শূন্যটিও হারিয়ে যায়।

<!-- mistake -->
### সাধারণ ভুল: টাকার হিসাবে `real` ব্যবহার করা

`real` ও `double precision` সংখ্যাকে শুধু কাছাকাছি মানে রাখে, তাই `0.1 + 0.2` ঠিক `0.3` হয় না। এর বদলে `numeric` ব্যবহার করুন, অথবা সবচেয়ে ছোট এককে গুনে `integer`-এ রাখুন।

## Constraint
<!-- id: constraints; level: beginner -->

**Constraint** এমন একটি নিয়ম, যা প্রতিটি সারিকে মানতে হয়। আপনার প্রোগ্রামও তথ্য যাচাই করে। তবে প্রোগ্রামে ত্রুটি থাকলে, কিংবা কেউ হাতে তথ্য বদলালেও Constraint কাজ করে।

| Constraint | অর্থ |
|---|---|
| `NOT NULL` | মান দিতেই হবে |
| `UNIQUE` | দুটি সারিতে একই মান থাকবে না |
| `CHECK (…)` | শর্তটি মিথ্যা হতে পারবে না |
| `PRIMARY KEY` | একসঙ্গে `UNIQUE` ও `NOT NULL`, অর্থাৎ সারিটির পরিচয় |
| `REFERENCES …` | অন্য টেবিলে সারিটি থাকতেই হবে |

`DEFAULT` কোনো নিয়ম নয়। কলামটি বাদ দিলে এটি একটি মান বসিয়ে দেয়।

<!-- example -->
### বাস্তব উদাহরণ: ধার নেওয়ার আগে বই ফেরত আসতে পারে না

```sql schema/01-tables.sql
  CONSTRAINT loans_due_after_borrowed CHECK (due_on >= borrowed_on),
  CONSTRAINT loans_returned_after_borrowed CHECK (returned_on >= borrowed_on)
```

একটি কলামের Constraint সেই কলামের পাশেই লেখা যায়। এই দুটি একাধিক কলামের তুলনা করে, তাই টেবিলের শেষে লেখা হয়েছে। ত্রুটির বার্তায় এদের নাম দেখা যায়। তাই এমন নাম দিন, যা পড়েই সমস্যাটি বোঝা যায়।

<!-- mistake -->
### সাধারণ ভুল: `CHECK` থাকলে `NULL` রাখা যাবে না ভাবা

`returned_on` ফাঁকা থাকলে `returned_on >= borrowed_on` সত্যও নয়, মিথ্যাও নয়। `CHECK` এমন অবস্থায় বাধা দেয় না। এখানে সেটিই দরকার। কিন্তু যেখানে মান থাকা জরুরি, সেখানে `NOT NULL`-ও লিখুন।

## Primary, Candidate ও Foreign Key
<!-- id: keys; level: beginner -->

**Key** হলো এক বা একাধিক কলাম, যা দিয়ে ঠিক একটি সারিকে চেনা যায়।

- **Super Key:** যেসব কলাম মিলে সারিটিকে আলাদা করে চেনায়, তাতে অপ্রয়োজনীয় কলাম থাকলেও। যেমন `id` ও `name` একসঙ্গে।
- **Candidate Key:** যে Super Key-তে বাড়তি কিছু নেই। বইয়ের কপির এমন Key দুটি: `id` ও `code`।
- **Primary Key:** Candidate Key-গুলোর মধ্যে যেটি আপনি বেছে নেন। বাকিগুলো **Alternate Key**, সেগুলোতে `UNIQUE` দিয়ে রাখুন।
- **Composite Key:** একাধিক কলাম মিলে তৈরি Key।
- **Foreign Key:** যে কলামে অন্য টেবিলের কোনো সারির Key লেখা থাকে।

<!-- example -->
### বাস্তব উদাহরণ: বই ও তার লেখক

```sql schema/01-tables.sql
CREATE TABLE book_authors (
  book_id   integer NOT NULL REFERENCES books (id) ON DELETE CASCADE,
  author_id integer NOT NULL REFERENCES authors (id),
  PRIMARY KEY (book_id, author_id)
);
```

এই টেবিলে একটি Composite Primary Key ও দুটি Foreign Key আছে। তাই একই লেখককে একটি বইয়ে দুইবার যোগ করা যায় না, আবার তালিকায় নেই এমন লেখককেও যোগ করা যায় না।

<!-- mistake -->
### সাধারণ ভুল: বাস্তব জীবনের কোনো তথ্যকে Primary Key বানানো

আজ ফোন নম্বরটি আর কারও নেই, কিন্তু মানুষ নম্বর বদলায়। তখন যত সারিতে সেই নম্বর লেখা আছে, সবগুলো বদলাতে হয়। তাই এমন একটি `id` নিন, যার আলাদা কোনো অর্থ নেই, আর ফোন নম্বরে `UNIQUE` দিন।

## SELECT, WHERE ও ORDER BY
<!-- id: select-and-filter; level: beginner -->

তথ্য পড়া হয় `SELECT` দিয়ে। এর অংশগুলো সব সময় একই ক্রমে লেখা হয়:

1. `SELECT`-এর পরে কলামের নাম। `AS` দিয়ে ফলাফলে কলামের অন্য নাম দেওয়া যায়।
2. `FROM`-এর পরে টেবিলের নাম।
3. `WHERE` শুধু কিছু সারি রাখে।
4. `ORDER BY` সেগুলো সাজায়। `DESC` মানে বড় থেকে ছোট।
5. `LIMIT` ও `OFFSET` দিয়ে একটি পৃষ্ঠা নেওয়া যায়: কয়টি সারি লাগবে এবং শুরুর কয়টি বাদ যাবে।

| `WHERE`-এ যা লিখবেন | যা খুঁজে পাবেন |
|---|---|
| `=`, `<>`, `<`, `>=` | সমান, আলাদা, ছোট, অন্তত |
| `AND`, `OR`, `NOT` | একসঙ্গে কয়েকটি শর্ত |
| `IN ('Novel', 'Poetry')` | তালিকার যেকোনো একটি মান |
| `BETWEEN 1970 AND 1989` | দুই প্রান্ত এবং মাঝের সবকিছু |
| `LIKE 'The%'` | `The` দিয়ে শুরু হওয়া লেখা। `%` মানে যেকোনো কিছু। |
| `ILIKE` | একই কাজ, তবে ইংরেজি বড় ও ছোট হাতের অক্ষরে তফাত করে না |

<!-- example -->
### বাস্তব উদাহরণ: পুরোনো উপন্যাস ও কবিতার বই

```sql queries/01-select.sql
SELECT title, published_year
FROM books
WHERE category IN ('Novel', 'Poetry') AND published_year < 1970
ORDER BY published_year;
```

<!-- mistake -->
### সাধারণ ভুল: বন্ধনী ছাড়া `AND` ও `OR` মেশানো

`OR`-এর আগে `AND` কাজ করে। তাই `category = 'Novel' OR category = 'Poetry' AND published_year < 1970` লিখলে নতুন-পুরোনো সব উপন্যাসই চলে আসে। `OR`-এর অংশটুকু বন্ধনীর ভেতরে লিখুন, অথবা `IN` ব্যবহার করুন।

## NULL ও COALESCE
<!-- id: null; level: beginner -->

`NULL` মানে "জানা নেই" অথবা "এমন কিছু নেই"। এটি শূন্য নয়, ফাঁকা লেখাও নয়।

`NULL`-এর সঙ্গে যেকোনো তুলনার ফলও `NULL`। অজানা একটি সংখ্যা কি ৫-এর চেয়ে বড়? কেউ বলতে পারবে না। `WHERE` শুধু সেই সারিগুলো রাখে, যেগুলোর উত্তর সত্য। তাই এই সারিগুলো বাদ পড়ে যায়।

- `NULL` খুঁজতে `IS NULL` ও `IS NOT NULL` ব্যবহার করুন।
- `COALESCE(a, b)` থেকে প্রথম যে মানটি `NULL` নয়, সেটি পাওয়া যায়।

<!-- example -->
### বাস্তব উদাহরণ: সদস্যের সঙ্গে যোগাযোগের উপায়

```sql queries/01-select.sql
SELECT name, COALESCE(email, 'no email, call ' || phone) AS contact
FROM members
ORDER BY name;
```

`||` দিয়ে লেখা জোড়া দেওয়া হয়। মিমের কোনো ইমেইল ঠিকানা নেই, তাই সেখানে ফোন নম্বরটি দেখা যায়।

<!-- mistake -->
### সাধারণ ভুল: যে তালিকায় `NULL` আছে, তার সঙ্গে `NOT IN` ব্যবহার করা

`WHERE id NOT IN (1, 2, NULL)` কখনোই কিছু খুঁজে পায় না। কারণ অজানা একটি মান থেকে কোনো `id` নিশ্চিতভাবে আলাদা, তা বলা যায় না। তালিকাটি অন্য কোনো Query থেকে এলে `NOT EXISTS` ব্যবহার করুন।

## INSERT, UPDATE ও DELETE
<!-- id: insert-update-delete; level: beginner -->

- `INSERT` নতুন সারি যোগ করে।
- `UPDATE … SET` সেই সারিগুলো বদলায়, যেগুলো `WHERE` খুঁজে পায়।
- `DELETE` সেই সারিগুলো মুছে দেয়, যেগুলো `WHERE` খুঁজে পায়।

`RETURNING` লিখলে পরিবর্তনের পরের সারিগুলো দেখা যায়। তাই নতুন `id` জানতে আলাদা Query লাগে না।

<!-- example -->
### বাস্তব উদাহরণ: নতুন সদস্য যোগ করা, আর আগে থেকে থাকলে তাঁর তথ্য বদলানো

```sql queries/02-change-data.sql
INSERT INTO members (name, phone, email)
VALUES ('Rafi Islam', '01000000004', 'rafi.islam@example.com')
ON CONFLICT (phone) DO UPDATE SET email = EXCLUDED.email
RETURNING id, name, email;
```

একই ফোন নম্বর দুইবার থাকতে পারে না, আর এই নম্বরটি আগে থেকেই আছে। `ON CONFLICT` তখন ত্রুটি দেখিয়ে থেমে না গিয়ে সেই সারিটি বদলে দেয়। যে সারিটি যোগ করা যায়নি, `EXCLUDED` বলতে সেটিকেই বোঝায়।

<!-- mistake -->
### সাধারণ ভুল: `WHERE` না লেখা

`DELETE FROM loans;` লিখলে ধারের সব হিসাব মুছে যায়। আগে `WHERE` লিখুন এবং `SELECT` দিয়ে পরীক্ষা করে নিন। হাতে কিছু বদলানোর সময় `BEGIN;` দিয়ে শুরু করুন, যাতে ভুল হলে `ROLLBACK;` দিয়ে ফিরে যাওয়া যায়।

## ER Diagram
<!-- id: er-diagrams; level: beginner -->

**ER Diagram** (Entity–Relationship Diagram) হলো টেবিলগুলো ও তাদের সম্পর্কের একটি ছবি। SQL লেখার আগেই এটি তৈরি করুন:

1. কাজটি সহজ বাক্যে লিখুন: "একজন সদস্য একটি বইয়ের একটি কপি ধার নেন।"
2. বাক্যের বিশেষ্যগুলো হয় টেবিল, আর সেগুলোর তথ্য হয় কলাম।
3. ক্রিয়াগুলো হয় টেবিলের মাঝখানের দাগ।
4. প্রতিটি দাগের দুই প্রান্তে লিখুন, কয়টি থাকতে পারে। একে বলে **Cardinality**।

| সম্পর্ক | উদাহরণ | SQL-এ |
|---|---|---|
| One-to-One | একটি ধার ও তার জরিমানা | Foreign Key-টিই আবার Primary Key |
| One-to-Many | একটি বই ও তার কপিগুলো | যে দিকে অনেকগুলো, সেই টেবিলে Foreign Key |
| Many-to-Many | বই ও লেখক | মাঝখানে আরেকটি টেবিল, যার নাম **Junction Table** |

<!-- example -->
### বাস্তব উদাহরণ: লেখার আকারে গ্রন্থাগারের নকশা

```mermaid README.md
erDiagram
    books ||--o{ copies : "has"
    copies ||--o{ loans : "is lent in"
    members ||--o{ loans : "makes"
    loans ||--o| fines : "may lead to"
```

এই ভাষার নাম **Mermaid**। এটি দেখে GitHub ছবি এঁকে দেয়। পুরো ছবিটি [README](README.bn.md#টেবিলগুলো)-তে আছে। `||` মানে ঠিক একটি, `o{` মানে একটিও নয় বা অনেকগুলো, আর `o|` মানে একটিও নয় বা একটি।

<!-- mistake -->
### সাধারণ ভুল: এক কলামে পুরো তালিকা রাখা

`authors = 'Kernighan, Ritchie'` লেখা Junction Table বানানোর চেয়ে সহজ মনে হয়। কিন্তু তখন Index দিয়ে Ritchie-র সব বই খুঁজে পাওয়া যায় না, লেখকের নাম এক জায়গায় বদলানো যায় না, বানান ভুলও ধরা পড়ে না।

## Normalization
<!-- id: normalization; level: intermediate -->

একই তথ্য দুই জায়গায় লেখা থাকলে একসময় দুটিতে গরমিল হবেই। **Normalization** মানে টেবিলগুলো এমনভাবে ভাগ করা, যাতে প্রতিটি তথ্য শুধু এক জায়গায় থাকে। তা না করলে তিন ধরনের সমস্যা হয়:

- **বদলানোর সময়:** একটি সারিতে ফোন নম্বর বদলালেন, কিন্তু বাকিগুলোর কথা ভুলে গেলেন।
- **যোগ করার সময়:** যে সদস্য এখনো কোনো বই নেননি, তাঁকে যোগ করা যায় না।
- **মোছার সময়:** শেষ ধারটি মুছলে সদস্যের তথ্যও হারিয়ে যায়।

কাজটি তিন ধাপে করা হয়:

| ধাপ | নিয়ম | গ্রন্থাগারে |
|---|---|---|
| **1NF** | প্রতিটি ঘরে একটি মাত্র মান | এক স্লিপের দুটি বই হয়ে যায় দুটি সারি |
| **2NF** | কোনো তথ্য Key-এর শুধু একটি অংশের ওপর নির্ভর করবে না | বইয়ের নাম নির্ভর করে কপির ওপর, স্লিপের ওপর নয় |
| **3NF** | Key নয় এমন কলামের ওপর কোনো তথ্য নির্ভর করবে না | ফোন নম্বর নির্ভর করে সদস্যের ওপর, স্লিপের ওপর নয় |

"নির্ভর করা" বুঝতে একটি সহজ প্রশ্ন করুন: কপির কোড জানা থাকলে কি বইয়ের নামও জানা যায়? উত্তর হ্যাঁ হলে বইয়ের নাম কোডের ওপর নির্ভর করে। একে বলে **Functional Dependency**।

<!-- example -->
### বাস্তব উদাহরণ: এলোমেলো তালিকা থেকে 1NF

```sql queries/07-normalization.sql
CREATE TEMPORARY TABLE first_form AS
SELECT slip, split_part(item, ': ', 1) AS code, split_part(item, ': ', 2) AS title, member, phone, borrowed_on
FROM sheet, string_to_table(copies, '; ') AS item;
```

`string_to_table` একটি তালিকাকে ভেঙে আলাদা আলাদা সারি বানায়। ফাইলটি চালালে তিনটি ধাপই পরপর দেখতে পাবেন।

<!-- mistake -->
### সাধারণ ভুল: যা আসলে একই তথ্য নয়, তা-ও সরিয়ে ফেলা

অর্ডারে লেখা দাম আর পণ্যের দাম দেখতে একই। কিন্তু অর্ডারের দামটি আলাদা একটি তথ্য: সেদিন ক্রেতা কত টাকা দিয়েছিলেন। এটি অর্ডারের সঙ্গেই রাখুন। নইলে নতুন দাম বসালে পুরোনো বিলও বদলে যাবে।

## সম্পর্কযুক্ত সারি মোছা
<!-- id: referential-integrity; level: intermediate -->

Foreign Key নিশ্চিত করে যে অন্য সারিটি সত্যিই আছে। একে বলে **Referential Integrity**। নতুন সারি যোগ করার সময় PostgreSQL এটি যাচাই করে, আবার যে সারির ওপর অন্যরা নির্ভর করে আছে তা মোছার সময়ও যাচাই করে। তখন কী হবে, তা আপনি ঠিক করেন:

| `ON DELETE` | নির্ভরশীল সারিগুলোর যা হয় |
|---|---|
| `NO ACTION` (কিছু না লিখলে এটিই) বা `RESTRICT` | থেকে যায়, আর মোছার কাজটি আটকে দেওয়া হয় |
| `CASCADE` | সেগুলোও মুছে যায় |
| `SET NULL` | থেকে যায়, তবে তাদের Foreign Key হয়ে যায় `NULL` |

<!-- example -->
### বাস্তব উদাহরণ: জরিমানা তার ধারের সঙ্গে বাঁধা

```sql schema/01-tables.sql
CREATE TABLE fines (
  loan_id integer PRIMARY KEY REFERENCES loans (id) ON DELETE CASCADE,
  amount  integer NOT NULL CHECK (amount > 0),
  paid_at timestamptz
);
```

ধারের হিসাব না থাকলে জরিমানার কোনো অর্থ থাকে না, তাই দুটি একসঙ্গে মুছে যায়। কিন্তু যে সদস্যের নামে ধারের হিসাব আছে, তাঁকে মোছাই যায় না। কারণ `loans.member_id`-তে `CASCADE` নেই।

<!-- mistake -->
### সাধারণ ভুল: সব জায়গায় `CASCADE` লেখা

বই, কপি ও ধার সবগুলো `CASCADE` দিয়ে যুক্ত থাকলে একটি বই মুছলে তার পুরো ইতিহাসও কোনো প্রশ্ন ছাড়াই মুছে যেত। যে অংশ একা থাকতে পারে না, শুধু তার জন্যই এটি ব্যবহার করুন।

## Join
<!-- id: joins; level: intermediate -->

**Join** দুটি টেবিলের সারি পাশাপাশি বসায়। কোন সারির সঙ্গে কোনটি মিলবে, তা বলে দেয় `ON`। Join নানা রকমের হয়, আর তফাত একটিই: যে সারির কোনো জোড়া নেই, তার কী হবে।

| Join | যা রাখে |
|---|---|
| `JOIN` বা `INNER JOIN` | শুধু যেসব সারির জোড়া আছে |
| `LEFT JOIN` | বাঁ দিকের টেবিলের সব সারি |
| `RIGHT JOIN` | ডান দিকের টেবিলের সব সারি |
| `FULL JOIN` | দুই টেবিলেরই সব সারি |
| `CROSS JOIN` | সব রকমের জোড়া, `ON` ছাড়াই |

যেখানে জোড়া পাওয়া যায় না, সেখানে অন্য টেবিলের কলামগুলোতে `NULL` থাকে।

<!-- example -->
### বাস্তব উদাহরণ: যে সদস্যরা কখনো বই নেননি

```sql queries/04-joins.sql
SELECT members.name
FROM members
LEFT JOIN loans ON loans.member_id = members.id
WHERE loans.id IS NULL;
```

`LEFT JOIN` সব সদস্যকেই রাখে। যাঁদের কোনো ধার নেই, তাঁদের ধারের কলামগুলোতে `NULL` থাকে, আর `WHERE` শুধু তাঁদেরই বেছে নেয়।

<!-- mistake -->
### সাধারণ ভুল: ডান দিকের টেবিলের শর্ত `WHERE`-এ লেখা

`LEFT JOIN loans … WHERE loans.returned_on > '2026-01-01'` লিখলে ধার না নেওয়া সব সদস্য বাদ পড়ে যান, কারণ `NULL` কখনো তুলনায় উত্তীর্ণ হয় না। শর্তটি `ON`-এ লিখুন। `NATURAL JOIN`-ও এড়িয়ে চলুন। এটি একই নামের সব কলাম মিলিয়ে দেয়, তাই নতুন একটি কলাম যোগ করলে অজান্তেই ফলাফল বদলে যেতে পারে।

## GROUP BY ও HAVING
<!-- id: group-by-having; level: intermediate -->

**Aggregate Function** অনেকগুলো সারি থেকে একটি মান বের করে: `count`, `sum`, `avg`, `min` ও `max`। `GROUP BY` পুরো টেবিলের বদলে প্রতিটি দলের জন্য আলাদা করে এই হিসাব করে।

- `count(*)` সব সারি গোনে। `count(email)` শুধু সেগুলো গোনে, যেখানে `email` `NULL` নয়।
- `WHERE` গোনার আগে সারি বাছাই করে। `HAVING` গোনার পরে দল বাছাই করে।
- `FILTER (WHERE …)` প্রতিটি দলের শুধু কিছু সারি গোনে।

<!-- example -->
### বাস্তব উদাহরণ: একাধিকবার বই নেওয়া সদস্যরা

```sql queries/03-groups-and-dates.sql
SELECT members.name, count(*) AS loans
FROM loans
JOIN members ON members.id = loans.member_id
GROUP BY members.id
HAVING count(*) > 1
ORDER BY loans DESC, members.name;
```

এখানে `name` নয়, `id` দিয়ে দল করা হয়েছে। কারণ দুজন সদস্যের নাম একই হতে পারে।

<!-- mistake -->
### সাধারণ ভুল: গোনার আগেই দুটি তালিকা জুড়ে দেওয়া

যে বইয়ের দুজন লেখক ও তিনটি কপি, Join করলে তার ছয়টি সারি হয়। তখন `count(copies.id)`-এর উত্তর আসে ৬। প্রতিটি তালিকা আলাদা Subquery-তে গুনুন, যেমনটি `src/library.ts` ফাইলের `searchBooks`-এ করা হয়েছে।

## তারিখ ও Time Zone
<!-- id: dates-and-times; level: intermediate -->

- `date` মানে একটি দিন, যেমন বই ফেরত দেওয়ার শেষ দিন। এক তারিখ থেকে আরেক তারিখ বিয়োগ করলে দিনের সংখ্যা পাওয়া যায়, আর `date + 14` মানে দুই সপ্তাহ পরের দিন।
- `timestamptz` মানে একটি সুনির্দিষ্ট মুহূর্ত, যেমন টাকা দেওয়ার সময়। PostgreSQL এটি UTC-তে জমা রাখে এবং আপনার সংযোগের Time Zone অনুযায়ী দেখায়।
- `interval` মানে সময়ের দৈর্ঘ্য, যেমন `interval '3 months'`।

কাজের কয়েকটি Function হলো `now()`, `CURRENT_DATE`, দুই তারিখের ব্যবধান জানতে `age(a, b)`, মাসের শুরু পেতে `date_trunc('month', d)` এবং নিজের মতো করে তারিখ লিখতে `to_char`।

<!-- example -->
### বাস্তব উদাহরণ: প্রতি মাসে কতগুলো ধার

```sql queries/03-groups-and-dates.sql
SELECT to_char(date_trunc('month', borrowed_on), 'YYYY-MM') AS month, count(*) AS loans
FROM loans
GROUP BY date_trunc('month', borrowed_on)
ORDER BY month;
```

<!-- mistake -->
### সাধারণ ভুল: সার্ভারের "আজ"-এর ওপর ভরসা করা

অনেক সার্ভার UTC অনুযায়ী চলে। ঢাকায় ভোর ৬টা বাজার আগে পর্যন্ত তাদের `CURRENT_DATE` আগের দিনই থাকে, ফলে জরিমানার হিসাবে এক দিনের ভুল হতে পারে। তাই এই প্রকল্পের `src/db.ts` প্রতিটি সংযোগের Time Zone হিসেবে `Asia/Dhaka` ঠিক করে দেয়। মুহূর্তের জন্য সব সময় `timestamptz` ব্যবহার করুন। শুধু `timestamp` লিখলে Time Zone-এর তথ্য হারিয়ে যায়।

## Subquery ও WITH
<!-- id: subqueries-and-ctes; level: intermediate -->

একটি Query-র ভেতরে লেখা আরেকটি Query-কে বলে **Subquery**। সেটি কী ফেরত দেয়, তার ওপর নির্ভর করে কোথায় ব্যবহার করা যাবে:

| যা ফেরত দেয় | যেখানে ব্যবহার করবেন |
|---|---|
| একটি মান | `SELECT`-এ, অথবা `=` ও `<`-এর পরে |
| একটি তালিকা | `IN`-এর পরে |
| কোনো সারি আছে কি নেই | `EXISTS`-এর পরে |
| একটি টেবিল | `FROM`-এ, সঙ্গে একটি নাম দিয়ে |

`WITH` দিয়ে Subquery-র একটি নাম দেওয়া যায় এবং সেটি সবার আগে লেখা যায়। একে বলে **CTE** (Common Table Expression)। তখন লম্বা একটি Query-ও রান্নার ধাপের মতো ওপর থেকে নিচে পড়া যায়।

<!-- example -->
### বাস্তব উদাহরণ: যে কপিগুলো এখনই ধার নেওয়া যাবে

```sql queries/05-subqueries.sql
WHERE copies.condition <> 'lost'
  AND NOT EXISTS (
    SELECT 1 FROM loans WHERE loans.copy_id = copies.id AND loans.returned_on IS NULL
  )
```

Subquery-টি বাইরের `copies.id` ব্যবহার করে, তাই প্রতিটি কপির জন্য প্রশ্ন করে: এটি কি এখন কারও কাছে আছে? প্রথম সারিটি পেলেই `EXISTS` থেমে যায়।

<!-- mistake -->
### সাধারণ ভুল: `=`-এর পরে এমন Subquery লেখা, যা কয়েকটি সারি দেয়

`WHERE author_id = (SELECT id FROM authors WHERE name ILIKE '%a%')` ততক্ষণ কাজ করে, যতক্ষণ একজন লেখকই মেলে। দ্বিতীয় জন যোগ হলেই ত্রুটি দেখা দেয়। একাধিক ফল আসার সম্ভাবনা থাকলে `IN` ব্যবহার করুন।

## Transaction ও Lock
<!-- id: transactions-and-locks; level: intermediate -->

**Transaction** কয়েকটি নির্দেশকে একসঙ্গে বেঁধে একটি কাজ বানায়। `BEGIN`-এর পর থেকে `COMMIT` পর্যন্ত কিছুই চূড়ান্ত নয়। `ROLLBACK` লিখলে বা সংযোগ কেটে গেলে সবকিছু বাতিল হয়ে যায়।

এর চারটি প্রতিশ্রুতিকে একসঙ্গে বলে **ACID**: হয় সব হবে, নয়তো কিছুই না (Atomic); নিয়মগুলো সব সময় মানা হবে (Consistent); অর্ধেক হওয়া কাজ অন্যরা দেখবে না (Isolated); আর চূড়ান্ত হওয়া কাজ সার্ভার হঠাৎ বন্ধ হলেও থেকে যাবে (Durable)।

**Lock** অন্যদের অপেক্ষা করায়। যে সারি আপনি বদলান, PostgreSQL নিজেই সেটিতে Lock দেয়। কোনো সারি শুধু পড়ছেন, কিন্তু তার ওপর ভিত্তি করে সিদ্ধান্ত নেবেন, এমন হলে `SELECT … FOR UPDATE` দিয়ে Lock দিন।

<!-- example -->
### বাস্তব উদাহরণ: একজন সদস্যের কাছে একসঙ্গে সর্বোচ্চ তিনটি বই

```ts src/library.ts
    // Locks the member's row: a second desk waits here until this transaction ends.
    const [member] = await tx.query("SELECT id FROM members WHERE id = $1 FOR UPDATE", [memberId]);
    if (!member) throw new LibraryError("NOT_FOUND", `There is no member ${memberId}`);
```

Lock না থাকলে দুজন কর্মী একই মুহূর্তে গুনে দেখতেন "একটি বই আছে", তারপর দুজনেই আরও দুটি করে দিয়ে দিতেন। Lock থাকায় প্রথম জনের কাজ শেষ হওয়ার পরই দ্বিতীয় জন গুনতে পারেন।

<!-- mistake -->
### সাধারণ ভুল: আগে দেখে নিয়ে সেই উত্তরে ভরসা করা

"কপিটি কি আছে?" আর "ধার দাও" দুটি আলাদা ধাপ, আর মাঝখানে অন্য কেউ ঢুকে পড়তে পারে। সিদ্ধান্তটি এক ধাপে ডেটাবেসকেই নিতে দিন। এখানে একটি Unique Index প্রতিটি কপির জন্য একসঙ্গে একটির বেশি চলমান ধার রাখতে দেয় না, প্রোগ্রাম যা-ই করুক।

## View
<!-- id: views; level: intermediate -->

**View** হলো নাম দেওয়া একটি Query। টেবিলের মতোই এটি পড়া যায়, কিন্তু এর ভেতরে কোনো তথ্য জমা থাকে না। PostgreSQL প্রতিবার Query-টি নতুন করে চালায়, তাই উত্তর সব সময় হালনাগাদ থাকে।

কোনো Query অনেক জায়গায় দরকার হলে, কিংবা কাউকে তথ্যের শুধু একটি অংশ দেখাতে চাইলে View তৈরি করুন।

<!-- example -->
### বাস্তব উদাহরণ: সবচেয়ে জনপ্রিয় বই

```sql schema/02-views-and-functions.sql
CREATE VIEW popular_books AS
SELECT books.id, books.title, count(loans.id) AS times_borrowed
FROM books
LEFT JOIN copies ON copies.book_id = books.id
LEFT JOIN loans ON loans.copy_id = copies.id
GROUP BY books.id;
```

এখন শুধু `SELECT * FROM popular_books` লিখলেই চলে। এই View-তে কোনো সদস্যের নাম নেই, তাই এটি সবাই পড়তে পারে।

<!-- mistake -->
### সাধারণ ভুল: View ব্যবহার করলে গতি বাড়বে ভাবা

View লেখার পরিশ্রম কমায়, সময় কমায় না। ধীর কোনো প্রতিবেদন একটু পুরোনো হলেও চললে `MATERIALIZED VIEW` ব্যবহার করুন। এটি ফলাফল জমা রাখে এবং `REFRESH MATERIALIZED VIEW` না চালানো পর্যন্ত সেটিই দেখায়।

## Function ও Procedure
<!-- id: functions-and-procedures; level: intermediate -->

দুটিই কিছু SQL-এর একটি নাম দিয়ে তা ডেটাবেসে রেখে দেয়।

| প্রশ্ন | Function | Procedure |
|---|---|---|
| কী কাজে লাগে? | একটি মান বের করতে | একটি কাজ করতে |
| কীভাবে ব্যবহার করবেন? | Query-র ভেতরে: `SELECT late_fee(…)` | আলাদাভাবে: `CALL close_for_holiday(…)` |
| মান ফেরত দেয়? | হ্যাঁ | সাধারণত না |

সহজগুলো SQL-এই লেখা যায়। Variable, `IF` বা Loop দরকার হলে আছে PostgreSQL-এর নিজস্ব ভাষা **PL/pgSQL**।

<!-- example -->
### বাস্তব উদাহরণ: দেরির টাকার একটিই নিয়ম

```sql schema/02-views-and-functions.sql
-- 5 taka for each day after the due date.
CREATE FUNCTION late_fee(due_on date, returned_on date) RETURNS integer
LANGUAGE sql IMMUTABLE
RETURN GREATEST(returned_on - due_on, 0) * 5;
```

Trigger, প্রতিবেদন ও প্রোগ্রাম সবাই এই Function ব্যবহার করে, তাই টাকার পরিমাণ এক জায়গাতেই লেখা থাকে। `IMMUTABLE` মানে একই মান দিলে সব সময় একই ফল পাওয়া যাবে।

<!-- mistake -->
### সাধারণ ভুল: পুরো প্রোগ্রাম ডেটাবেসের ভেতরে নিয়ে যাওয়া

সাধারণ কোডের তুলনায় ডেটাবেসের Function পরীক্ষা করা, খুঁজে পাওয়া ও বদলানো কঠিন। যে নিয়মগুলো তথ্যকে রক্ষা করে বা কয়েকটি প্রোগ্রামে একসঙ্গে লাগে, শুধু সেগুলো সেখানে রাখুন। বাকিটা প্রোগ্রামেই থাকুক।

## Trigger
<!-- id: triggers; level: intermediate -->

সারি বদলালে **Trigger** নিজে থেকেই একটি Function চালায়। কখন চলবে, তা আপনি ঠিক করেন:

- `BEFORE` দিলে নতুন সারিটি তখনো বদলানো বা আটকানো যায়। `AFTER` ব্যবহার করা হয় অন্য টেবিলে কিছু করার জন্য।
- `INSERT`, `UPDATE` ও `DELETE` বলে দেয় কোন পরিবর্তনে এটি চলবে।
- `WHEN` দিয়ে বাড়তি শর্ত দেওয়া যায়।

Function-টির ভেতরে `NEW` মানে পরিবর্তনের পরের সারি, আর `OLD` মানে আগের সারি।

<!-- example -->
### বাস্তব উদাহরণ: দেরিতে আসা প্রতিটি বইয়ের জরিমানা

```sql schema/02-views-and-functions.sql
CREATE TRIGGER loans_add_late_fine
AFTER UPDATE OF returned_on ON loans
FOR EACH ROW
WHEN (OLD.returned_on IS NULL AND NEW.returned_on > NEW.due_on)
EXECUTE FUNCTION add_late_fine();
```

কোন প্রোগ্রাম বইটি ফেরত নিল, তাতে কিছু যায় আসে না। জরিমানা একই Transaction-এ জমা হয়, তাই কেউ তা লিখতে ভুলে যেতে পারে না।

<!-- mistake -->
### সাধারণ ভুল: Trigger-এর ভেতরে চমক লুকিয়ে রাখা

যেখানে `UPDATE` লেখা হয়, সেখান থেকে Trigger দেখা যায় না। তাই এর প্রভাব খুঁজে বের করা কঠিন। Trigger কম ব্যবহার করুন, ছোট রাখুন এবং কোথাও লিখে রাখুন। নিয়মটি একটি সারির ভেতরেই সীমিত হলে `CHECK` ব্যবহার করা সহজ।

## Index ও EXPLAIN
<!-- id: indexes-and-explain; level: intermediate -->

Index না থাকলে অল্প কয়েকটি সারি খুঁজতেও PostgreSQL পুরো টেবিল পড়ে। **Index** হলো আলাদা করে সাজানো একটি তালিকা, যা সরাসরি সেই সারিগুলোর কাছে নিয়ে যায়, ঠিক বইয়ের শেষের নির্ঘণ্টের মতো। সাধারণত যে ধরনটি ব্যবহার করা হয়, তার নাম **B-tree**।

এর একটি খরচও আছে। এটি জায়গা নেয়, আর প্রতিটি `INSERT`-এর সময় একে হালনাগাদ করতে হয়। তাই কারণ থাকলে তবেই Index দিন:

- Primary Key ও `UNIQUE` কলামে আগে থেকেই Index থাকে।
- Foreign Key-তে থাকে না, অথচ Join-এ প্রায়ই তা লাগে।
- কয়েকটি কলামের Index হলে প্রথম কলামটি সবচেয়ে গুরুত্বপূর্ণ।

`EXPLAIN ANALYZE` একটি Query চালায় এবং PostgreSQL কাজটি কীভাবে করল তা দেখায়। `Seq Scan` মানে পুরো টেবিল পড়া হয়েছে। `Index Scan` ও `Bitmap Index Scan` মানে Index ব্যবহার করা হয়েছে।

<!-- example -->
### বাস্তব উদাহরণ: দুই লাখ ধারের মধ্যে একজন সদস্যকে খোঁজা

```sql queries/08-indexes.sql
CREATE INDEX loan_history_member_idx ON loan_history (member_id, borrowed_on);

-- With the index, it goes straight to them. Compare the execution times.
EXPLAIN (ANALYZE, BUFFERS OFF)
SELECT * FROM loan_history WHERE member_id = 42;
```

এর আগে PostgreSQL দুই লাখ সারি পড়ে তার ১,৯৯,৯৬০টিই বাদ দিয়েছিল। ফাইলটি চালিয়ে প্রতিটি ফলাফলের শেষ লাইনের সময় মিলিয়ে দেখুন।

<!-- mistake -->
### সাধারণ ভুল: এমন Index দেওয়া, যা Query ব্যবহার করতে পারে না

`WHERE title ILIKE '%pro%'` সাধারণ Index ব্যবহার করতে পারে না, কারণ লেখাটির শুরু জানা নেই। `WHERE lower(email) = …`-এর জন্য Index দিতে হয় `lower(email)`-এর ওপর। আর টেবিল ছোট হলে `Seq Scan`-ই ঠিক, কারণ তখন সবটা পড়ে ফেলাই দ্রুত।

## ALTER TABLE
<!-- id: alter-table; level: intermediate -->

ব্যবহার হচ্ছে এমন ডেটাবেস মুছে আবার বানানো যায় না। `ALTER TABLE` সারিগুলো রেখেই টেবিল বদলায়। এটি দিয়ে কলাম যোগ করা, নাম বদলানো ও মোছা যায়, ধরন বদলানো যায়, আবার Constraint যোগ করা বা সরানোও যায়।

PostgreSQL-এ এই পরিবর্তনগুলোও Transaction-এর অংশ হতে পারে। কোনো একটি ধাপে ত্রুটি হলে `ROLLBACK` দিয়ে সবগুলো বাতিল করা যায়।

<!-- example -->
### বাস্তব উদাহরণ: প্রতিটি বইয়ের ভাষা যোগ করা

```sql queries/09-alter-table.sql
-- A new column. The rows that exist already get the default value.
ALTER TABLE books ADD COLUMN language text NOT NULL DEFAULT 'Bangla';

UPDATE books SET language = 'English' WHERE category = 'Technology';
```

`DEFAULT` না থাকলে PostgreSQL কাজটি করত না, কারণ পুরোনো সারিগুলো `NOT NULL` নিয়মটি ভাঙত।

<!-- mistake -->
### সাধারণ ভুল: সত্যিকারের ডেটাবেস হাতে বদলানো

তখন কী বদলেছে তা কেউ জানে না, আর অন্য কম্পিউটারগুলোর ডেটাবেসও আলাদা হয়ে যায়। প্রতিটি পরিবর্তন একটি ফাইলে লিখে Git-এ রাখুন। একেই বলে **Migration**, আর [Drizzle Kit](../11-drizzle-orm/CONCEPTS.bn.md#drizzle-kit-ও-migration) আপনার হয়ে তা লিখে দিতে পারে।

## Role ও Privilege
<!-- id: roles-and-privileges; level: intermediate -->

**Role** মানে একজন ব্যবহারকারী বা ব্যবহারকারীদের একটি দল। নতুন কোনো Role আপনার টেবিল পড়তে পারে না। প্রতিটি অধিকার, যাকে বলে **Privilege**, আপনি `GRANT` দিয়ে দেন এবং `REVOKE` দিয়ে ফিরিয়ে নেন।

প্রতিটি প্রোগ্রামকে শুধু তার দরকারি অধিকারটুকু দিন। তাহলে প্রতিবেদনের প্রোগ্রামের পাসওয়ার্ড চুরি গেলেও কেউ ফোন নম্বর পড়তে বা ধারের হিসাব মুছতে পারবে না।

<!-- example -->
### বাস্তব উদাহরণ: গ্রন্থাগারের কর্মী ও প্রতিবেদন

```sql schema/03-roles.sql
GRANT INSERT, UPDATE ON members, loans TO library_desk;
-- It can mark a fine as paid, but it can't change the amount.
GRANT INSERT, UPDATE (paid_at) ON fines TO library_desk;

-- The yearly report needs no names or phone numbers.
GRANT SELECT ON popular_books TO library_reports;
```

এই Role দুটি আসলে দুটি দল। কোনো প্রোগ্রামের জন্য দলের ভেতরে একজন ব্যবহারকারী তৈরি করুন: `CREATE ROLE desk_app LOGIN PASSWORD '…' IN ROLE library_desk;`।

<!-- mistake -->
### সাধারণ ভুল: প্রোগ্রামকে `postgres` নামে যুক্ত হতে দেওয়া

`postgres` হলো **Superuser**, কোনো অনুমতি যাচাই তাকে আটকায় না। তখন একটি ত্রুটি বা ফাঁস হওয়া একটি পাসওয়ার্ডই সবকিছু হারানোর জন্য যথেষ্ট। এটি শুধু সার্ভার প্রস্তুত করার কাজে ব্যবহার করুন।

## Node.js থেকে Pool ও নিরাপদ Query
<!-- id: pools-and-safe-queries; level: intermediate -->

সংযোগ খুলতে সময় লাগে, আর একটি সার্ভার সীমিত সংখ্যক সংযোগ নেয়, সাধারণত ১০০টি। **Pool** কয়েকটি সংযোগ খুলে রেখে সেগুলো ধার দেয়। প্রতিটি Query একটি সংযোগ নেয়, কাজ শেষ করে আবার ফেরত দেয়।

Query ও তার মানগুলো সব সময় আলাদা করে পাঠান। SQL-এ লিখবেন `$1` ও `$2`, আর মানগুলো থাকবে একটি তালিকায়। তখন PostgreSQL কোনো মানকে কখনো নির্দেশ মনে করে না। এভাবে **SQL Injection** ঠেকানো যায়, যেখানে কেউ ফর্মের ঘরে SQL লিখে দেয়।

<!-- example -->
### বাস্তব উদাহরণ: Pool তৈরি করা

```ts src/db.ts
  const pool = new pg.Pool({ connectionString: url, max: 10, options: `-c TimeZone=${TIME_ZONE}` });
```

প্রোগ্রাম চালু হওয়ার সময় একটিই Pool তৈরি করুন এবং সব জায়গায় সেটিই ব্যবহার করুন। `$1`, `$2` ও `$3` দিয়ে লেখা একটি Query দেখতে `src/library.ts` ফাইলের `searchBooks` খুলুন।

<!-- mistake -->
### সাধারণ ভুল: সরাসরি Pool-এ `BEGIN` চালানো

`pool.query("BEGIN")` হয়তো একটি সংযোগে চলবে, আর পরের Query চলবে অন্যটিতে। তখন Transaction কিছুই রক্ষা করে না। `pool.connect()` দিয়ে একটি সংযোগ নিন, সব ধাপ সেটি দিয়েই করুন এবং `finally`-তে `release()` চালান। `src/db.ts` ফাইলের `transaction` আপনার হয়ে এই কাজটি করে।

## Window Function
<!-- id: window-functions; level: advanced -->

`GROUP BY` অনেকগুলো সারি থেকে একটি সারি বানায়। **Window Function**-ও অনেকগুলো সারি দেখে হিসাব করে, কিন্তু ফলাফলে প্রতিটি সারিই থেকে যায়। একে চেনা যায় `OVER (…)` দেখে। কোন কোন সারি দেখা হবে, তা এখানেই লেখা থাকে:

- `OVER ()` মানে ফলাফলের সব সারি।
- `PARTITION BY member_id` প্রতিটি সদস্যের জন্য আলাদা দল বানায়।
- `ORDER BY borrowed_on` প্রতিটি দলের সারিগুলো ক্রমে সাজায়। তখন যোগফল এক সারি থেকে পরের সারিতে জমতে থাকে।

| Function | যা দেয় |
|---|---|
| `row_number()` | ১, ২, ৩, ৪ |
| `rank()` | ১, ২, ২, ৪: সমান সারিগুলো একই স্থান পায় |
| `dense_rank()` | ১, ২, ২, ৩: একই নিয়ম, তবে মাঝে কোনো সংখ্যা বাদ যায় না |
| `lag(x)`, `lead(x)` | আগের বা পরের সারির মান |

<!-- example -->
### বাস্তব উদাহরণ: সদস্যরা কত দিন পর আবার আসেন

```sql queries/11-window-functions.sql
SELECT
  members.name,
  loans.borrowed_on,
  row_number() OVER per_member AS visit,
  loans.borrowed_on - lag(loans.borrowed_on) OVER per_member AS days_later
FROM loans
JOIN members ON members.id = loans.member_id
WINDOW per_member AS (PARTITION BY loans.member_id ORDER BY loans.borrowed_on)
ORDER BY members.name, visit;
```

নুসরাত প্রতিবারই ২০ দিন পর আবার বই নিয়েছেন, আর মিম একবার নিয়েছেন ৬২ দিন পর। প্রত্যেকের প্রথম ধারের আগে কোনো সারি নেই, তাই সেখানে `days_later` হয় `NULL`। `WINDOW` নিয়মটির একটি নাম দেয়, ফলে সেটি একবার লিখলেই চলে।

<!-- mistake -->
### সাধারণ ভুল: `WHERE`-এ Window Function লেখা

`WHERE row_number() OVER (…) = 1` লিখলে ত্রুটি হয়, কারণ Window Function-এর হিসাব হয় `WHERE`-এর পরে। Query-টি `WITH`-এর ভেতরে রাখুন, আর বাছাই করুন তার বাইরে। ফাইলের শেষ Query-টি এভাবেই প্রতিটি সদস্যের সবশেষ ধার খুঁজে বের করে।

## Recursive Query
<!-- id: recursive-queries; level: advanced -->

দোকানের পণ্যের বিভাগ, কম্পিউটারের ফোল্ডার কিংবা মন্তব্যের নিচের উত্তর, এগুলো সবই **Tree** বা গাছের মতো সাজানো: প্রতিটি সারি একই টেবিলের আরেকটি সারিকে নিজের ওপরের সারি হিসেবে দেখায়। সাধারণ Join দিয়ে করতে গেলে প্রতিটি স্তরের জন্য একটি করে Join লাগে, অথচ স্তর কয়টি তা আগে থেকে জানা যায় না।

`WITH RECURSIVE` কাজটি করে দুই ভাগে, মাঝখানে থাকে `UNION ALL`:

1. প্রথম ভাগ শুরুর সারিগুলো খুঁজে বের করে, যেমন সবচেয়ে ওপরের বিভাগগুলো।
2. দ্বিতীয় ভাগ এই Query-র নিজের নামটিই ব্যবহার করে। সবশেষে পাওয়া সারিগুলো নিয়ে সেগুলোর নিচের সারি খোঁজে।

আর কোনো সারি না পাওয়া পর্যন্ত PostgreSQL দ্বিতীয় ভাগটি বারবার চালায়।

<!-- example -->
### বাস্তব উদাহরণ: গ্রন্থাগারের বিভাগগুলো

```sql queries/12-recursive-queries.sql
WITH RECURSIVE tree AS (
  SELECT id, name, 1 AS level, name AS path
  FROM sections
  WHERE parent_id IS NULL
  UNION ALL
  SELECT child.id, child.name, tree.level + 1, tree.path || ' > ' || child.name
  FROM tree
  JOIN sections AS child ON child.parent_id = tree.id
)
SELECT level, name, path
FROM tree
ORDER BY path;
```

`Technology`-র জন্য `path` হয় `Knowledge > Science > Technology`। ওয়েবসাইটে পৃষ্ঠার ওপরের দিকে এমন পথ দেখা যায়। সবচেয়ে ওপরের বিভাগগুলোর বদলে নির্দিষ্ট একটি বিভাগ থেকে শুরু করলে শুধু সেটি ও তার নিচের সবকিছু পাওয়া যায়।

<!-- mistake -->
### সাধারণ ভুল: তথ্যের ভেতরে চক্র থেকে যাওয়া

ক বিভাগটি খ-এর ভেতরে, আবার খ বিভাগটি ক-এর ভেতরে থাকলে Query-টি কখনো শেষ হয় না। শেষ বন্ধনীর পরে `CYCLE id SET is_circle USING way` লিখলে আগে দেখা কোনো সারিতে পৌঁছে সেটি থেমে যায় এবং সারিটি চিহ্নিত করে। আরও ভালো হয় প্রোগ্রাম যদি এমন পরিবর্তন করতেই না দেয়।

## JSONB
<!-- id: jsonb; level: advanced -->

কিছু তথ্য থাকে মাত্র কয়েকটি বইয়ের: কোনো পুরস্কার, অনুবাদকের নাম বা বিষয়ের তালিকা। `jsonb` কলামে এমন তথ্য JSON হিসেবে রাখা যায়, আর তার ভেতরে খোঁজাও যায়। যে তথ্য প্রতিটি বইয়েরই আছে, যেমন নাম, তা সাধারণ কলামে রাখুন। সেখানে ধরন, Constraint ও Foreign Key-র সুবিধা পাওয়া যায়।

| Operator | যা করে |
|---|---|
| `facts -> 'awards'` | মানটি JSON হিসেবে দেয় |
| `facts ->> 'language'` | মানটি সাধারণ লেখা হিসেবে দেয় |
| `facts @> '{"language": "Bangla"}'` | এটি ভেতরে আছে কি না দেখে |
| `facts ? 'awards'` | এই নামের Key আছে কি না দেখে |

**GIN Index** JSON-এর ভেতরের প্রতিটি Key ও প্রতিটি মানের তালিকা রাখে, সঙ্গে থাকে কোন কোন সারিতে সেগুলো আছে। তাই `@>` ও `?` পুরো টেবিল না পড়েই সারিগুলো খুঁজে পায়।

<!-- example -->
### বাস্তব উদাহরণ: ৫০ হাজার বইয়ের মধ্যে ১০০টি উর্দু বই

```sql queries/13-jsonb.sql
CREATE INDEX archive_facts_idx ON archive USING gin (facts);

ANALYZE archive;

-- A GIN index knows every key and value inside the JSON, and @> can use it.
EXPLAIN (ANALYZE, BUFFERS OFF)
SELECT * FROM archive WHERE facts @> '{"language": "Urdu"}';
```

ফলাফলে লেখা থাকে `Bitmap Index Scan`, অর্থাৎ PostgreSQL সরাসরি ওই ১০০টি সারিতে চলে গেছে। একই ফাইলের আগের Query-গুলোতে অন্য Operator-গুলোর ব্যবহার আছে, আর আছে শুধু একটি Key বদলানোর উপায়।

<!-- mistake -->
### সাধারণ ভুল: `->>` দিয়ে খুঁজে Index-এর সাহায্য আশা করা

`facts ->> 'language' = 'Urdu'` লিখলেও একই বইগুলো পাওয়া যায়, কিন্তু তখন ৫০ হাজার সারির সবই পড়তে হয়, কারণ GIN Index এই Operator চেনে না। শর্তটি `@>` দিয়ে লিখুন। সব সময় একই Key দিয়ে খুঁজলে `(facts ->> 'language')`-এর ওপর সাধারণ একটি Index দিলেও চলে।

## Full-Text Search
<!-- id: full-text-search; level: advanced -->

`ILIKE '%writing%'` অক্ষর মিলিয়ে দেখে, তাই "writes" খুঁজে পায় না। **Full-Text Search** মেলায় শব্দ:

- **tsvector** হলো খোঁজার জন্য তৈরি করে রাখা লেখা। এতে থাকে প্রতিটি শব্দের মূল রূপ, তাই "writes" ও "writing" দুটিই হয়ে যায় `write`। "the"-এর মতো শব্দ বাদ পড়ে।
- **tsquery** হলো প্রশ্নটি। মানুষ যা-ই লিখুক, `websearch_to_tsquery` তা থেকে প্রশ্ন বানিয়ে নেয়। Search Engine-এর মতোই উদ্ধৃতিচিহ্ন দিলে শব্দগুলো পাশাপাশি থাকতে হয়, আর বিয়োগচিহ্ন দিলে শব্দটি বাদ যায়।
- দুটি মেলে কি না তা দেখে `@@`।
- কতটা ভালো মিলেছে তা জানায় `ts_rank`, তাই সবচেয়ে ভালো ফলটি সবার আগে দেখানো যায়।

tsvector-এর ওপর GIN Index দিলে বড় টেবিলেও দ্রুত খোঁজা যায়।

<!-- example -->
### বাস্তব উদাহরণ: বইয়ের সারসংক্ষেপে খোঁজা

```sql queries/14-full-text-search.sql
SELECT
  title,
  round(ts_rank(search, query)::numeric, 2) AS score,
  ts_headline('english', body, query) AS found
FROM summaries, websearch_to_tsquery('english', 'programming') AS query
WHERE search @@ query
ORDER BY score DESC, title;
```

`search` একটি **Generated Column**: বইয়ের নাম ও লেখা থেকে PostgreSQL নিজেই এটি ভরে রাখে, আর নামের শব্দগুলোর গুরুত্ব বেশি। তাই *The C Programming Language* আসে *The Pragmatic Programmer*-এর আগে, যার শুধু লেখার ভেতরে "programs" আছে। যে শব্দগুলো মিলেছে, `ts_headline` সেগুলো চিহ্নিত করে দেখায়।

<!-- mistake -->
### সাধারণ ভুল: `'english'` দিয়ে বাংলা লেখায় খোঁজা

`'english'` শুধু ইংরেজি শব্দের রূপ চেনে, আর বাংলার জন্য PostgreSQL-এ কোনো অভিধান নেই। বাংলা লেখার জন্য `'simple'` ব্যবহার করুন। এটি প্রতিটি শব্দ যেমন আছে তেমনই রাখে, তাই `বই` খুঁজলে `বইগুলো` পাওয়া যায় না। পাঠকদের জন্য সেটি জরুরি হলে অন্য কোনো টুল লাগবে।

## Isolation Level
<!-- id: isolation-levels; level: advanced -->

আপনার Transaction চলার সময় অন্যরাও নিজেদের পরিবর্তন চূড়ান্ত করে। তার কতটুকু আপনি দেখবেন, তা ঠিক করে **Isolation Level**:

| স্তর | আপনার Query যা দেখে |
|---|---|
| Read Committed (আলাদা করে না বললে এটিই) | প্রতিটি Query শুরু হওয়ার আগে যা চূড়ান্ত হয়েছে |
| Repeatable Read | সব Query দেখে প্রথম Query-র সময়ের অবস্থা |
| Serializable | একই, আর ফলাফল এমন হয় যেন Transaction-গুলো একটির পর একটি চলেছে |

এটি সম্ভব হয়, কারণ `UPDATE` পুরোনো সারির ওপর লেখে না। সেটি সারির নতুন একটি সংস্করণ লেখে, আর যাদের এখনো দরকার তাদের জন্য পুরোনোটি থেকে যায়। এর নাম **MVCC** (Multi-Version Concurrency Control)। এ কারণেই সাধারণ `SELECT`-কে কোনো `UPDATE`-এর জন্য অপেক্ষা করতে হয় না।

কড়া দুটি স্তরের একটি খরচ আছে। PostgreSQL আপনার Transaction থামিয়ে `40001` ত্রুটি দিতে পারে, যাকে বলে **Serialization Failure**। তখন সেটি আবার চালাতে হয়।

<!-- example -->
### বাস্তব উদাহরণ: একটি কপি থাকতেই হবে

```ts src/retry.ts
  for (let attempt = 1; ; attempt++) {
    try {
      return await db.transaction(async (tx) => {
        await tx.run("SET TRANSACTION ISOLATION LEVEL SERIALIZABLE");
        return work(tx);
      });
    } catch (error) {
      const { code = "" } = error as { code?: string };
      if (attempt === attempts || !TRY_AGAIN.includes(code)) throw error;
```

গ্রন্থাগারে একটি বইয়ের দুটি কপি আছে, যার একটি সব সময় থাকতেই হবে। দুজন কর্মী একই মুহূর্তে আলাদা দুটি কপি ধার দিচ্ছেন, আর দুজনেই দেখছেন অন্য কপিটি তাকে আছে। একই সারি দুবার বদলাচ্ছে না, তাই সমস্যাটি ধরতে পারে শুধু Serializable। সেটি একজনকে `40001` দিয়ে থামিয়ে দেয়। তিনি আবার চেষ্টা করে দেখেন কপি আছে একটিই, তখন আর ধার দেন না।

এটি দেখতে দুটি সংযোগ লাগে। একটি সংযোগে যা দেখা যায়, অর্থাৎ সারির পুরোনো ও নতুন সংস্করণ, তা আছে `queries/15-isolation-levels.sql` ফাইলে।

<!-- mistake -->
### সাধারণ ভুল: শুধু শেষ Query-টি আবার চালানো

`40001` ত্রুটির পর পুরো Transaction বাতিল হয়ে যায়, আর আগে পড়া তথ্যও ততক্ষণে পুরোনো হয়ে যেতে পারে। তাই একেবারে প্রথম Query থেকে আবার শুরু করুন। কোনো বার্তা পাঠাতে হলে `COMMIT`-এর পরে পাঠান, নইলে সদস্য একই SMS দুবার পাবেন।

## Partitioning
<!-- id: partitioning; level: advanced -->

কোটি কোটি সারির টেবিল সামলানো কঠিন। তার Index হয় বিশাল, আর পুরোনো সারি মুছতে কয়েক ঘণ্টা লেগে যায়। **Partitioning** একটি টেবিলকে কয়েকটি ছোট টেবিলে ভাগ করে রাখে, যেগুলোকে বলে Partition। আপনি কিন্তু আগের মতো একটি টেবিলেই পড়েন ও লেখেন।

`PARTITION BY RANGE` ভাগ করে সময় বা সীমা ধরে, যেমন বছর। `LIST` ভাগ করে নির্দিষ্ট মান ধরে, যেমন শাখা। আর `HASH` সমানভাবে ভাগ করে দেয়।

- `WHERE`-এ তারিখ থাকলে Query শুধু দরকারি Partition-গুলো পড়ে। একে বলে **Partition Pruning**।
- একটি `DROP TABLE` দিয়েই পুরোনো তথ্য এক মুহূর্তে সরানো যায়।
- যে কলাম দিয়ে টেবিল ভাগ করা হয়, সেটি Primary Key-তে থাকতেই হবে।

বেশির ভাগ টেবিলে এর দরকার হয় না। PostgreSQL-এর নির্দেশিকা এটি ব্যবহার করতে বলে এমন টেবিলের জন্য, যা সার্ভারের মেমোরির চেয়েও বড়।

<!-- example -->
### বাস্তব উদাহরণ: প্রতি বছরের উপস্থিতির হিসাব

```sql queries/16-partitioning.sql
CREATE TEMPORARY TABLE visits (
  id         bigint NOT NULL,
  member_id  integer NOT NULL,
  visited_on date NOT NULL,
  PRIMARY KEY (id, visited_on)
) PARTITION BY RANGE (visited_on);

-- The first day belongs to the partition, the last one doesn't.
CREATE TEMPORARY TABLE visits_2024 PARTITION OF visits
  FOR VALUES FROM ('2024-01-01') TO ('2025-01-01');
```

`visits` টেবিলের নিজের কোনো সারি নেই। `INSERT INTO visits` লিখলে প্রতিটি সারি ঠিক বছরের Partition-এ চলে যায়। এটি অনুশীলনের ফাইল বলেই টেবিলগুলো অস্থায়ী। সত্যিকারের প্রকল্পে `TEMPORARY` লিখবেন না।

<!-- mistake -->
### সাধারণ ভুল: পরের বছরের Partition তৈরি না রাখা

তখন ১ জানুয়ারি থেকে প্রতিটি `INSERT` ব্যর্থ হয়, আর বার্তা আসে `no partition of relation "visits" found for row`। পরের Partition-গুলো আগেভাগেই তৈরি করুন, এমন একটি কাজ দিয়ে যা নিজে থেকেই চলে। কোথাও জায়গা না পাওয়া সারি `DEFAULT` Partition-এ রাখা যায়, তবে সেটি ফাঁকা থাকারই কথা, তাই মাঝে মাঝে খুলে দেখুন।
