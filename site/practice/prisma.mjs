export default {
  "what-is-an-orm": {
    q: ["What does an ORM do?", "ORM কী করে?"],
    a: [["Translates between tables and objects", "টেবিল ও Object-এর মধ্যে অনুবাদ করে"], ["Replaces the database", "ডেটাবেসের জায়গা নেয়"], ["Makes slow queries fast", "ধীর Query দ্রুত করে"]],
    why: ["It writes the SQL for you, but you still need to understand it.", "এটি আপনার হয়ে SQL লেখে, তবে SQL বোঝা তবু দরকার।"],
  },
  "schema-and-datasource": {
    q: ["You changed `schema.prisma`, but TypeScript knows only the old fields. What is missing?", "`schema.prisma` বদলেছেন, কিন্তু TypeScript শুধু পুরোনো ঘরগুলো চেনে। কী বাকি?"],
    a: ["`prisma generate`", "`npm install`", ["A new database", "নতুন একটি ডেটাবেস"]],
    why: ["The client is created from the schema, so create it again after each change.", "Client তৈরি হয় Schema থেকে। তাই প্রতিবার বদলের পর আবার তৈরি করতে হয়।"],
  },
  models: {
    q: ["Which type fits money?", "টাকার জন্য কোন Type মানায়?"],
    a: ["`Decimal`", "`Float`", "`String`"],
    why: ["A `Float` can't hold values such as 0.1 exactly. `Int` works too, if you count the smallest unit.", "`Float` 0.1-এর মতো মান নির্ভুল রাখতে পারে না। সবচেয়ে ছোট এককে গুনলে `Int`-ও চলে।"],
  },
  migrations: {
    q: ["Which command belongs on the real server?", "আসল সার্ভারে কোন কমান্ড চালাবেন?"],
    a: ["`prisma migrate deploy`", "`prisma migrate dev`", "`prisma migrate reset`"],
    why: ["`deploy` only applies waiting migrations. The other two can delete all data.", "`deploy` শুধু বাকি থাকা Migration চালায়। অন্য দুটিতে সব তথ্য মুছে যেতে পারে।"],
  },
  "client-crud": {
    q: ["What does `upsert` do?", "`upsert` কী করে?"],
    a: [["Updates the row, or creates it if it doesn't exist", "সারি থাকলে বদলায়, না থাকলে তৈরি করে"], ["Updates several rows", "অনেক সারি বদলায়"], ["Deletes a row and creates it again", "সারি মুছে আবার তৈরি করে"]],
    why: ["The name joins “update” and “insert”.", "“update” ও “insert” মিলে নামটি হয়েছে।"],
  },
  seeding: {
    q: ["What makes a good seed?", "ভালো Seed কেমন হয়?"],
    a: [["You can run it many times without duplicates", "বারবার চালালেও একই তথ্য দুবার হয় না"], ["It starts with `deleteMany()`", "`deleteMany()` দিয়ে শুরু হয়"], ["It runs with every request", "প্রতিটি অনুরোধে চলে"]],
    why: ["One day someone runs it on the real database. It should only add what is missing.", "একদিন কেউ আসল ডেটাবেসে এটি চালাবেন। যা নেই, শুধু তাই যোগ হওয়া উচিত।"],
  },
  relations: {
    q: ["A user has one profile. What does `userId` in `Profile` need?", "একজন ব্যবহারকারীর একটি Profile। `Profile`-এর `userId`-তে কী লাগবে?"],
    a: ["`@unique`", "`@default(1)`", "`@id @default(autoincrement())`"],
    why: ["Without it, one user could have many profiles.", "এটি না থাকলে একজনের অনেকগুলো Profile হতে পারত।"],
  },
  "filtering-sorting-pagination": {
    q: ["`userId` is `undefined` in `deleteMany({ where: { userId } })`. What is deleted?", "`deleteMany({ where: { userId } })`-এ `userId` হলো `undefined`। কী মুছবে?"],
    a: [["Every row", "সব সারি"], ["Nothing", "কিছুই না"], ["Rows without a user", "ব্যবহারকারী ছাড়া সারিগুলো"]],
    why: ["Prisma ignores a condition that is `undefined`. Check important values first.", "`undefined` শর্ত Prisma এড়িয়ে যায়। জরুরি মান আগে যাচাই করুন।"],
  },
  "nested-writes": {
    q: ["The category already exists. How do you link a new product to it?", "বিভাগটি আগেই আছে। নতুন পণ্যকে তার সঙ্গে জুড়বেন কীভাবে?"],
    a: ["`connect`", "`create`", "`disconnect`"],
    why: ["`create` would try to make it again and fail, because its slug is unique.", "`create` আবার তৈরি করতে গিয়ে ব্যর্থ হবে, কারণ Slug আলাদা হতে হয়।"],
  },
  "include-and-select": {
    q: ["You need only `name` and `price` for a public page. Which one fits?", "সবার জন্য খোলা পৃষ্ঠায় শুধু `name` ও `price` দরকার। কোনটি মানায়?"],
    a: ["`select`", "`include`", ["Neither", "কোনোটিই না"]],
    why: ["`select` returns only the fields you name. `include` adds related data to all columns.", "`select` শুধু নাম বলা ঘর দেয়। `include` সব কলামের সঙ্গে সম্পর্কিত তথ্য যোগ করে।"],
  },
  transactions: {
    q: ["Two customers want the last bag. Which way is safe?", "দুজন ক্রেতা শেষ ব্যাগটি চান। কোন উপায়টি নিরাপদ?"],
    a: [["Put the stock condition in the update itself", "মজুতের শর্তটি Update-এর ভেতরেই রাখা"], ["Read the stock first, then update", "আগে মজুত পড়া, তারপর বদলানো"], ["Update first, then check", "আগে বদলানো, তারপর যাচাই করা"]],
    why: ["Between reading and changing, another customer can take the bag. The database does it in one step.", "পড়া ও বদলানোর মাঝখানে অন্য কেউ ব্যাগটি নিতে পারেন। ডেটাবেস কাজটি এক ধাপে করে।"],
  },
  "type-safety": {
    q: ['A web form sends a price of `"free"`. Who notices?', 'ওয়েব ফর্ম থেকে দাম এল `"free"`। কে ধরবে?'],
    a: [["Only a check while the program runs", "শুধু প্রোগ্রাম চলার সময়ের যাচাই"], ["The TypeScript types", "TypeScript-এর Type"], ["The editor", "Editor"]],
    why: ["Types are gone when the program runs. Check outside data first, for example with Zod.", "প্রোগ্রাম চলার সময় Type থাকে না। বাইরের তথ্য আগে যাচাই করুন, যেমন Zod দিয়ে।"],
  },
};
