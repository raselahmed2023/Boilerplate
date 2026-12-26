# MongoDB

[English](README.md) | [বাংলা](README.bn.md)

এটি একটি ছোট অনলাইন দোকানের তথ্য সংরক্ষণের অংশ, যেখানে আছে পণ্যের তালিকা, অর্ডার ও বিক্রির প্রতিবেদন। MongoDB-র সঙ্গে Schema ব্যবহারের জন্য এতে [Mongoose](https://mongoosejs.com/) আছে। মজুত কমানো ও অর্ডার জমা করা একই Transaction-এ হয়, তাই দোকানে যা আছে তার চেয়ে বেশি বিক্রি হতে পারে না।

**[শেখার পথের](../LEARNING-PATH.bn.md#ধাপ-৩-ডেটাবেস) তৃতীয় ধাপ।** আগে পড়ুন: [fetch-এর সঙ্গে async/await](../03-javascript/CONCEPTS.bn.md#fetch-এর-সঙ্গে-asyncawait) এবং [try/catch দিয়ে ত্রুটি সামলানো](../03-javascript/CONCEPTS.bn.md#trycatch-দিয়ে-ত্রুটি-সামলানো)।

## যেভাবে চালাবেন

[Node.js](https://nodejs.org/) ২২ বা তার পরের সংস্করণ লাগবে। MongoDB আলাদা করে ইনস্টল করতে হবে না, কারণ `npm run db` নিজেই অনুশীলনের জন্য একটি সার্ভার চালু করে।

```bash
cd 09-mongodb
npm install
cp .env.example .env
npm run db
```

প্রথমবার এটি MongoDB ডাউনলোড করে: Windows-এ প্রায় ৬৩০ MB, আর macOS ও Linux-এ ৭০ থেকে ৯০ MB। `Ready` লেখাটি না আসা পর্যন্ত অপেক্ষা করুন এবং জানালাটি খোলা রাখুন। এরপর আরেকটি জানালায় প্রোগ্রামটি চালান:

```bash
cd 09-mongodb
npm start
```

এটি পণ্যের তালিকা দেখায়, একটি অর্ডার নেয়, মজুতের চেয়ে বড় একটি অর্ডার ফিরিয়ে দেয়, প্রতিবেদন দেখায় এবং শেষে প্রথম অর্ডারটি বাতিল করে। সার্ভার বন্ধ করলে অনুশীলনের সব তথ্য মুছে যায়।

## নিজের ডেটাবেস ব্যবহার করা

`.env` ফাইলে `MONGODB_URI`-এর জায়গায় তার ঠিকানা লিখুন। Transaction-এর জন্য Replica Set লাগে। [MongoDB Atlas](https://www.mongodb.com/atlas)-এ বিনা মূল্যে শুরু করা যায় এবং সেখানে এটি সব সময় চালুই থাকে। নিজের সার্ভারে চালু করতে [MongoDB-র নির্দেশিকা](https://www.mongodb.com/docs/manual/tutorial/convert-standalone-to-replica-set/) দেখুন।

`npm start` চালালে নমুনা পণ্য ও একটি বাতিল করা অর্ডার যোগ হয়। তাই সত্যিকারের দোকানের ডেটাবেসে এটি চালাবেন না।

## কমান্ডের তালিকা

| কমান্ড | যা করে |
|---|---|
| `npm run db` | অনুশীলনের সার্ভার চালু করে |
| `npm start` | উদাহরণটি চালায় |
| `npm run seed` | নমুনা পণ্যের মধ্যে যেগুলো নেই সেগুলো যোগ করে |
| `npm run bson` | BSON ও JSON-এর পার্থক্য দেখায় |
| `npm test` | আলাদা অস্থায়ী সার্ভারে পরীক্ষাগুলো চালায় |

## এই ক্রমে কোড পড়ুন

1. [`src/models/product.js`](src/models/product.js), [`src/models/order.js`](src/models/order.js): একটি পণ্য ও একটি অর্ডারে কী কী থাকে এবং সেগুলোর নিয়ম।
2. [`src/services/products.js`](src/services/products.js): সহজ Query, যা দিয়ে তথ্য খোঁজা, যোগ করা, বদলানো ও মোছা যায়।
3. [`src/services/orders.js`](src/services/orders.js): এক Transaction-এ মজুত কমায় ও অর্ডার জমা রাখে।
4. [`src/services/reports.js`](src/services/reports.js): সবচেয়ে বেশি বিক্রি হওয়া পণ্য ও প্রতিদিনের বিক্রির হিসাব করে।
5. [`src/main.js`](src/main.js): সবগুলোকে একসঙ্গে কাজে লাগায়। `npm start`-এর ফলাফলের সঙ্গে মিলিয়ে দেখুন।

## ফাইলের তালিকা

| ফাইল | যা আছে |
|---|---|
| `src/models/product.js` | পণ্যের Field, নিয়ম ও Index |
| `src/models/order.js` | অর্ডার, যার ভেতরেই ক্রেতা ও পণ্যের তথ্য থাকে |
| `src/services/products.js` | তৈরি, পড়া, বদলানো, মুছে ফেলা, বাছাই ও পাতা ভাগ করা |
| `src/services/orders.js` | Transaction-এর মাধ্যমে অর্ডার নেওয়া ও বাতিল করা |
| `src/services/reports.js` | সবচেয়ে বেশি বিক্রি হওয়া পণ্য ও দিনভিত্তিক বিক্রি |
| `src/connection.js` | সংযোগ করা ও বিচ্ছিন্ন করা |
| `src/seed.js` | নমুনা পণ্য |
| `src/main.js` | উদাহরণের প্রোগ্রাম |
| `src/practice-db.js` | অনুশীলনের সার্ভার চালু করে |
| `advanced/` | উচ্চতর স্তরের পাঠগুলোর কোড: Compound Index, বিক্রির প্রতিবেদন, Change Stream, Write ও Read Concern, Shard Key |
| `tests/` | ২১টি পরীক্ষা |
| `CONCEPTS.bn.md` | এখানে ব্যবহৃত MongoDB-র প্রতিটি ধারণার ব্যাখ্যা |

## নিজে পরীক্ষা করুন

1. `src/main.js` ফাইলে ৩০টি ব্যাগ অর্ডার করুন। মজুতে আছে মাত্র ২৪টি, তাই অর্ডারটি নেওয়া হবে না।
2. `src/services/orders.js` ফাইলে `takeStock`-এর `findOneAndUpdate` থেকে `session` মুছে `npm test` চালান। একটি পরীক্ষা দেখিয়ে দেবে যে অর্ডার ছাড়াই মজুত কমে গেছে।
3. `src/models/product.js` ফাইলে `productSchema.index({ name: 1 })` যোগ করে আবার `npm start` চালান। এবার নাম দিয়ে খোঁজার সময় Index ব্যবহার হবে।

## নিজের প্রকল্পে ব্যবহার করুন

`src/connection.js`, `src/config.js`, `src/errors.js`, `src/models/` ও `src/services/` কপি করুন। তারপর `models/`-এর Field-গুলো নিজের তথ্য অনুযায়ী বদলে নিন। [Node.js + Express](../06-node-express/README.bn.md)-এর মতো কোনো API থেকে `services/`-এর Function-গুলো ব্যবহার করা যায়।

---

**এরপর পড়ুন:** [লগইনসহ Express API](../15-express-auth-api/README.bn.md), অথবা [শেখার পথ](../LEARNING-PATH.bn.md) পৃষ্ঠায় ফিরে যান।
