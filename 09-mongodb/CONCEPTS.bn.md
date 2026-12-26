# MongoDB-এর ধারণাসমূহ

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

MongoDB এমন একটি ডেটাবেস, যেখানে তথ্য Document আকারে রাখা হয়। এগুলো দেখতে অনেকটা JavaScript-এর Object-এর মতো। এখানকার ধারণাগুলো একটি ছোট দোকানের তথ্য সংরক্ষণের কোড থেকে নেওয়া হয়েছে, যার মধ্যে আছে পণ্যের তালিকা, অর্ডার ও বিক্রির প্রতিবেদন। কোডে Mongoose ব্যবহার করা হয়েছে, যা MongoDB-র সঙ্গে Schema ব্যবহারের সুযোগ দেয়।

<!-- contents -->
**প্রাথমিক স্তর:** [NoSQL ও Document Model](#nosql-ও-document-model) · [BSON বনাম JSON](#bson-বনাম-json) · [Collection ও CRUD](#collection-ও-crud) · [Connection সামলানো](#connection-সামলানো) · [Pagination ও Filtering](#pagination-ও-filtering)

**মধ্যম স্তর:** [Embedding বনাম Referencing](#embedding-বনাম-referencing) · [Schema Validation](#schema-validation) · [Indexing ও Query-র গতি](#indexing-ও-query-র-গতি) · [Aggregation Pipeline](#aggregation-pipeline) · [Transaction](#transaction)

**উচ্চতর স্তর:** [Compound Index ও ESR নিয়ম](#compound-index-ও-esr-নিয়ম) · [আরও শক্তিশালী Aggregation](#আরও-শক্তিশালী-aggregation) · [Change Stream](#change-stream) · [Replication, Write Concern ও Read Concern](#replication-write-concern-ও-read-concern) · [Sharding ও Shard Key](#sharding-ও-shard-key)
<!-- /contents -->

## NoSQL ও Document Model
<!-- id: nosql-document-model; level: beginner -->

SQL ডেটাবেসে তথ্য থাকে টেবিলে, আর টেবিলের কলাম আগে থেকেই ঠিক করা থাকে। যেসব ডেটাবেস অন্যভাবে কাজ করে, তাদের বলা হয় **NoSQL**। MongoDB একটি **Document** ডেটাবেস। এখানে প্রতিটি তথ্য একটি Document, যাতে নামসহ একাধিক Field থাকে। একটি Field-এর ভেতরে তালিকা বা আরেকটি Document-ও রাখা যায়।

| SQL | MongoDB |
|---|---|
| Table | Collection |
| Row | Document |
| Column | Field |
| `JOIN` | ভেতরে রাখা তথ্য অথবা `$lookup` |

যেসব তথ্য একসঙ্গে লাগে, সেগুলো একসঙ্গেই রাখা যায়। তাই অনেক সময় একবার পড়লেই সব পাওয়া যায়। তবে তথ্যগুলোর মধ্যে চারদিকে অনেক সম্পর্ক থাকলে সাধারণত SQL ডেটাবেসই ভালো।

<!-- example -->
### বাস্তব উদাহরণ: একেক পণ্যের একেক রকম বিবরণ

```js src/seed.js
  { slug: "tote-bag", name: "Jute Tote Bag", category: "bags", price: 850, stock: 24, details: { size: "38 × 40 cm" } },
  { slug: "storage-basket", name: "Storage Basket", category: "home", price: 650, stock: 15, details: { height: "30 cm" } },
  { slug: "coasters", name: "Coasters, Set of 6", category: "kitchen", price: 320, stock: 40, details: { shape: "round" } },
```

ব্যাগের আছে মাপ, আর কোস্টারের আছে আকৃতি। একটির বিবরণের জন্য অন্যটিতে খালি কলাম রাখতে হয় না।

<!-- mistake -->
### সাধারণ ভুল: নমনীয় মানে পরিকল্পনা লাগে না, এমন ভাবা

MongoDB প্রায় যেকোনো Document গ্রহণ করে। অ্যাপের এক অংশ `price` আর অন্য অংশ `Price` লিখলে দুটিই জমা হবে, আর খোঁজার সময় অর্ধেক পণ্য বাদ পড়ে যাবে। আগে Field-গুলো ঠিক করুন, তারপর Schema দিয়ে তা মানতে বাধ্য করুন।

## BSON বনাম JSON
<!-- id: bson-vs-json; level: beginner -->

আমরা যে Document লিখি তা দেখতে JSON-এর মতো, কিন্তু MongoDB তা জমা রাখে **BSON** আকারে। এটি একটি Binary বিন্যাস, যাতে তথ্যের ধরন আরও বেশি।

| তথ্য | JSON | BSON |
|---|---|---|
| তারিখ | শুধু লেখা হিসেবে | `Date` |
| অনন্য পরিচয় | শুধু লেখা হিসেবে | `ObjectId` |
| নির্ভুল দশমিক | নেই | `Decimal128` |
| পূর্ণসংখ্যা | কেবল "সংখ্যা" | `Int32`, `Long` |

প্রতিটি Document-এ একটি `_id` থাকে। আপনি না দিলে নিজে থেকেই একটি `ObjectId` তৈরি হয়।

<!-- example -->
### বাস্তব উদাহরণ: এক জায়গায় তারিখ টিকে থাকে, আরেক জায়গায় থাকে না

```js src/bson-demo.js
// BSON is what MongoDB stores. The types survive the trip.
const fromBson = BSON.deserialize(BSON.serialize(order));
console.log("BSON:", fromBson.placedAt instanceof Date, fromBson._id instanceof BSON.ObjectId);

// JSON has no dates, so the date comes back as text.
const fromJson = JSON.parse(JSON.stringify(order));
console.log("JSON:", fromJson.placedAt instanceof Date, typeof fromJson.placedAt);
```

`npm run bson` দিয়ে চালিয়ে দেখুন। প্রথম লাইনে `true true` এবং দ্বিতীয় লাইনে `false string` দেখা যাবে।

<!-- mistake -->
### সাধারণ ভুল: তারিখকে লেখা হিসেবে রাখা

`"22/12/2026"`-এর মতো লেখা সাজালে সময় নয়, প্রথম অঙ্কগুলো ধরে সাজানো হয়। তাই সত্যিকারের `Date` জমা রাখুন এবং শুধু দেখানোর সময় তা লেখায় বদলান।

## Collection ও CRUD
<!-- id: collections-crud; level: beginner -->

একই ধরনের Document যেখানে থাকে, তাকে বলে **Collection**, যেমন `products`। আর **CRUD** বলতে বোঝায় চারটি মূল কাজ: তৈরি করা, পড়া, বদলানো ও মুছে ফেলা।

| কাজ | Mongoose |
|---|---|
| তৈরি | `Product.create({…})` |
| পড়া | `Product.find({…})`, `Product.findOne({…})` |
| বদলানো | `Product.updateOne(filter, change)` |
| মুছে ফেলা | `Product.deleteOne(filter)` |

Filter বলে দেয় কোন Document-এর কথা হচ্ছে। আর পরিবর্তন বোঝাতে Operator লাগে: `$set` নতুন মান বসায়, `$inc` সংখ্যার সঙ্গে যোগ করে।

<!-- example -->
### বাস্তব উদাহরণ: পণ্যের দাম বদলানো

```js src/services/products.js
  const product = await Product.findOneAndUpdate(
    { slug: String(slug) },
    { $set: { price } },
    { returnDocument: "after", runValidators: true },
  ).lean();
```

`returnDocument: "after"` থাকায় বদলে যাওয়া পণ্যটি ফেরত আসে। এটি না দিলে আগের তথ্য পাওয়া যায়। `lean()` একটি সাধারণ Object ফেরত দেয়, যা শুধু পড়ার কাজে দ্রুততর।

<!-- mistake -->
### সাধারণ ভুল: সংখ্যা পড়ে, বদলে, আবার জমা দেওয়া

দুজন ক্রেতার ক্ষেত্রে একই সময়ে এটি ঘটলে একজনের পরিবর্তন অন্যজনেরটি মুছে দেয়। হিসাবটি ডেটাবেসকেই করতে দিন। `$inc: { stock: -1 }` লিখলে পুরো কাজটি এক ধাপে হয়।

## Connection সামলানো
<!-- id: connection-handling; level: beginner -->

নতুন Connection খুলতে সময় লাগে, তাই অ্যাপ চালু হওয়ার সময় একবারই সংযোগ করা হয়। এরপর Mongoose কয়েকটি খোলা Connection জমা রাখে, যাকে বলে **Pool**, এবং প্রয়োজনমতো Query-গুলোকে ব্যবহার করতে দেয়।

ডেটাবেসের ঠিকানায় পাসওয়ার্ড থাকতে পারে। তাই এটি `.env` ফাইলে রাখুন, কখনো কোডে নয়।

<!-- example -->
### বাস্তব উদাহরণ: একবার সংযোগ, আর সমস্যা হলে দ্রুত জানা

```js src/connection.js
  await mongoose.connect(uri, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
  });

  // Wait until the indexes exist, so that unique slugs are enforced from the start.
  await Promise.all([Product.init(), Order.init()]);
```

ডেটাবেসে পৌঁছানো না গেলে স্বাভাবিক ত্রিশ সেকেন্ডের বদলে পাঁচ সেকেন্ডেই ত্রুটির বার্তা পাওয়া যায়।

<!-- mistake -->
### সাধারণ ভুল: প্রতিটি অনুরোধে নতুন করে সংযোগ করা

এতে প্রতিটি অনুরোধ ধীর হয়ে যায় এবং সার্ভারের অনুমোদিত সব Connection ফুরিয়ে যেতে পারে। শুরুতে একবার সংযোগ করুন, আর অ্যাপ বন্ধ হওয়ার সময়ই কেবল তা বিচ্ছিন্ন করুন।

## Pagination ও Filtering
<!-- id: pagination-filtering; level: beginner -->

দোকানে ৫,০০০ পণ্য থাকলে সব একসঙ্গে পাঠানো ঠিক নয়। **Filter** শুধু মিলে যাওয়া পণ্যগুলো বেছে নেয়, আর **Pagination** সেগুলো এক পাতা এক পাতা করে পাঠায়।

- `$lte` (সর্বোচ্চ এত) ও `$gt` (এর চেয়ে বেশি)-এর মতো Operator দিয়ে মান তুলনা করা হয়।
- `sort` ক্রম ঠিক করে, `skip` আগের পাতাগুলো বাদ দেয়, আর `limit` ঠিক করে এক পাতায় কয়টি থাকবে।
- তালিকা খুব লম্বা হলে `skip` ধীর হয়ে যায়। তখন বরং "সবশেষে যেটি দেখেছি, তার পরেরগুলো দাও" এভাবে চাইতে হয়।

<!-- example -->
### বাস্তব উদাহরণ: এক পাতা পণ্য

```js src/services/products.js
    Product.find(filter)
      .sort({ price: 1, _id: 1 })
      .skip((current - 1) * size)
      .limit(size)
      .select("slug name category price stock")
      .lean(),
    Product.countDocuments(filter),
```

দুটি পণ্যের দাম সমান হতে পারে, তখন ক্রম ঠিক করে `_id`। এটি না দিলে একই পণ্য দুই পাতায় আসতে পারে, আবার কোনো পণ্য একেবারেই বাদ পড়তে পারে।

<!-- mistake -->
### সাধারণ ভুল: ব্যবহারকারীর দেওয়া তথ্য সরাসরি Filter-এ বসানো

কেউ বিভাগের নামের বদলে `{"$ne": null}` পাঠালে Filter-টি সব পণ্যের সঙ্গেই মিলে যায়। তাই আগে তথ্যটিকে প্রত্যাশিত ধরনে বদলে নিন, যেমন `String(category)` লিখে।

## Embedding বনাম Referencing
<!-- id: embedding-vs-referencing; level: intermediate -->

তথ্যের মধ্যে সম্পর্ক তৈরির দুটি উপায় আছে। **Embedding** মানে একটি Document-এর ভেতরেই আরেকটি রেখে দেওয়া। আর **Referencing** মানে অন্য জায়গায় থাকা Document-এর শুধু `_id`-টি লিখে রাখা।

| ভেতরে রাখুন, যদি | শুধু `_id` রাখুন, যদি |
|---|---|
| দুটি সব সময় একসঙ্গে পড়া হয় | একটি ছাড়া অন্যটি প্রায়ই লাগে |
| তালিকাটি ছোটই থাকে | তালিকাটি বাড়তেই থাকবে |
| তথ্যটি শুধু একজনেরই | একই তথ্য অনেকে ব্যবহার করে |

একটি Document ১৬ MB-র বেশি বড় হতে পারে না। তাই যে তালিকার শেষ নেই, তা ভেতরে না রাখাই ভালো।

<!-- example -->
### বাস্তব উদাহরণ: অর্ডারের একটি লাইনে দুটিরই ব্যবহার

```js src/models/order.js
    // Reference: the product has its own document and keeps changing.
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    // Copies: the order must keep the name and price from the day it was placed.
    name: { type: String, required: true },
    price: { type: Number, required: true, min: 1 },
```

`populate("items.product")` লিখলে `_id` ধরে আজকের পণ্যটি খুঁজে এনে বসিয়ে দেয়। তবে দোকান দাম বাড়ালেও অর্ডারে লেখা দামটি বদলায় না।

<!-- mistake -->
### সাধারণ ভুল: অর্ডারে শুধু পণ্যের `_id` রাখা

তাহলে পণ্যের দাম বদলালেই মনে হবে পুরোনো অর্ডারের মোট দামও বদলে গেছে। যে তথ্য আগের মতোই থাকা দরকার, তার একটি অনুলিপি অর্ডারেই রেখে দিন।

## Schema Validation
<!-- id: schema-validation; level: intermediate -->

**Schema**-তে লেখা থাকে একটি Document-এ কোন কোন Field থাকবে, তাদের ধরন কী এবং কী কী নিয়ম মানতে হবে। কোনো কিছু জমা দেওয়ার আগে Mongoose আপনার অ্যাপের ভেতরেই নিয়মগুলো যাচাই করে।

- `required`, `min`, `max`, `enum` ও `match` দিয়েই বেশির ভাগ কাজ চলে যায়।
- `validate`-এ নিজের Function দেওয়া যায়।
- Collection-এ `$jsonSchema` নিয়ম বসালে MongoDB নিজেও যাচাই করতে পারে। একই ডেটাবেসে একাধিক প্রোগ্রাম তথ্য লিখলে এটি কাজে লাগে।

<!-- example -->
### বাস্তব উদাহরণ: পণ্যের নিয়মকানুন

```js src/models/product.js
    name: { type: String, required: true, trim: true, maxlength: 100 },
    category: { type: String, required: true, enum: CATEGORIES },
    price: { type: Number, required: true, min: 1, validate: wholeNumber },
    stock: { type: Number, default: 0, min: 0, validate: wholeNumber },
```

দাম `-5` কিংবা বিভাগ "toys" দিলে `ValidationError` দেখিয়ে তা ফিরিয়ে দেওয়া হয়।

<!-- mistake -->
### সাধারণ ভুল: তথ্য বদলানোর সময়ও যাচাই হবে ধরে নেওয়া

`create` ও `save` নিয়মগুলো যাচাই করে, কিন্তু `runValidators: true` না দিলে `updateOne` ও `findOneAndUpdate` তা করে না। দিলেও শুধু নতুন বসানো মানগুলোই যাচাই হয়, `$inc`-এর ফল নয়।

## Indexing ও Query-র গতি
<!-- id: indexing-performance; level: intermediate -->

কোনো সাহায্য না থাকলে একটি Query-র উত্তর দিতে MongoDB-কে প্রতিটি Document পড়তে হয়। **Index** হলো মানগুলোর একটি সাজানো তালিকা, যা বলে দেয় কোন Document কোথায় আছে। বইয়ের শেষে থাকা নির্ঘণ্ট যেমন কাজ করে, এটিও তেমন।

- `unique: true` এমন Index তৈরি করে, যা একই মান দুবার রাখতে দেয় না।
- একাধিক Field নিয়ে তৈরি Index-কে বলে **Compound Index**। `{ category: 1, price: 1 }` শুধু বিভাগ দিয়ে কিংবা বিভাগ ও দাম দিয়ে খোঁজার সময় কাজে লাগে, কিন্তু শুধু দাম দিয়ে খুঁজলে লাগে না।
- `explain()` দেখায় ভেতরে কী ঘটেছে। `IXSCAN` মানে Index ব্যবহার হয়েছে, আর `COLLSCAN` মানে সবকিছু পড়তে হয়েছে।

প্রতিটি Index জায়গা নেয় এবং তথ্য লেখার গতি একটু কমায়। তাই সত্যিই যেসব খোঁজ করা হয়, শুধু সেগুলোর জন্যই Index বানান।

<!-- example -->
### বাস্তব উদাহরণ: খোঁজার সময় Index ব্যবহার হচ্ছে কি না দেখা

```js src/services/products.js
  const plan = await Product.find(filter).explain("executionStats");
  const text = JSON.stringify(plan.queryPlanner.winningPlan);
  return {
    usesIndex: text.includes("IXSCAN"),
    documentsRead: plan.executionStats.totalDocsExamined,
    documentsFound: plan.executionStats.nReturned,
  };
```

বিভাগ দিয়ে খুঁজলে একটি Document পড়েই একটি পাওয়া যায়। নাম দিয়ে খুঁজলে ছয়টিই পড়তে হয়, কারণ নামের জন্য কোনো Index নেই।

<!-- mistake -->
### সাধারণ ভুল: `unique`-কে যাচাইয়ের নিয়ম ভাবা

`unique` একটি Index তৈরি করে, তাই যাচাইয়ের কাজটি করে ডেটাবেস, Mongoose নয়। এর ত্রুটির কোড `11000`, এটি `ValidationError` নয়। ত্রুটিটি আলাদাভাবে সামলান এবং তথ্য জমা দেওয়ার আগেই Index তৈরি করে নিন।

## Aggregation Pipeline
<!-- id: aggregation-pipeline; level: intermediate -->

**Aggregation** অনেকগুলো Document থেকে একটি উত্তর বের করে, যেমন "কোন পণ্য সবচেয়ে বেশি বিক্রি হয়?"। এটি পরপর কয়েকটি ধাপের তালিকা, আর প্রতিটি ধাপ তার ফল পরের ধাপকে দেয়।

| ধাপ | যা করে |
|---|---|
| `$match` | শুধু কিছু Document রাখে |
| `$unwind` | তালিকার প্রতিটি জিনিসের জন্য আলাদা Document বানায় |
| `$group` | Document-গুলো একত্র করে মান যোগ করে |
| `$sort`, `$limit` | ফলাফল সাজায় ও প্রথম কয়েকটি রাখে |
| `$project` | কোন Field দেখানো হবে তা ঠিক করে |

`$match` সবার আগে রাখুন। এতে পরের ধাপগুলোর কাজ কমে, আর `$match` নিজেও Index ব্যবহার করতে পারে।

<!-- example -->
### বাস্তব উদাহরণ: সবচেয়ে বেশি বিক্রি হওয়া পণ্য

```js src/services/reports.js
    { $match: { status: { $ne: "cancelled" } } },
    { $unwind: "$items" },
    {
      $group: {
        _id: "$items.product",
        name: { $last: "$items.name" },
        sold: { $sum: "$items.quantity" },
        revenue: { $sum: { $multiply: ["$items.price", "$items.quantity"] } },
      },
    },
    { $sort: { revenue: -1, _id: 1 } },
```

`"$items.price"`-এর শুরুতে ডলার চিহ্ন থাকার অর্থ "এই Field-এর মান"।

<!-- mistake -->
### সাধারণ ভুল: `$match`-এ `_id`-কে লেখার সঙ্গে তুলনা করা

`find`-এ লেখা হিসেবে `_id` দিলেও Mongoose সেটিকে `ObjectId` বানিয়ে নেয়। `aggregate`-এ তা করে না, তাই কিছুই খুঁজে পাওয়া যায় না, আবার কোনো ত্রুটিও দেখায় না। সেখানে নিজেই `new mongoose.Types.ObjectId(id)` লিখুন।

## Transaction
<!-- id: transactions; level: intermediate -->

একটি Document-এর পরিবর্তন হয় পুরোটাই ঘটে, নয়তো একেবারেই ঘটে না। কিন্তু একটি অর্ডারে কয়েকটি জিনিস বদলায়: প্রতিটি পণ্যের মজুত কমে এবং নতুন অর্ডার যোগ হয়। **Transaction** নিশ্চিত করে যে এর সবগুলোই একসঙ্গে সফল হবে, না হলে সবগুলোই বাতিল হবে।

Transaction-এর জন্য **Replica Set** লাগে, অর্থাৎ একই তথ্য রাখা একদল সার্ভার। MongoDB Atlas সব সময়ই এমন। একটিমাত্র সার্ভারকেও এভাবে চালানো যায়, আর `npm run db` ঠিক সেটিই করে।

<!-- example -->
### বাস্তব উদাহরণ: অর্ডার নেওয়া

```js src/services/orders.js
  return mongoose.connection.transaction(async (session) => {
    const lines = [];
    // One at a time: a transaction can't run queries in parallel.
    for (const item of items) {
      lines.push(await takeStock(item, session));
    }
    const total = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
    const [order] = await Order.create([{ customer, items: lines, total }], { session });
    return order.toObject();
  });
```

দ্বিতীয় পণ্যটি শেষ হয়ে গিয়ে থাকলে প্রথমটির মজুতও আগের অবস্থায় ফিরে যায়। দুটি অর্ডারে সংঘাত হলে MongoDB এই Function আবার চালাতে পারে, তাই এর ভেতর থেকে ইমেইল পাঠাবেন না।

<!-- mistake -->
### সাধারণ ভুল: কোনো একটি Query-তে `session` দিতে ভুলে যাওয়া

`{ session }` ছাড়া চালানো Query Transaction-এর বাইরে থেকে যায়। ফলে বাকি সব বাতিল হলেও সেটির পরিবর্তন থেকেই যায়। ভেতরের প্রতিটি Query-তে `session` দিন।

## Compound Index ও ESR নিয়ম
<!-- id: compound-indexes; level: advanced -->

একাধিক Field-এর Index কতটা কাজে লাগবে, তা নির্ভর করে Field-গুলোর ক্রমের ওপর। ভালো একটি ক্রম দেয় **ESR নিয়ম**:

1. **Equality**: যে Field-এর মান হুবহু মিলতে হবে, যেমন `status`
2. **Sort**: যে Field ধরে সাজানো হবে
3. **Range**: যে Field-এ `$gte` বা `$lt`-এর মতো শর্ত আছে

তাহলে MongoDB তথ্যগুলো আগে থেকেই সাজানো অবস্থায় পায়। সাজানোর Field-এর আগে Range রাখলে মিলে যাওয়া সবকিছু জড়ো করে মেমোরিতে সাজাতে হয়।

Query-র দরকারি সব Field যদি Index-এই থাকে, তাহলে MongoDB কোনো Document খোলেই না। একে বলে **Covered Query**। ফলাফল থেকে `_id` বাদ দিন, কারণ সেটি সাধারণত Index-এ থাকে না।

`explain()` দুটিই দেখায়: `SORT` ধাপ থাকলে সাজানো হয়েছে মেমোরিতে, আর `totalDocsExamined: 0` মানে Covered Query।

<!-- example -->
### বাস্তব উদাহরণ: বড় অর্ডারগুলো, নতুনটি আগে

```js advanced/compound-indexes.js
// Equality (status), then sort (createdAt), then range (total).
export const LARGE_ORDERS_INDEX = { status: 1, createdAt: -1, total: 1 };

export function largeOrders(status, minimum) {
  return Order.find({ status, total: { $gte: minimum } })
    .sort({ createdAt: -1 })
    .select({ _id: 0, createdAt: 1, total: 1 })
    .lean();
}
```

১,০০০ অর্ডারের একটি পরীক্ষায় ৪২টি শর্তের সঙ্গে মেলে। `{ status: 1, createdAt: -1 }` Index দিয়ে সেগুলো খুঁজতে MongoDB-কে ২০০টি Document পড়তে হয়, কারণ এই Index-এ মোট দাম নেই। নতুন Index থাকলে একটিও পড়তে হয় না।

<!-- mistake -->
### সাধারণ ভুল: প্রতিটি Field-এর জন্য আলাদা Index বানানো

একটি Query-তে MongoDB সাধারণত একটিই Index ব্যবহার করে। `status`, `createdAt` ও `total`-এর তিনটি আলাদা Index কখনো একটি Compound Index-এর মতো কাজ করে না, উল্টো প্রতিটিই তথ্য লেখার গতি কমায়। পুরো Query-র সঙ্গে মানানসই একটি Index বানান।

## আরও শক্তিশালী Aggregation
<!-- id: advanced-aggregation; level: advanced -->

বড় প্রশ্নের উত্তর দিতে আরও তিনটি ধাপ কাজে লাগে:

| ধাপ | যা করে |
|---|---|
| `$lookup` | অন্য Collection থেকে মিলে যাওয়া Document যোগ করে, অনেকটা `JOIN`-এর মতো |
| `$facet` | একই Document-গুলো কয়েকটি Pipeline-এ পাঠায়, প্রতিটি থেকে আসে আলাদা উত্তর |
| `$setWindowFields` | একটি Document ও তার আশপাশের Document থেকে মান হিসাব করে, যেমন এ পর্যন্ত মোট বিক্রি |

`$group` অনেক Document থেকে একটি বানায়। `$setWindowFields` সব Document রেখে দেয় এবং প্রতিটিতে নতুন একটি Field যোগ করে। কোন কোন Document ধরা হবে, তা বলে `window`: `["unbounded", "current"]` মানে প্রথমটি থেকে এইটি পর্যন্ত।

`$lookup` সব সময় একটি তালিকা দেয়, মিল একটি হলেও।

<!-- example -->
### বাস্তব উদাহরণ: এক প্রতিবেদনে দুটি উত্তর

```js advanced/sales-report.js
const byDay = [
  { $group: { _id: day, revenue: { $sum: "$total" } } },
  {
    $setWindowFields: {
      sortBy: { _id: 1 },
      output: { soFar: { $sum: "$revenue", window: { documents: ["unbounded", "current"] } } },
    },
  },
];

const byProduct = [
  { $unwind: "$items" },
  { $group: { _id: "$items.product", sold: { $sum: "$items.quantity" } } },
  { $lookup: { from: "products", localField: "_id", foreignField: "_id", as: "product" } },
  { $project: { sold: 1, left: { $first: "$product.stock" } } },
  { $sort: { sold: -1, _id: 1 } },
];
```

দোকানে প্রথম দিন ৳৯৬০ ও পরদিন ৳২,০২০ বিক্রি হলে `soFar` হবে প্রথমে ৯৬০, তারপর ২,৯৮০। `byProduct` দেখায় কোন পণ্য কয়টি বিক্রি হয়েছে, আর পাশে থাকে এখনকার মজুত। `{ $facet: { byDay, byProduct } }` ধাপটি একই অর্ডারের ওপর দুটিই চালায় এবং একটি Document-এ দুটি তালিকা ফেরত দেয়।

<!-- mistake -->
### সাধারণ ভুল: Index ছাড়া `$lookup` চালানো

প্রতিটি Document-এর জন্য MongoDB অন্য Collection-এ `foreignField` ধরে খোঁজে। সেই Field-এ Index না থাকলে প্রতিবারই পুরো Collection পড়তে হতে পারে। তাই `_id` বা Index আছে এমন Field ব্যবহার করুন, আর `$lookup` রাখুন `$group` বা `$limit`-এর পরে, যাতে কম খুঁজতে হয়।

## Change Stream
<!-- id: change-streams; level: advanced -->

ডেটাবেসে কিছু বদলালে **Change Stream** সঙ্গে সঙ্গে আপনার প্রোগ্রামকে জানিয়ে দেয়। কয়েক সেকেন্ড পরপর ডেটাবেসকে আর জিজ্ঞেস করতে হয় না। `Product.watch()` দিয়ে এটি খোলা হয়, আর একটি Pipeline ঠিক করে দেয় কোন পরিবর্তনগুলো আপনি জানতে চান।

- এর জন্য Replica Set লাগে, কারণ এটি **Oplog** পড়ে। এটি পরিবর্তনের একটি তালিকা, যা Replica Set-এর সার্ভারগুলো একে অপরের কাছ থেকে কপি করে নেয়।
- বেশির ভাগ সার্ভারে পৌঁছানোর পরই কেবল পরিবর্তনটি জানানো হয়।
- প্রতিটি খবরে একটি `_id` থাকে, যার নাম **Resume Token**। এটি জমা রাখুন। প্রোগ্রাম আবার চালু হলে `resumeAfter` ঠিক তার পর থেকে শুরু করে। তাই মাঝখানে যা ঘটেছে তা-ও পাওয়া যায়, যতক্ষণ Oplog-এ তা আছে।

<!-- example -->
### বাস্তব উদাহরণ: পণ্য শেষ হলেই খবর পাওয়া

```js advanced/change-streams.js
const soldOut = [{ $match: { operationType: "update", "updateDescription.updatedFields.stock": 0 } }];

// Pass the last saved token to continue where the program stopped.
export function watchSoldOut(notify, token) {
  const stream = Product.watch(soldOut, {
    fullDocument: "updateLookup",
    ...(token && { resumeAfter: token }),
  });
  stream.on("change", (change) => notify(change.fullDocument, change._id));
  return stream;
}
```

মজুত শূন্য হয়েছে, শুধু এমন পরিবর্তনই এখানে আসে। খবরে সাধারণত কেবল বদলে যাওয়া Field-গুলো থাকে। `updateLookup` দিলে সেই মুহূর্তের পুরো পণ্যটিও পাওয়া যায়। `notify` আগে বার্তাটি পাঠায়, তারপর Token জমা রাখে।

<!-- mistake -->
### সাধারণ ভুল: একই খবরে কয়েকটি সার্ভারের সাড়া দেওয়া

খোলা প্রতিটি Change Stream সব খবরই পায়। অ্যাপটি তিনটি সার্ভারে চললে একটি পণ্যের জন্য দোকানমালিক তিনটি বার্তা পাবেন। শোনার কাজটি আলাদা একটি প্রোগ্রামকে দিন, অথবা কোন খবরের কাজ শেষ হয়েছে তা ডেটাবেসে লিখে রাখুন।

## Replication, Write Concern ও Read Concern
<!-- id: replication-and-concerns; level: advanced -->

**Replica Set**-এ একটি সার্ভার সব লেখার কাজ নেয়, তার নাম **Primary**। বাকিগুলো হলো **Secondary**, এরা একটু পরেই পরিবর্তনগুলো কপি করে নেয়। Primary নষ্ট হলে বাকিরা মিলে নতুন একটি বেছে নেয়, সাধারণত কয়েক সেকেন্ডের মধ্যেই।

তথ্য কতটা নিরাপদ ও কতটা তাজা হবে, তা ঠিক করে তিনটি সেটিং:

| সেটিং | প্রশ্ন | না বললে যা হয় |
|---|---|---|
| **Write Concern** | কয়টি সার্ভারে পৌঁছালে পরিবর্তনটি জমা হয়েছে ধরা হবে? | `majority`, অর্থাৎ অর্ধেকের বেশি |
| **Read Concern** | হারিয়ে যেতে পারে এমন পরিবর্তনও কি দেখা যাবে? | `local`, অর্থাৎ হ্যাঁ |
| **Read Preference** | কোন সার্ভার উত্তর দেবে? | `primary` |

যে পরিবর্তন শুধু Primary-তে আছে, Primary নষ্ট হলে তা হারিয়ে যেতে পারে। বেশির ভাগ সার্ভারে পৌঁছে গেলে তা থেকে যায়।

<!-- example -->
### বাস্তব উদাহরণ: নিরাপদ অর্ডার ও হালকা প্রতিবেদন

```js advanced/concerns.js
// Waits until enough servers have the change. "majority" survives the loss of the primary.
export async function shipOrder(id, servers = "majority") {
  const { modifiedCount } = await Order.updateOne(
    { _id: id, status: "packed" },
    { $set: { status: "shipped" } },
    { writeConcern: { w: servers, wtimeoutMS: 2000 } },
  );
  return modifiedCount === 1;
}

// A report may be a moment behind, so a secondary can do the work.
export function shippedOrders() {
  return Order.find({ status: "shipped" })
    .read("secondaryPreferred")
    .readConcern("majority")
    .lean();
}
```

পরীক্ষায় `shipOrder`-এর পর Primary বন্ধ করে দেওয়া হয়। নতুন Primary-তেও অর্ডারটি `shipped` অবস্থায় থাকে। প্রতিবেদনটি পড়া হয় একটি Secondary থেকে, তাই Primary-র কাজ কমে।

<!-- mistake -->
### সাধারণ ভুল: সময় শেষ হওয়াকে "জমা হয়নি" ভাবা

`wtimeoutMS` শুধু অপেক্ষার সময়টুকু সীমিত করে। সময় শেষ হলে `MongoWriteConcernError` আসে, কিন্তু পরিবর্তনটি Primary-তে থেকেই যায়, আর বাকি সার্ভারেও সাধারণত পরে পৌঁছে যায়। তাই কিছু আবার করার আগে অর্ডারটি নতুন করে পড়ে দেখুন।

## Sharding ও Shard Key
<!-- id: sharding; level: advanced -->

**Sharding** মানে একটি Collection-কে কয়েকটি Replica Set-এ ভাগ করে রাখা। প্রতিটি ভাগকে বলে **Shard**। একটি সার্ভারে যখন আর তথ্য আঁটে না বা কাজ কুলায় না, শুধু তখনই এটি লাগে। অ্যাপ কথা বলে `mongos` নামের একটি প্রোগ্রামের সঙ্গে, আর সে প্রতিটি Query ঠিক জায়গায় পাঠিয়ে দেয়।

কোন Document কোথায় যাবে, তা ঠিক করে **Shard Key**, অর্থাৎ এক বা একাধিক নির্দিষ্ট Field। ভালো Shard Key:

- অনেক রকম মান নিতে পারে
- এমন কোনো মান রাখে না, যা Document-গুলোর বড় একটি অংশে একই
- সময়ের সঙ্গে শুধু বাড়তেই থাকে না
- সবচেয়ে বেশি চলা Query-গুলোতে থাকে, যাতে `mongos` একটি Shard-কে জিজ্ঞেস করলেই চলে

<!-- example -->
### বাস্তব উদাহরণ: দরকার হওয়ার আগেই Shard Key যাচাই করা

```js advanced/shard-key.js
export async function judgeShardKey(key) {
  const { db } = mongoose.connection;
  const { keyCharacteristics: found } = await db.admin().command({
    analyzeShardKey: `${db.databaseName}.${Order.collection.name}`,
    key,
    keyCharacteristics: true,
    readWriteDistribution: false,
  });
  return {
    values: found.numDistinctValues,
    largestGroup: found.mostCommonValues[0].frequency,
    growth: found.monotonicity.type,
  };
}
```

কমান্ডটি আছে MongoDB ৭.০ থেকে, আর এর জন্য এমন একটি Index লাগে, যা ওই Field দিয়ে শুরু। পরীক্ষার ১,০০০ অর্ডারে `status`-এর মান মাত্র ৫ রকম, আর প্রতিটি মান আছে ২০০টি অর্ডারে। `{ "customer.phone": 1, _id: 1 }`-এর মান ১,০০০ রকম, আর তা সময়ের সঙ্গে বাড়ে না। একই ক্রেতার অর্ডারগুলোও এতে একসঙ্গে থাকে। Shard করা সার্ভারে এরপর লিখতে হয় `sh.shardCollection("shop.orders", { "customer.phone": 1, _id: 1 })`।

<!-- mistake -->
### সাধারণ ভুল: তারিখকে Shard Key বানানো

`createdAt`-এর মান অনেক রকম, তাই এটিকে ভালোই মনে হয়। কিন্তু প্রতিটি নতুন অর্ডারের তারিখই সবচেয়ে নতুন, তাই সবগুলো একই Shard-এ যায়, আর বাকিগুলো বসে থাকে। `ObjectId`-ও এভাবেই বাড়ে। MongoDB ৫.০ থেকে `reshardCollection` দিয়ে Shard Key বদলানো যায়, তবে তাতে পুরো Collection কপি করতে হয়।
