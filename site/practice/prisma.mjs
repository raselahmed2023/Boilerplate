export default {
  "what-is-an-orm": [
    {
      q: ["What does an ORM do?", "ORM কী করে?"],
      a: [["Translates between tables and objects", "টেবিল ও Object-এর মধ্যে অনুবাদ করে"], ["Replaces the database", "ডেটাবেসের জায়গা নেয়"], ["Makes slow queries fast", "ধীর Query দ্রুত করে"]],
      why: ["It writes the SQL for you, but you still need to understand it.", "এটি আপনার হয়ে SQL লেখে, তবে SQL বোঝা তবু দরকার।"],
    },
    {
      q: ["Which SQL does `db.product.update({ where: { slug }, data: { price } })` stand for?", "`db.product.update({ where: { slug }, data: { price } })` কোন SQL-এর সমান?"],
      a: ["`UPDATE Product SET price = ? WHERE slug = ?`", "`SELECT price FROM Product WHERE slug = ?`", "`INSERT INTO Product (slug, price) VALUES (?, ?)`"],
      why: ["`where` finds the row and `data` holds the new values. Prisma writes the SQL from them.", "`where` সারিটি খুঁজে নেয়, আর `data`-তে থাকে নতুন মান। এ থেকেই Prisma SQL লেখে।"],
    },
    {
      q: ["You use an ORM. Why should you still learn about tables, keys and indexes?", "ORM ব্যবহার করলেও টেবিল, Key ও Index সম্পর্কে জানতে হবে কেন?"],
      a: [["An ORM can hide a slow query, but not repair it", "ORM ধীর Query আড়াল করে, ঠিক করতে পারে না"], ["An ORM can read data, but it can't change any", "ORM তথ্য পড়তে পারে, কিন্তু বদলাতে পারে না"], ["An ORM works only with SQL that you wrote yourself", "ORM শুধু আপনার নিজের লেখা SQL দিয়ে চলে"]],
      why: ["The database still does the work. If you know how it searches, you can find out why a page is slow.", "আসল কাজ ডেটাবেসই করে। সেটি কীভাবে খোঁজে তা জানলে কোনো পাতা কেন ধীর, তা বের করা যায়।"],
    },
  ],
  "schema-and-datasource": [
    {
      q: ["You changed `schema.prisma`, but TypeScript knows only the old fields. What is missing?", "`schema.prisma` বদলেছেন, কিন্তু TypeScript শুধু পুরোনো ঘরগুলো চেনে। কী বাকি?"],
      a: ["`prisma generate`", "`npm install`", ["A new database", "নতুন একটি ডেটাবেস"]],
      why: ["The client is created from the schema, so create it again after each change.", "Client তৈরি হয় Schema থেকে। তাই প্রতিবার বদলের পর আবার তৈরি করতে হয়।"],
    },
    {
      q: ["You move the shop from SQLite to PostgreSQL. Which block of `schema.prisma` names the kind of database?", "দোকানটি SQLite থেকে PostgreSQL-এ নিচ্ছেন। `schema.prisma`-র কোন অংশে ডেটাবেসের ধরন লেখা থাকে?"],
      a: ["`datasource`", "`generator`", "`model`"],
      why: ["`datasource` has the provider, such as `sqlite`. `generator` is about the client, and `model` describes a table.", "`datasource`-এ থাকে ডেটাবেসের ধরন, যেমন `sqlite`। `generator` হলো Client-এর জন্য, আর `model` একটি টেবিলের বর্ণনা।"],
    },
    {
      q: ["Why does the address of the database come from `DATABASE_URL` and not from the code?", "ডেটাবেসের ঠিকানা কোডে না লিখে `DATABASE_URL` থেকে নেওয়া হয় কেন?"],
      a: [["The address can contain a password", "ঠিকানায় পাসওয়ার্ড থাকতে পারে"], ["The address is too long for the code", "ঠিকানাটি কোডের জন্য বেশি লম্বা"], ["Prisma can't read text in the code", "কোডের লেখা Prisma পড়তে পারে না"]],
      why: ["Code is shared with others, but a password must stay secret. `prisma.config.ts` reads the address when a command runs.", "কোড অন্যদের সঙ্গে ভাগ করা হয়, কিন্তু পাসওয়ার্ড গোপন রাখতে হয়। কমান্ড চলার সময় `prisma.config.ts` ঠিকানাটি পড়ে নেয়।"],
    },
  ],
  models: [
    {
      q: ["Which type fits money?", "টাকার জন্য কোন Type মানায়?"],
      a: ["`Decimal`", "`Float`", "`String`"],
      why: ["A `Float` can't hold values such as 0.1 exactly. `Int` works too, if you count the smallest unit.", "`Float` 0.1-এর মতো মান নির্ভুল রাখতে পারে না। সবচেয়ে ছোট এককে গুনলে `Int`-ও চলে।"],
    },
    {
      q: ["A model has the line `photo String?`. What does the question mark mean?", "একটি Model-এ লেখা আছে `photo String?`। প্রশ্নচিহ্নটির মানে কী?"],
      a: [["The value can be missing", "মানটি না-ও থাকতে পারে"], ["The value must be unique", "মানটি অনন্য হতে হবে"], ["The type isn't decided yet", "Type এখনো ঠিক হয়নি"]],
      why: ["Without the question mark, every product would need a photo.", "প্রশ্নচিহ্ন না থাকলে প্রতিটি পণ্যেরই ছবি লাগত।"],
    },
    {
      q: ["What is the difference between `@unique` and `@@index([…])`?", "`@unique` ও `@@index([…])`-এর পার্থক্য কী?"],
      a: [["`@unique` forbids repeated values, `@@index([…])` only speeds up searches", "`@unique` একই মান দুবার নেয় না, `@@index([…])` শুধু খোঁজা দ্রুত করে"], ["`@unique` only speeds up searches, `@@index([…])` forbids repeated values", "`@unique` শুধু খোঁজা দ্রুত করে, `@@index([…])` একই মান দুবার নেয় না"], ["`@unique` is only for text fields, `@@index([…])` is only for number fields", "`@unique` শুধু লেখার Field-এর জন্য, `@@index([…])` শুধু সংখ্যার Field-এর জন্য"]],
      why: ["Two products may cost the same, so `price` gets an index. A `slug` belongs to one product only.", "দুটি পণ্যের দাম সমান হতে পারে, তাই `price`-এ লাগে Index। কিন্তু একটি `slug` শুধু একটি পণ্যেরই।"],
    },
  ],
  migrations: [
    {
      q: ["Which command belongs on the real server?", "আসল সার্ভারে কোন কমান্ড চালাবেন?"],
      a: ["`prisma migrate deploy`", "`prisma migrate dev`", "`prisma migrate reset`"],
      why: ["`deploy` only applies waiting migrations. The other two can delete all data.", "`deploy` শুধু বাকি থাকা Migration চালায়। অন্য দুটিতে সব তথ্য মুছে যেতে পারে।"],
    },
    {
      q: ["You added a field to the schema on your own computer. Which command writes the SQL file and applies it?", "নিজের কম্পিউটারে Schema-তে একটি Field যোগ করলেন। কোন কমান্ড SQL ফাইলটি লিখে প্রয়োগও করবে?"],
      a: ["`prisma migrate dev`", "`prisma migrate deploy`", "`prisma generate`"],
      why: ["`deploy` only applies files that already exist, and `generate` only creates the client.", "`deploy` শুধু আগে থেকে থাকা ফাইল প্রয়োগ করে, আর `generate` শুধু Client তৈরি করে।"],
    },
    {
      q: ["Why do you commit the folder `prisma/migrations/`?", "`prisma/migrations/` ফোল্ডারটি Commit করতে হয় কেন?"],
      a: [["So that every computer builds the same tables", "যাতে সব কম্পিউটারে একই টেবিল তৈরি হয়"], ["So that Git keeps a copy of all the orders", "যাতে Git-এ সব অর্ডারের অনুলিপি থাকে"], ["So that Prisma can start without a database", "যাতে ডেটাবেস ছাড়াই Prisma চলতে পারে"]],
      why: ["The files hold the steps that build the tables, not the data in them.", "ফাইলগুলোতে থাকে টেবিল তৈরির ধাপ, টেবিলের ভেতরের তথ্য নয়।"],
    },
  ],
  "client-crud": [
    {
      q: ["What does `upsert` do?", "`upsert` কী করে?"],
      a: [["Updates the row, or creates it if it doesn't exist", "সারি থাকলে বদলায়, না থাকলে তৈরি করে"], ["Updates several rows", "অনেক সারি বদলায়"], ["Deletes a row and creates it again", "সারি মুছে আবার তৈরি করে"]],
      why: ["The name joins “update” and “insert”.", "“update” ও “insert” মিলে নামটি হয়েছে।"],
    },
    {
      q: ["No product has the slug `old-bag`. What happens when you delete it with `deleteMany`?", "কোনো পণ্যের Slug `old-bag` নয়। তবু `deleteMany` দিয়ে সেটি মুছতে গেলে কী হবে?"],
      a: [["The count is 0, and there is no error", "সংখ্যা আসবে শূন্য, কোনো Error হবে না"], ["Prisma throws an error", "Prisma একটি Error দেবে"], ["All other products are deleted", "বাকি সব পণ্য মুছে যাবে"]],
      why: ["`deleteMany` only tells you how many rows it deleted. `delete` throws an error when it finds nothing.", "`deleteMany` শুধু জানায় কয়টি সারি মুছেছে। কিছু না পেলে Error দেয় `delete`।"],
    },
    {
      q: ["An app creates a new `PrismaClient` in every request. What goes wrong when many visitors come?", "একটি অ্যাপ প্রতিটি অনুরোধে নতুন `PrismaClient` তৈরি করে। অনেক দর্শক এলে কী সমস্যা হবে?"],
      a: [["The database runs out of connections", "ডেটাবেসের Connection ফুরিয়ে যাবে"], ["The schema is generated again each time", "প্রতিবার Schema নতুন করে তৈরি হবে"], ["Every visitor gets a separate database", "প্রতি দর্শক আলাদা ডেটাবেস পাবেন"]],
      why: ["Each client opens its own connections. Create one when the app starts, and share it.", "প্রতিটি Client নিজের আলাদা Connection খোলে। অ্যাপ চালু হওয়ার সময় একটি তৈরি করে সবখানে সেটিই ব্যবহার করুন।"],
    },
  ],
  seeding: [
    {
      q: ["What makes a good seed?", "ভালো Seed কেমন হয়?"],
      a: [["You can run it many times without duplicates", "বারবার চালালেও একই তথ্য দুবার হয় না"], ["It starts with `deleteMany()`", "`deleteMany()` দিয়ে শুরু হয়"], ["It runs with every request", "প্রতিটি অনুরোধে চলে"]],
      why: ["One day someone runs it on the real database. It should only add what is missing.", "একদিন কেউ আসল ডেটাবেসে এটি চালাবেন। যা নেই, শুধু তাই যোগ হওয়া উচিত।"],
    },
    {
      q: ["A seed calls `upsert` with `update: {}` for a user who already exists. What changes?", "আগে থেকে থাকা একজন ব্যবহারকারীর জন্য Seed-এ `update: {}` দিয়ে `upsert` চালানো হলো। কী বদলাবে?"],
      a: [["Nothing at all", "কিছুই না"], ["All fields become empty", "সব Field খালি হবে"], ["A second user appears", "দ্বিতীয় ব্যবহারকারী হবে"]],
      why: ["An empty `update` leaves the row as it is. Only a missing user is created.", "খালি `update` সারিটি যেমন আছে তেমনই রাখে। শুধু না থাকলে ব্যবহারকারী তৈরি হয়।"],
    },
    {
      q: ["What is the difference between a migration and a seed?", "Migration ও Seed-এর পার্থক্য কী?"],
      a: [["A migration changes tables, a seed adds starting data", "Migration টেবিল বদলায়, Seed শুরুর তথ্য যোগ করে"], ["A migration adds starting data, a seed changes tables", "Migration শুরুর তথ্য যোগ করে, Seed টেবিল বদলায়"], ["A migration is for SQLite, a seed is for PostgreSQL", "Migration হলো SQLite-এর জন্য, Seed হলো PostgreSQL-এর জন্য"]],
      why: ["First the migration builds the tables, and then the seed can put sample rows into them.", "আগে Migration টেবিল তৈরি করে, তারপর Seed তাতে নমুনা সারি বসাতে পারে।"],
    },
  ],
  relations: [
    {
      q: ["A user has one profile. What does `userId` in `Profile` need?", "একজন ব্যবহারকারীর একটি Profile। `Profile`-এর `userId`-তে কী লাগবে?"],
      a: ["`@unique`", "`@default(1)`", "`@id @default(autoincrement())`"],
      why: ["Without it, one user could have many profiles.", "এটি না থাকলে একজনের অনেকগুলো Profile হতে পারত।"],
    },
    {
      q: ["An order has many products, and you must save the quantity of each. How do you model this?", "একটি অর্ডারে অনেক পণ্য থাকে, আর প্রতিটির পরিমাণ রাখতে হবে। Schema-তে এটি কীভাবে লিখবেন?"],
      a: [["Write the table in between as a model", "মাঝের টেবিলটি আলাদা Model হিসেবে লিখবেন"], ["Write a list on both sides and nothing else", "দুই পাশে শুধু তালিকা লিখবেন, আর কিছু নয়"], ["Add a column for the quantity to the product", "পণ্যের টেবিলে পরিমাণের একটি কলাম দেবেন"]],
      why: ["The quantity belongs to one product in one order, so it needs a row such as `OrderItem`.", "পরিমাণটি একটি অর্ডারের একটি পণ্যের, তাই `OrderItem`-এর মতো আলাদা সারি লাগে।"],
    },
    {
      q: ["In `OrderItem`, the relation to the order has `onDelete: Cascade`. You delete an order. What else is deleted?", "`OrderItem`-এ অর্ডারের Relation-এ `onDelete: Cascade` আছে। একটি অর্ডার মুছলেন। সঙ্গে আর কী মুছবে?"],
      a: [["The items of this order", "এই অর্ডারের পণ্যের তালিকা"], ["The customer of this order", "এই অর্ডারের ক্রেতা"], ["The products in this order", "এই অর্ডারে থাকা পণ্যগুলো"]],
      why: ["An item is useless without its order. The products and the customer have their own rows and stay.", "অর্ডার ছাড়া তালিকার লাইনগুলোর কোনো মানে নেই। পণ্য ও ক্রেতার নিজস্ব সারি আছে, তাই সেগুলো থেকে যায়।"],
    },
  ],
  "filtering-sorting-pagination": [
    {
      q: ["`userId` is `undefined` in `deleteMany({ where: { userId } })`. What is deleted?", "`deleteMany({ where: { userId } })`-এ `userId` হলো `undefined`। কী মুছবে?"],
      a: [["Every row", "সব সারি"], ["Nothing", "কিছুই না"], ["Rows without a user", "ব্যবহারকারী ছাড়া সারিগুলো"]],
      why: ["Prisma ignores a condition that is `undefined`. Check important values first.", "`undefined` শর্ত Prisma এড়িয়ে যায়। জরুরি মান আগে যাচাই করুন।"],
    },
    {
      q: ["A page shows 10 products. Which values load page 3?", "এক পাতায় ১০টি পণ্য দেখানো হয়। কোন মানগুলো তৃতীয় পাতা আনবে?"],
      a: ["`skip: 20, take: 10`", "`skip: 30, take: 10`", "`skip: 3, take: 10`"],
      why: ["Pages 1 and 2 hold 20 products. Jump over them and take the next 10.", "প্রথম দুই পাতায় আছে ২০টি পণ্য। সেগুলো বাদ দিয়ে পরের ১০টি নিন।"],
    },
    {
      q: ["After a move to PostgreSQL, a search for `bag` no longer finds “Jute Tote Bag”. Why?", "PostgreSQL-এ যাওয়ার পর `bag` লিখে খুঁজলে “Jute Tote Bag” আর পাওয়া যায় না। কেন?"],
      a: [["`contains` now sees a capital B as different", "`contains` এখন বড় হাতের B-কে আলাদা ধরে"], ["`contains` now finds only the first word", "`contains` এখন শুধু প্রথম শব্দটি খোঁজে"], ["`contains` doesn't exist in PostgreSQL", "`contains` PostgreSQL-এ নেই"]],
      why: ['SQLite ignores capital letters here. In PostgreSQL, add `mode: "insensitive"`.', 'SQLite এখানে বড়-ছোট হাতের অক্ষরে পার্থক্য করে না। PostgreSQL-এ `mode: "insensitive"` যোগ করুন।'],
    },
  ],
  "nested-writes": [
    {
      q: ["The category already exists. How do you link a new product to it?", "বিভাগটি আগেই আছে। নতুন পণ্যকে তার সঙ্গে জুড়বেন কীভাবে?"],
      a: ["`connect`", "`create`", "`disconnect`"],
      why: ["`create` would try to make it again and fail, because its slug is unique.", "`create` আবার তৈরি করতে গিয়ে ব্যর্থ হবে, কারণ Slug আলাদা হতে হয়।"],
    },
    {
      q: ["You create a user and a profile in one nested write, and the profile fails. What is in the database?", "একটি Nested Write-এ ব্যবহারকারী ও প্রোফাইল তৈরি করছেন, কিন্তু প্রোফাইলে Error হলো। ডেটাবেসে কী থাকবে?"],
      a: [["Neither of the two", "দুটির একটিও না"], ["Only the user", "শুধু ব্যবহারকারী"], ["Only the profile", "শুধু প্রোফাইল"]],
      why: ["Prisma saves all rows of a nested write, or none of them.", "Nested Write-এর সব সারি Prisma একসঙ্গে জমা রাখে, নয়তো একটিও রাখে না।"],
    },
    {
      q: ["You use `disconnect` to take a product out of a category. What happens to the category?", "একটি পণ্যকে বিভাগ থেকে সরাতে `disconnect` ব্যবহার করলেন। বিভাগটির কী হবে?"],
      a: [["It stays, only the link is gone", "থেকে যাবে, শুধু সম্পর্কটি থাকবে না"], ["It is deleted with its products", "পণ্যগুলোসহ মুছে যাবে"], ["It is deleted if it is empty now", "এখন খালি হয়ে গেলে মুছে যাবে"]],
      why: ["`disconnect` removes only the link. To remove the row itself, you would delete it.", "`disconnect` শুধু সম্পর্কটি সরায়। সারিটি সরাতে হলে সেটি মুছতে হয়।"],
    },
  ],
  "include-and-select": [
    {
      q: ["You need only `name` and `price` for a public page. Which one fits?", "সবার জন্য খোলা পৃষ্ঠায় শুধু `name` ও `price` দরকার। কোনটি মানায়?"],
      a: ["`select`", "`include`", ["Neither", "কোনোটিই না"]],
      why: ["`select` returns only the fields you name. `include` adds related data to all columns.", "`select` শুধু নাম বলা ঘর দেয়। `include` সব কলামের সঙ্গে সম্পর্কিত তথ্য যোগ করে।"],
    },
    {
      q: ['A query asks for `orders: { orderBy: { id: "desc" }, take: 5 }`. Which orders do you get?', 'একটি Query-তে আছে `orders: { orderBy: { id: "desc" }, take: 5 }`। কোন অর্ডারগুলো পাবেন?'],
      a: [["The five newest", "সবচেয়ে নতুন পাঁচটি"], ["The five oldest", "সবচেয়ে পুরোনো পাঁচটি"], ["All except five", "পাঁচটি বাদে সব"]],
      why: ["`desc` puts the highest `id` first, and `take` keeps the first five.", "`desc` সবচেয়ে বড় `id` আগে রাখে, আর `take` প্রথম পাঁচটি নেয়।"],
    },
    {
      q: ["Why can a plain `findMany()` be a risk on a page that everyone can see?", "সবার জন্য উন্মুক্ত পাতায় শুধু `findMany()` ব্যবহার করা ঝুঁকির কেন?"],
      a: [["It also returns private columns", "এটি গোপন কলামগুলোও দিয়ে দেয়"], ["It also returns all related rows", "এটি সম্পর্কযুক্ত সব সারিও দেয়"], ["It lets visitors change the rows", "এতে দর্শক সারি বদলাতে পারেন"]],
      why: ["Without `select` you get every column, for example a phone number. Related data comes only when you ask for it.", "`select` না দিলে সব কলাম আসে, যেমন ফোন নম্বরও। সম্পর্কযুক্ত তথ্য আসে শুধু চাইলে।"],
    },
  ],
  transactions: [
    {
      q: ["Two customers want the last bag. Which way is safe?", "দুজন ক্রেতা শেষ ব্যাগটি চান। কোন উপায়টি নিরাপদ?"],
      a: [["Put the stock condition in the update itself", "মজুতের শর্তটি Update-এর ভেতরেই রাখা"], ["Read the stock first, then update", "আগে মজুত পড়া, তারপর বদলানো"], ["Update first, then check", "আগে বদলানো, তারপর যাচাই করা"]],
      why: ["Between reading and changing, another customer can take the bag. The database does it in one step.", "পড়া ও বদলানোর মাঝখানে অন্য কেউ ব্যাগটি নিতে পারেন। ডেটাবেস কাজটি এক ধাপে করে।"],
    },
    {
      q: ["Step 2 needs the `id` of the order that step 1 creates. Which form fits?", "প্রথম ধাপে তৈরি অর্ডারের `id` দ্বিতীয় ধাপে লাগবে। কোনটি মানায়?"],
      a: ["`db.$transaction(async (tx) => { … })`", "`db.$transaction([a, b])`", "`db.order.createMany({ … })`"],
      why: ["Inside the function you can use one result in the next step. The queries in a list don't know each other's results.", "Function-এর ভেতরে এক ধাপের ফল পরের ধাপে ব্যবহার করা যায়। তালিকার Query-গুলো একে অপরের ফল জানে না।"],
    },
    {
      q: ["You run `updateMany` with `where: { slug, stock: { gte: quantity } }`, and `count` is 0. What does this tell you?", "`where: { slug, stock: { gte: quantity } }` দিয়ে `updateMany` চালালেন, আর `count` এল শূন্য। এর মানে কী?"],
      a: [["There wasn't enough stock, and nothing changed", "যথেষ্ট মজুত ছিল না, তাই কিছুই বদলায়নি"], ["The last piece was sold, and the stock is now 0", "শেষটি বিক্রি হয়েছে, মজুত এখন শূন্য"], ["The update worked and found no mistakes", "পরিবর্তন সফল হয়েছে, কোনো ভুল পাওয়া যায়নি"]],
      why: ["`count` is the number of changed rows, not the stock. With 0, throw an error so that the transaction is undone.", "`count` হলো বদলে যাওয়া সারির সংখ্যা, মজুত নয়। শূন্য হলে Error দিন, যাতে Transaction বাতিল হয়।"],
    },
  ],
  "type-safety": [
    {
      q: ['A web form sends a price of `"free"`. Who notices?', 'ওয়েব ফর্ম থেকে দাম এল `"free"`। কে ধরবে?'],
      a: [["Only a check while the program runs", "শুধু প্রোগ্রাম চলার সময়ের যাচাই"], ["The TypeScript types", "TypeScript-এর Type"], ["The editor", "Editor"]],
      why: ["Types are gone when the program runs. Check outside data first, for example with Zod.", "প্রোগ্রাম চলার সময় Type থাকে না। বাইরের তথ্য আগে যাচাই করুন, যেমন Zod দিয়ে।"],
    },
    {
      q: ["A query selects only `name`. What does TypeScript say when you then write `product.price`?", "একটি Query শুধু `name` চেয়েছে। এরপর `product.price` লিখলে TypeScript কী বলবে?"],
      a: [["Error: the result has no `price`", "ভুল: ফলাফলে `price` নেই"], ["It is fine, and `price` is 0", "ঠিক আছে, `price` হবে শূন্য"], ["It is fine, and `price` is loaded", "ঠিক আছে, `price` এনে দেবে"]],
      why: ["The type of the result follows from the query, so a field that you didn't select isn't in it.", "ফলাফলের Type নির্ভর করে Query-র ওপর। তাই যে Field চাননি, Type-এও তা থাকে না।"],
    },
    {
      q: ["What does `satisfies Prisma.OrderInclude` do after an object?", "কোনো Object-এর পরে `satisfies Prisma.OrderInclude` লিখলে কী হয়?"],
      a: [["It checks the object and keeps its exact type", "Object-টি যাচাই হয়, নির্দিষ্ট Type-ও ঠিক থাকে"], ["It turns the object into a general type", "Object-টির Type সাধারণ একটি Type হয়ে যায়"], ["It checks the object while the program runs", "প্রোগ্রাম চলার সময় Object-টি যাচাই হয়"]],
      why: ["Prisma needs the exact type to work out the type of the result. The check happens in the editor, before the program runs.", "ফলাফলের Type বের করতে Prisma-র এই নির্দিষ্ট Type লাগে। যাচাইটি হয় Editor-এই, প্রোগ্রাম চলার আগে।"],
    },
  ],
  "client-extensions": [
    {
      q: ["What does `db.$extends({ … })` do with `db` itself?", "`db.$extends({ … })` চালালে মূল `db`-র কী হয়?"],
      a: [["Nothing, it returns a new client", "কিছুই না, আসে নতুন একটি Client"], ["It adds the new parts to `db`", "`db`-তে নতুন অংশগুলো যোগ হয়"], ["It closes `db` and opens it again", "`db` বন্ধ হয়ে আবার খোলে"]],
      why: ["Use the returned client in your app. Both share the same connections.", "অ্যাপে ফেরত আসা Client-টি ব্যবহার করুন। দুটিই একই Connection-গুলো ব্যবহার করে।"],
    },
    {
      q: ["`label: { needs: { name: true, price: true }, compute: … }` What is `needs` for?", "`label: { needs: { name: true, price: true }, compute: … }` লেখা আছে। `needs`-এর কাজ কী?"],
      a: [["It tells Prisma which columns to load", "কোন কলামগুলো আনতে হবে, তা Prisma-কে বলে"], ["It makes these columns required in the table", "টেবিলে এই কলামগুলো বাধ্যতামূলক করে"], ["It hides these columns from the result", "ফলাফল থেকে এই কলামগুলো লুকিয়ে রাখে"]],
      why: ["Even if you select only `label`, Prisma loads `name` and `price`, so that `compute` can use them.", "শুধু `label` চাইলেও Prisma `name` ও `price` নিয়ে আসে, যাতে `compute` সেগুলো ব্যবহার করতে পারে।"],
    },
    {
      q: ["`label` is a computed field. Why does `findMany({ where: { label: \"Coasters\" } })` fail?", "`label` একটি Computed Field। `findMany({ where: { label: \"Coasters\" } })` ব্যর্থ হয় কেন?"],
      a: [["The database has no such column", "ডেটাবেসে এমন কোনো কলাম নেই"], ["`findMany` can't search for text", "`findMany` লেখা দিয়ে খুঁজতে পারে না"], ["The field needs an index first", "আগে Field-টির জন্য Index লাগে"]],
      why: ["The value is worked out in your program, after the rows have arrived. Search by real columns.", "সারিগুলো আসার পর মানটি হিসাব হয় আপনার প্রোগ্রামে। খুঁজতে হয় আসল কলাম দিয়ে।"],
    },
  ],
  "raw-queries": [
    {
      q: ["Which of these is safe with user input in `text`?", "`text`-এ ব্যবহারকারীর দেওয়া তথ্য আছে। কোনটি নিরাপদ?"],
      a: ["`` db.$queryRaw`… WHERE name = ${text}` ``", "``db.$queryRawUnsafe(`… WHERE name = '${text}'`)``", "`db.$queryRawUnsafe(\"… WHERE name = '\" + text + \"'\")`"],
      why: ["With `$queryRaw`, the text travels apart from the SQL. With `$queryRawUnsafe`, it becomes part of the command.", "`$queryRaw`-তে লেখাটি SQL থেকে আলাদাভাবে যায়। `$queryRawUnsafe`-এ সেটি কমান্ডেরই অংশ হয়ে যায়।"],
    },
    {
      q: ["You write `` $queryRaw`SELECT … ORDER BY ${column}` `` with `column = \"price\"` in SQLite. What happens?", "SQLite-এ `column = \"price\"` রেখে লিখলেন `` $queryRaw`SELECT … ORDER BY ${column}` ``। কী হবে?"],
      a: [["The rows come back unsorted", "সারিগুলো না সাজানো অবস্থায় আসবে"], ["The rows come back sorted by price", "সারিগুলো দাম ধরে সাজানো অবস্থায় আসবে"], ["The rows come back without a price", "সারিগুলো দাম ছাড়া আসবে"]],
      why: ["A parameter is always a value. The database sorts by the same text for every row, so nothing moves.", "Parameter সব সময় একটি মান। প্রতিটি সারির জন্য একই লেখা ধরে সাজানো হয়, তাই কিছুই নড়ে না।"],
    },
    {
      q: ["Who checks that the rows really fit the type in `$queryRaw<Row[]>`?", "সারিগুলো `$queryRaw<Row[]>`-এর Type-এর সঙ্গে সত্যিই মেলে কি না, তা কে যাচাই করে?"],
      a: [["Nobody, it is only your promise", "কেউ না, এটি শুধু আপনার দেওয়া কথা"], ["Prisma, when the rows arrive", "Prisma, সারিগুলো আসার সময়"], ["TypeScript, when the program runs", "TypeScript, প্রোগ্রাম চলার সময়"]],
      why: ["If you write `number`, but `SUM` returns a `bigint`, no tool warns you. Look at a real result once.", "আপনি `number` লিখলেন, অথচ `SUM` দিল `bigint`, তবু কেউ সাবধান করবে না। একবার আসল ফলাফল দেখে নিন।"],
    },
  ],
  "n-plus-one": [
    {
      q: ["A page loads 50 orders with one query and then the customer of each order in a loop. How many queries is that?", "একটি পাতা এক Query-তে ৫০টি অর্ডার আনে, তারপর লুপের ভেতরে প্রতিটি অর্ডারের ক্রেতাকে আনে। মোট কয়টি Query?"],
      a: [["51", "৫১টি"], ["50", "৫০টি"], ["2", "২টি"]],
      why: ["One for the list and one for each order. With `include` or `select`, two are enough.", "তালিকার জন্য একটি, আর প্রতিটি অর্ডারের জন্য একটি। `include` বা `select` দিলে দুটিই যথেষ্ট।"],
    },
    {
      q: ["How do you find an N+1 problem in a Prisma app?", "Prisma-র অ্যাপে N+1 সমস্যা কীভাবে খুঁজে পাবেন?"],
      a: [["Turn on the query log and count", "Query-র Log চালু করে গুনে দেখে"], ["Run `prisma migrate` and read the SQL", "`prisma migrate` চালিয়ে SQL পড়ে"], ["Check the types with `npm run check`", "`npm run check` দিয়ে Type যাচাই করে"]],
      why: ["With `log: [\"query\"]`, the same `SELECT` appears again and again. The code itself is valid, so no check complains.", "`log: [\"query\"]` দিলে একই `SELECT` বারবার দেখা যায়। কোডে কোনো ভুল নেই, তাই কোনো যাচাইয়ে এটি ধরা পড়ে না।"],
    },
    {
      q: ["`Promise.all(orders.map((o) => db.orderItem.findMany({ where: { orderId: o.id } })))` What does `Promise.all` change here?", "`Promise.all(orders.map((o) => db.orderItem.findMany({ where: { orderId: o.id } })))` এখানে `Promise.all` কী বদলায়?"],
      a: [["The queries start together, but there are just as many", "Query-গুলো একসঙ্গে শুরু হয়, কিন্তু সংখ্যা একই থাকে"], ["The queries become one, so there is no problem left", "Query-গুলো মিলে একটি হয়, তাই সমস্যা আর থাকে না"], ["The queries run in the browser, not on the server", "Query-গুলো সার্ভারে নয়, ব্রাউজারে চলে"]],
      why: ["They even compete for the connections. Ask for the items in the first query with `include`.", "উল্টো সবগুলো Connection নিয়ে টানাটানি করে। প্রথম Query-তেই `include` দিয়ে পণ্যগুলো চেয়ে নিন।"],
    },
  ],
  "optimistic-concurrency": [
    {
      q: ["What does \"optimistic\" mean here?", "এখানে \"Optimistic\" বলতে কী বোঝায়?"],
      a: [["Lock nothing, and check when you save", "কিছু না আটকে জমা দেওয়ার সময় যাচাই করা"], ["Lock the row, and check when you read", "সারিটি আটকে পড়ার সময় যাচাই করা"], ["Save at once, and never check at all", "সঙ্গে সঙ্গে জমা দেওয়া, কোনো যাচাই না করা"]],
      why: ["You expect that a conflict is rare. If one happens, the condition doesn't fit, and you try again.", "ধরে নেওয়া হয় সংঘাত কমই হবে। হলে শর্তটি মেলে না, আর তখন আবার চেষ্টা করতে হয়।"],
    },
    {
      q: ["`updateMany({ where: { slug, stock }, data: { stock: stock - 1 } })` returns `count: 0`. What do you do?", "`updateMany({ where: { slug, stock }, data: { stock: stock - 1 } })` থেকে এল `count: 0`। এখন কী করবেন?"],
      a: [["Read the row again and repeat", "সারিটি আবার পড়ে নতুন করে চেষ্টা করব"], ["Run the same update once more", "একই পরিবর্তনটি আরেকবার চালিয়ে দেব"], ["Tell the customer that it worked", "ক্রেতাকে জানাব যে কাজটি হয়ে গেছে"]],
      why: ["Somebody else changed the stock. The same update would still look for the old number and fail again.", "অন্য কেউ মজুত বদলে ফেলেছে। একই পরিবর্তন আবার চালালে সেটি পুরোনো সংখ্যাই খুঁজবে এবং আবার ব্যর্থ হবে।"],
    },
    {
      q: ["Two employees edit the same product in a form. Which version belongs in `where`?", "দুজন কর্মী ফর্মে একই পণ্য বদলাচ্ছেন। `where`-এ কোন সংস্করণটি থাকবে?"],
      a: [["The one from when the form was opened", "ফর্ম খোলার সময় যেটি ছিল"], ["The one from right before saving", "জমা দেওয়ার ঠিক আগে যেটি থাকে"], ["The one that the change will create", "পরিবর্তনের পর যেটি হবে"]],
      why: ["Only this version shows whether anybody changed the product in the meantime.", "মাঝখানে কেউ পণ্যটি বদলেছেন কি না, তা শুধু এই সংস্করণ থেকেই বোঝা যায়।"],
    },
  ],
  "safe-migrations": [
    {
      q: ["What is the first step of expand and contract?", "Expand and Contract-এর প্রথম ধাপ কোনটি?"],
      a: [["Add the new column as optional", "নতুন কলামটি ঐচ্ছিক হিসেবে যোগ করা"], ["Rename the old column in the table", "টেবিলে পুরোনো কলামের নাম বদলানো"], ["Delete the old column with its data", "পুরোনো কলামটি তথ্যসহ মুছে ফেলা"]],
      why: ["The running code doesn't know the column. Because it may stay empty, that code can still add products.", "চলতে থাকা কোড কলামটির কথা জানে না। সেটি খালি থাকতে পারে বলেই পুরোনো কোড তখনো পণ্য যোগ করতে পারে।"],
    },
    {
      q: ["You fill the new column first, and only then install the code that writes both columns. What goes wrong?", "আগে নতুন কলামটি ভরলেন, তারপর চালু করলেন দুই কলামে লেখার কোড। সমস্যা কোথায়?"],
      a: [["Prices saved in between are missing in it", "মাঝখানে জমা হওয়া দামগুলো তাতে থাকে না"], ["Prices in the old column are deleted", "পুরোনো কলামে থাকা সব দাম মুছে যায়"], ["Prices are saved twice in the same column", "একই কলামে প্রতিটি দাম দুবার জমা হয়"]],
      why: ["Until the new code runs, products are still saved without the new value. So write both first, then fill.", "নতুন কোড চালু না হওয়া পর্যন্ত পণ্য জমা হয় নতুন মান ছাড়াই। তাই আগে দুটিতে লেখা, পরে ভরা।"],
    },
    {
      q: ["You rename `price` to `pricePaisa` in `schema.prisma`. What does the migration of Prisma contain?", "`schema.prisma`-তে `price`-এর নাম বদলে `pricePaisa` লিখলেন। Prisma-র Migration-এ কী থাকবে?"],
      a: [["The old column goes, and an empty new one comes", "পুরোনো কলাম বাদ, নতুন একটি খালি কলাম যোগ"], ["The column gets a new name and keeps its prices", "কলামের শুধু নতুন নাম, দামগুলো আগের মতোই"], ["Nothing, because only the name is different", "কিছুই না, কারণ বদলেছে শুধু কলামের নাম"]],
      why: ["Prisma can't know that you mean the same column. Use `--create-only` and read the SQL before you apply it.", "একই কলামের কথা বলছেন, তা Prisma-র জানার উপায় নেই। `--create-only` ব্যবহার করে প্রয়োগের আগে SQL পড়ে নিন।"],
    },
  ],
};
