# Prisma ORM

[English](README.md) | [বাংলা](README.bn.md)

এটি একটি অনলাইন দোকানের তথ্য সংরক্ষণের অংশ, যা TypeScript ও [Prisma](https://www.prisma.io/) দিয়ে লেখা। ব্যবহারকারী, পণ্য, বিভাগ ও অর্ডার SQLite-এ রাখা হয়, তাই আলাদা কোনো ডেটাবেস সার্ভার ইনস্টল করতে হয় না।

**[শেখার পথের](../LEARNING-PATH.bn.md#ধাপ-৩-ডেটাবেস) তৃতীয় ধাপ।** আগে পড়ুন: [মৌলিক Type](../04-typescript/CONCEPTS.bn.md#মৌলিক-type) এবং [fetch-এর সঙ্গে async/await](../03-javascript/CONCEPTS.bn.md#fetch-এর-সঙ্গে-asyncawait)।

## যেভাবে চালাবেন

[Node.js](https://nodejs.org/) ২২.১৮ বা তার পরের সংস্করণ লাগবে (তবে ২৩ নয়)।

```bash
cd 10-prisma-orm
npm install
cp .env.example .env
npm run migrate
npm run seed
npm start
```

`migrate` ডেটাবেসের ফাইল `shop.db` এবং Type-সহ Client তৈরি করে। এরপর প্রোগ্রামটি উপহারের পণ্যগুলো দেখায়, একটি অর্ডার নেয়, মজুতের চেয়ে বড় একটি অর্ডার ফিরিয়ে দেয় এবং ক্রেতার পাতাটি দেখায়। শেষে অর্ডারটি বাতিল করে দেয়, তাই এটি আবারও চালানো যায়।

## কমান্ডের তালিকা

| কমান্ড | যা করে |
|---|---|
| `npm run migrate` | Migration তৈরি ও প্রয়োগ করে, তারপর Client তৈরি করে |
| `npm run generate` | শুধু Client তৈরি করে |
| `npm run seed` | নমুনা ব্যবহারকারী ও পণ্যের মধ্যে যা নেই তা যোগ করে |
| `npm start` | উদাহরণটি চালায় |
| `npm run studio` | Prisma Studio খোলে, যেখানে ব্রাউজারেই তথ্য দেখা যায় |
| `npm run check` | Type যাচাই করে |
| `npm test` | অস্থায়ী ডেটাবেসে পরীক্ষাগুলো চালায় |

প্রকল্পটি সবে Clone করে শুধু পরীক্ষাগুলো চালাতে চাইলে আগে `npm run generate` চালিয়ে নিন।

## এই ক্রমে কোড পড়ুন

1. [`prisma/schema.prisma`](prisma/schema.prisma): টেবিলগুলো ও তাদের সম্পর্ক। এখান থেকেই শুরু করুন, কারণ বাকি সবকিছু এগুলো ব্যবহার করে।
2. [`src/database.ts`](src/database.ts): পুরো প্রোগ্রামের জন্য একবারই ডেটাবেসের সংযোগ খোলে।
3. [`src/products.ts`](src/products.ts): সহজ Query, যা দিয়ে তথ্য খোঁজা, যোগ করা, বদলানো ও মোছা যায়।
4. [`src/users.ts`](src/users.ts): সম্পর্কিত তথ্যসহ একজন ব্যবহারকারীকে জমা রাখে ও নিয়ে আসে।
5. [`src/orders.ts`](src/orders.ts): এক Transaction-এর ভেতরে কয়েকটি পরিবর্তন।
6. [`src/main.ts`](src/main.ts): সবগুলোকে একসঙ্গে কাজে লাগায়। `npm start`-এর ফলাফলের সঙ্গে মিলিয়ে দেখুন।

## ফাইলের তালিকা

| ফাইল | যা আছে |
|---|---|
| `prisma/schema.prisma` | টেবিল ও তাদের মধ্যকার সম্পর্ক |
| `prisma/migrations/` | টেবিল তৈরির SQL ফাইল |
| `prisma/seed.ts`, `src/seed-data.ts` | নমুনা তথ্য ও তা যোগ করার প্রোগ্রাম |
| `prisma.config.ts` | Prisma-র কমান্ডগুলোর সেটিং |
| `src/database.ts` | Client তৈরি করে |
| `src/users.ts` | প্রোফাইলসহ ব্যবহারকারী ও ক্রেতার পাতা |
| `src/products.ts` | পণ্য খোঁজা, যোগ করা, বদলানো ও মুছে ফেলা |
| `src/orders.ts` | Transaction-এর মাধ্যমে অর্ডার নেওয়া ও বাতিল করা |
| `src/main.ts` | উদাহরণের প্রোগ্রাম |
| `advanced/` | উচ্চতর স্তরের পাঠগুলোর কোড: Extension, নিজে লেখা SQL, N+1 সমস্যা, একই মুহূর্তের বিক্রি, নিরাপদ Migration |
| `tests/` | ১৭টি পরীক্ষা |
| `CONCEPTS.bn.md` | এখানে ব্যবহৃত Prisma-র প্রতিটি ধারণার ব্যাখ্যা |

## নিজে পরীক্ষা করুন

1. `prisma/schema.prisma` ফাইলে `Product`-এর মধ্যে `photo String?` যোগ করুন। `npm run migrate -- --name add-product-photo` চালিয়ে নতুন SQL ফাইলটি পড়ুন।
2. `src/main.ts` ফাইলে `product.name` বদলে `product.price` লিখুন। `npm run check` ভুলটি ধরে ফেলবে, কারণ Query-তে দাম চাওয়াই হয়নি।
3. `src/users.ts` ফাইলে `getUserPage`-এর `address: true`-এর পাশে `phone: true` যোগ করে আবার `npm start` চালান।

## SQLite-এর বদলে PostgreSQL ব্যবহার করা

1. `npm install @prisma/adapter-pg@7.10.1` চালান।
2. `prisma/schema.prisma` ফাইলে `provider = "sqlite"` বদলে `provider = "postgresql"` লিখুন।
3. `src/database.ts` ফাইলে `@prisma/adapter-pg` থেকে `new PrismaPg({ connectionString: url })` ব্যবহার করুন।
4. `.env` ফাইলে সার্ভারের ঠিকানা লিখুন, `prisma/migrations/` মুছে ফেলুন এবং `npm run migrate -- --name init` চালান।
5. `src/products.ts` ফাইলে `{ contains: text }` বদলে `{ contains: text, mode: "insensitive" }` লিখুন। PostgreSQL ইংরেজির বড় ও ছোট হাতের অক্ষরকে আলাদা ধরে, SQLite তা করে না।

পরীক্ষাগুলো একটি SQLite ফাইল তৈরি করে নেয়, তাই এই পরিবর্তনের পর সেগুলোর জন্য আলাদা একটি PostgreSQL ডেটাবেস লাগবে।

## নিজের প্রকল্পে ব্যবহার করুন

`prisma.config.ts`, `src/database.ts` ও `prisma/` ফোল্ডারটি কপি করুন। Model-গুলোর জায়গায় নিজেরগুলো লিখুন এবং নতুন করে প্রথম Migration তৈরি করুন। `package.json`-এ Prisma-র Package-গুলোর সংস্করণ নির্দিষ্ট করে দেওয়া আছে, কারণ সবগুলোর সংস্করণ এক হতে হয়। তাই হালনাগাদ করলে সব একসঙ্গে করুন।

---

**এরপর পড়ুন:** [MongoDB](../09-mongodb/README.bn.md), অথবা [শেখার পথ](../LEARNING-PATH.bn.md) পৃষ্ঠায় ফিরে যান।
