# SQL নাকি MongoDB: প্রকল্পের ডেটাবেস বাছবেন যেভাবে
<!-- date: 2026-12-26; tutorials: postgresql, mongodb -->

একই ছোট দোকান PostgreSQL ও MongoDB-তে দেখুন, দুটিকেই একই প্রশ্ন করুন, আর অভ্যাসে নয়, কারণ জেনে বেছে নিন।

## একই অর্ডার, রাখার দুটি উপায়

PostgreSQL-এর মতো SQL ডেটাবেস তথ্য রাখে টেবিলে, আর একটি টেবিলের সব সারিতে একই কলাম থাকে। একটি অর্ডার এখানে তিনটি টেবিলে ভাগ হয়ে থাকে:

```sql
CREATE TABLE products (
  id      text PRIMARY KEY,
  name    text NOT NULL,
  price   integer NOT NULL CHECK (price > 0),
  details jsonb NOT NULL DEFAULT '{}'
);
CREATE TABLE orders (
  id       integer PRIMARY KEY,
  customer text NOT NULL
);
CREATE TABLE order_items (
  order_id   integer REFERENCES orders,
  product_id text REFERENCES products,
  quantity   integer NOT NULL CHECK (quantity > 0),
  price      integer NOT NULL,
  PRIMARY KEY (order_id, product_id)
);
```

MongoDB রাখে **Document**। দেখতে এটি JavaScript-এর Object-এর মতো, আর একটি Document-এই পুরো অর্ডার ধরে যায়:

```js
await orders.insertOne({
  _id: 1,
  customer: "Nusrat Jahan",
  items: [
    { productId: "tote-bag", name: "Jute tote bag", quantity: 2, price: 850 },
    { productId: "coasters", name: "Set of six coasters", quantity: 1, price: 320 },
  ],
});
```

অর্ডারটি দেখাতে MongoDB-কে একটি Document পড়লেই চলে: `await orders.findOne({ _id: 1 })`। PostgreSQL-কে টুকরোগুলো [Join](../../14-postgresql/CONCEPTS.bn.md#join) দিয়ে জোড়া দিতে হয়:

```sql
SELECT o.customer, p.name, i.quantity, i.price
FROM orders AS o
JOIN order_items AS i ON i.order_id = o.id
JOIN products AS p ON p.id = i.product_id
WHERE o.id = 1;
```

এই প্রশ্নের জন্য MongoDB বেশি সুবিধার। তাদের নিজেদের নির্দেশিকাতেই নিয়মটি আছে: যে তথ্য একসঙ্গে লাগে, তা [একসঙ্গেই রাখুন](https://www.mongodb.com/docs/manual/data-modeling/)।

## সব অর্ডার নিয়ে একটি প্রশ্ন

এবার দোকানের মালিক জানতে চান, কোন পণ্য থেকে সবচেয়ে বেশি টাকা আসে। SQL-এ আপনি বলে দেন, ফলটি কেমন হবে:

```sql
SELECT p.name, SUM(i.quantity) AS sold, SUM(i.quantity * i.price) AS revenue
FROM order_items AS i
JOIN products AS p ON p.id = i.product_id
GROUP BY p.id
ORDER BY revenue DESC;
```

MongoDB-তে [Aggregation Pipeline](../../09-mongodb/CONCEPTS.bn.md#aggregation-pipeline) দিয়ে ধাপগুলো একে একে লেখেন:

```js
await orders.aggregate([
  { $unwind: "$items" },
  { $group: {
    _id: "$items.productId",
    sold: { $sum: "$items.quantity" },
    revenue: { $sum: { $multiply: ["$items.quantity", "$items.price"] } },
  } },
  { $sort: { revenue: -1 } },
]).toArray();
```

তিনটি নমুনা অর্ডার দিয়ে দুটিতেই একই উত্তর এসেছে: ব্যাগ থেকে ২,৫৫০ টাকা, কার্পেট থেকে ২,৪০০ আর কোস্টার থেকে ১,৬০০। অর্থাৎ কাজটি দুটিই পারে। কিন্তু দোকানে প্রতি মাসে নতুন নতুন প্রশ্ন ওঠে। টেবিল যেকোনো দিক থেকে জোড়া দেওয়া যায়, এমনকি আগে যা কেউ ভাবেননি সেভাবেও। Document দ্রুত পড়া যায় সেই এক দিক থেকে, যেদিকের কথা ভেবে সেটি বানানো।

## প্রোগ্রামে ভুল থাকলে কী হয়

বড় পার্থক্যটি এখানেই। একই তিনটি ভুল দুটি ডেটাবেসেই করে দেখা হয়েছে:

| ভুল | PostgreSQL | বাড়তি নিয়ম ছাড়া MongoDB |
|---|---|---|
| `tote-bgg` অর্ডার করা, যে পণ্য নেই | Foreign Key ফিরিয়ে দেয় | জমা হয়ে যায় |
| `price`-এর বদলে `prise` লিখে পণ্য রাখা | ফিরিয়ে দেয়, এমন কলাম নেই | জমা হয়, আর দাম দিয়ে খুঁজলে পণ্যটি বাদ পড়ে |
| কোনো অর্ডারে আছে এমন পণ্য মোছা | Foreign Key ফিরিয়ে দেয় | মুছে যায় |

MongoDB-তেও নিয়ম যোগ করা যায়। [Schema Validation](../../09-mongodb/CONCEPTS.bn.md#schema-validation) চালু করার পর দ্বিতীয় ভুলটি সে "Document failed validation" বলে ফিরিয়ে দিয়েছে। কিন্তু এতে [Foreign Key](../../14-postgresql/CONCEPTS.bn.md#primary-candidate-ও-foreign-key) নেই, তাই প্রথম আর তৃতীয় ভুলটি আপনার কোডকেই ঠেকাতে হবে।

## যে চারটি কারণ আসলে কারণ নয়

- **"আমার একেক পণ্যের একেক বিবরণ, তাই MongoDB লাগবে।"** `jsonb` কলামেও এগুলো রাখা যায়। `SELECT name FROM products WHERE details->>'shape' = 'round';` লিখলে গোল কোস্টারগুলো পাওয়া যায়। দেখুন [JSONB](../../14-postgresql/CONCEPTS.bn.md#jsonb)।
- **"MongoDB বেশি দ্রুত।"** সেটি নির্ভর করে প্রশ্নের ওপর, Index-এর ওপর, আর তথ্য কীভাবে রেখেছেন তার ওপর। অন্যের দেওয়া সংখ্যা বিশ্বাস করার আগে নিজের Query-র সময় মেপে দেখুন।
- **"MongoDB-তে Transaction নেই।"** আছে, যদি সেটি [Replica Set বা Sharded Cluster](https://www.mongodb.com/docs/manual/core/transactions/) হিসেবে চলে। নিজের কম্পিউটারে একটি সার্ভার দিয়েই Replica Set বানানো যায়। আর একটি Document-এর বদল সব সময় হয় পুরোটা হয়, নয়তো একটুও হয় না।
- **"MongoDB-তে পরিকল্পনা লাগে না।"** কোন তথ্য কোন Document-এ যাবে, তা আপনাকেই ঠিক করতে হয়। [Embedding ও Referencing](../../09-mongodb/CONCEPTS.bn.md#embedding-বনাম-referencing)-এর সিদ্ধান্ত বরং আরও আগে নিতে হয়, কারণ তথ্য কীভাবে পড়বেন তার ওপরই গঠনটি নির্ভর করে।

## যে চারটি প্রশ্নে সিদ্ধান্ত হয়ে যায়

1. অনেক কিছু কি একে অন্যের সঙ্গে যুক্ত, যেমন ক্রেতা, অর্ডার, পণ্য ও পেমেন্ট? SQL নিন।
2. একটি ভুল মান জমা হলে কি টাকা বা বিশ্বাসের ক্ষতি হবে? SQL নিন, কারণ নিয়ম লিখে রাখলে ডেটাবেস নিজেই তা ফিরিয়ে দেয়।
3. প্রায় সব সময় কি একটি জিনিস পুরোটা একসঙ্গে পড়েন ও লেখেন, আর একেকটির গঠন কি একেক রকম? MongoDB নিন।
4. দুটিই কি চলে? আপনার দল যেটি জানে, সেটি নিন।

| প্রকল্প | পছন্দ | কারণ |
|---|---|---|
| অনলাইন দোকান, পরীক্ষার ফল, ক্লিনিকের অ্যাপয়েন্টমেন্ট | SQL | অনেক সম্পর্ক ও কড়া নিয়ম |
| ফর্ম তৈরির অ্যাপ, যেখানে একেক গ্রাহকের একেক প্রশ্ন | MongoDB | প্রতিটি ফর্মের গঠন আলাদা, আর পুরোটা একসঙ্গে পড়া হয় |
| খুব আলাদা আলাদা বিবরণের পণ্যতালিকা | দুটিই চলে | Document, অথবা একটি `jsonb` কলাম |

তবু নিশ্চিত হতে না পারলে PostgreSQL দিয়ে শুরু করুন। বেশি কড়া একটি নিয়ম পরে সহজেই সরানো যায়। কিন্তু এক বছর ধরে জমা হওয়া ভুল তথ্য ঠিক করা কঠিন।

এই লেখার দোকানটির জন্য পছন্দ PostgreSQL। টাকা ও মজুত এর ওপর নির্ভর করে, আর মালিকের পরের প্রশ্নটি কী হবে তা কারও জানা নেই।

পার্থক্যটি নিজে বুঝতে [MongoDB প্রকল্পে](../../09-mongodb/README.bn.md) একটি অর্ডার দিন। তারপর [PostgreSQL প্রকল্পটি](../../14-postgresql/README.bn.md) খুলুন, এর জন্য ডেটাবেস ইনস্টল করতে হয় না। সেখানে এমন একটি কপি ধার দেওয়ার চেষ্টা করুন, যা নেই:

```sql
INSERT INTO loans (copy_id, member_id) VALUES (999, 1);
```

কোন নিয়মে আটকে গেলেন, উত্তরেই তার নাম পাবেন।
