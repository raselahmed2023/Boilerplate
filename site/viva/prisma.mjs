// Oral exam questions for each lesson, with an answer to say aloud.
export default {
  "what-is-an-orm": [
    {
      q: ["What is an ORM, and why do developers use one?", "ORM কী, আর ডেভেলপাররা এটি ব্যবহার করেন কেন?"],
      a: [
        "An ORM translates between the tables of a database and the objects in my code. I write `db.product.findMany()`, and it sends the SQL and gives me objects. I write less repeated code, I know the type of every result, and user input is handled safely.",
        "ORM ডেটাবেসের টেবিল ও কোডের Object-এর মধ্যে অনুবাদকের কাজ করে। আমি লিখি `db.product.findMany()`, আর এটি SQL পাঠিয়ে ফলাফল Object হিসেবে এনে দেয়। একই কোড বারবার লিখতে হয় না, প্রতিটি ফলাফলের Type জানা থাকে, আর ব্যবহারকারীর দেওয়া তথ্যও নিরাপদে সামলানো হয়।",
      ],
    },
    {
      q: ["What do you give up when you use an ORM instead of writing SQL?", "নিজে SQL না লিখে ORM ব্যবহার করলে কী কী ছাড়তে হয়?"],
      a: [
        "I give up some control over the SQL and a little speed. For most pages of an app this is a good trade, because the code is shorter and safer. For a difficult report, I can still write the SQL myself.",
        "SQL-এর ওপর কিছুটা নিয়ন্ত্রণ আর সামান্য গতি ছাড়তে হয়। অ্যাপের বেশির ভাগ পাতার জন্য এটি লাভজনক, কারণ কোড ছোট ও নিরাপদ হয়। কঠিন কোনো প্রতিবেদনের জন্য চাইলে তবু নিজেই SQL লেখা যায়।",
      ],
    },
  ],
  "schema-and-datasource": [
    {
      q: ["What is the file `schema.prisma`, and what does it contain?", "`schema.prisma` ফাইলটি কী, আর এতে কী কী থাকে?"],
      a: [
        "It describes the whole database in one place. The `datasource` block names the kind of database, the `generator` block says which client Prisma creates, and each `model` block describes one table.",
        "এই ফাইলে পুরো ডেটাবেসের বর্ণনা এক জায়গায় থাকে। `datasource` অংশে থাকে ডেটাবেসের ধরন, `generator` অংশে লেখা থাকে Prisma কোন Client তৈরি করবে, আর প্রতিটি `model` অংশ একটি টেবিলের বর্ণনা দেয়।",
      ],
    },
    {
      q: ["How would you move a Prisma project from SQLite to PostgreSQL?", "একটি Prisma প্রকল্প SQLite থেকে PostgreSQL-এ কীভাবে নেবেন?"],
      a: [
        "I change the provider in the `datasource` block to `postgresql`, use the PostgreSQL adapter for the client and put the new address into `DATABASE_URL`. The old migrations contain SQL for SQLite, so I create new ones. Most of my queries stay the same.",
        "`datasource` অংশে ডেটাবেসের ধরন বদলে `postgresql` লিখি, Client-এ PostgreSQL-এর Adapter দিই, আর `DATABASE_URL`-এ নতুন ঠিকানা বসাই। পুরোনো Migration-গুলোতে SQLite-এর SQL আছে, তাই নতুন করে তৈরি করি। বেশির ভাগ Query আগের মতোই থাকে।",
      ],
    },
  ],
  models: [
    {
      q: ["What is a model in Prisma?", "Prisma-তে Model কী?"],
      a: [
        "A model describes one table of the database, and its lines describe the columns. Each line has a name, a type and maybe attributes. For example, `slug String @unique` is a text column in which no value may appear twice.",
        "Model ডেটাবেসের একটি টেবিলের বর্ণনা দেয়, আর এর লাইনগুলো বর্ণনা দেয় কলামের। প্রতি লাইনে থাকে নাম, Type এবং প্রয়োজন হলে Attribute। যেমন `slug String @unique` মানে একটি লেখার কলাম, যেখানে একই মান দুবার থাকতে পারে না।",
      ],
    },
    {
      q: ["When would you add `@@index` to a model, and what does it cost?", "কখন একটি Model-এ `@@index` যোগ করবেন, আর এর বিনিময়ে কী দিতে হয়?"],
      a: [
        "I add `@@index` for fields that I often search or sort by, such as the price of a product. The database then finds the rows without reading the whole table. Each index takes space and makes writing a little slower, so I don't add one for every field.",
        "যে Field দিয়ে প্রায়ই খোঁজা বা সাজানো হয়, যেমন পণ্যের দাম, তার জন্য `@@index` যোগ করি। তখন পুরো টেবিল না পড়েই ডেটাবেস সারিগুলো খুঁজে পায়। তবে প্রতিটি Index জায়গা নেয় এবং তথ্য লেখা একটু ধীর করে, তাই সব Field-এ দিই না।",
      ],
    },
  ],
  migrations: [
    {
      q: ["What is a migration, and how does Prisma create one?", "Migration কী, আর Prisma এটি কীভাবে তৈরি করে?"],
      a: [
        "A migration is a SQL file that takes the database from one version to the next. Prisma compares my schema with the earlier migrations and writes the SQL for the difference. So the history of my tables is saved step by step, just like my code.",
        "Migration হলো একটি SQL ফাইল, যা ডেটাবেসকে এক সংস্করণ থেকে পরের সংস্করণে নিয়ে যায়। Prisma আগের Migration-গুলোর সঙ্গে আমার Schema মিলিয়ে দেখে এবং পার্থক্যটুকুর SQL লেখে। তাই কোডের মতোই টেবিলের ইতিহাসও ধাপে ধাপে জমা থাকে।",
      ],
    },
    {
      q: ["You rename a field in the schema. Why should you read the SQL before you apply it?", "Schema-তে একটি Field-এর নাম বদলালেন। প্রয়োগ করার আগে SQL-টি পড়ে দেখবেন কেন?"],
      a: [
        "Prisma doesn't know that I renamed something. It sees that one column is gone and a new one has appeared, so the SQL can delete the old column with all its data. I create the file with `--create-only`, change it to a real rename and then apply it.",
        "আমি যে শুধু নাম বদলেছি, Prisma তা জানে না। তার কাছে মনে হয় একটি কলাম নেই আর নতুন একটি এসেছে, তাই SQL-টি পুরোনো কলাম সব তথ্যসহ মুছে দিতে পারে। আমি `--create-only` দিয়ে ফাইলটি তৈরি করি, তাতে নাম বদলের SQL লিখি, তারপর প্রয়োগ করি।",
      ],
    },
  ],
  "client-crud": [
    {
      q: ["What does CRUD mean, and which Prisma methods belong to it?", "CRUD মানে কী, আর এর জন্য Prisma-র কোন কোন Method আছে?"],
      a: [
        "CRUD means create, read, update and delete. In Prisma I use `create`, `findMany`, `update` and `delete` on a model, for example on `db.product`. For many rows at once there are methods such as `createMany` and `updateMany`.",
        "CRUD মানে তৈরি করা, পড়া, বদলানো ও মুছে ফেলা। Prisma-তে একটি Model-এর ওপর `create`, `findMany`, `update` ও `delete` ব্যবহার করি, যেমন `db.product`-এর ওপর। একসঙ্গে অনেক সারির জন্য `createMany` ও `updateMany`-র মতো Method আছে।",
      ],
    },
    {
      q: ["What is the difference between `findUnique` and `findFirst`?", "`findUnique` ও `findFirst`-এর পার্থক্য কী?"],
      a: [
        "`findUnique` needs a field that can't repeat, such as the `id` or a field with `@unique`. `findFirst` accepts any condition and gives me the first row that matches. Both return `null` when there is no such row.",
        "`findUnique`-এ এমন Field দিতে হয়, যার মান দুবার থাকতে পারে না, যেমন `id` বা `@unique` দেওয়া কোনো Field। `findFirst` যেকোনো শর্ত নেয় এবং মিলে যাওয়া প্রথম সারিটি দেয়। এমন সারি না থাকলে দুটিই `null` দেয়।",
      ],
    },
  ],
  seeding: [
    {
      q: ["What is seeding, and why is it useful in a team?", "Seeding কী, আর দলে কাজ করার সময় এটি কেন কাজে লাগে?"],
      a: [
        "Seeding fills a new database with starting data, such as sample products or a first user. A new colleague runs `npx prisma db seed` and can try the app at once. Everyone in the team then works with the same sample data.",
        "নতুন ডেটাবেসে শুরুর তথ্য বসানোকে Seeding বলে, যেমন নমুনা পণ্য বা প্রথম ব্যবহারকারী। নতুন সহকর্মী `npx prisma db seed` চালিয়ে সঙ্গে সঙ্গেই অ্যাপটি ব্যবহার করে দেখতে পারেন। দলের সবাই তখন একই নমুনা তথ্য নিয়ে কাজ করেন।",
      ],
    },
    {
      q: ["How do you write a seed that is safe even on the real database?", "এমন Seed কীভাবে লিখবেন, যা সত্যিকারের ডেটাবেসেও নিরাপদ?"],
      a: [
        "I only add what is missing and never begin with `deleteMany()`. For each row I use `upsert` with a unique field, such as the email. If the row exists, an empty `update` leaves it alone, and if not, `create` adds it.",
        "যা নেই শুধু তা-ই যোগ করি, আর কখনো `deleteMany()` দিয়ে শুরু করি না। প্রতিটি সারির জন্য ইমেইলের মতো একটি অনন্য Field দিয়ে `upsert` ব্যবহার করি। সারিটি থাকলে খালি `update` সেটিকে আগের মতোই রাখে, আর না থাকলে `create` তা যোগ করে।",
      ],
    },
  ],
  relations: [
    {
      q: ["Which kinds of relations are there? Give an example of each.", "Relation কত রকমের হয়? প্রতিটির একটি করে উদাহরণ দিন।"],
      a: [
        "There are three. One-to-one: a user has one profile. One-to-many: a user has many orders. Many-to-many: a product is in several categories, and a category has several products. In the database, all of them are built with foreign keys.",
        "তিন রকমের। One-to-one: একজন ব্যবহারকারীর একটি প্রোফাইল। One-to-many: একজন ব্যবহারকারীর অনেক অর্ডার। Many-to-many: একটি পণ্য কয়েকটি বিভাগে থাকে, আবার একটি বিভাগে কয়েকটি পণ্য থাকে। ডেটাবেসে সবগুলোই Foreign Key দিয়ে তৈরি হয়।",
      ],
    },
    {
      q: ["Why does the database refuse to delete a product that has been ordered? What would you do instead?", "যে পণ্য একবার অর্ডার হয়েছে, ডেটাবেস সেটি মুছতে দেয় না কেন? আপনি তাহলে কী করবেন?"],
      a: [
        "The order items point to the product with a foreign key, so without it the old orders would be incomplete. If the shop stops selling the product, I would hide it instead. For example, I add a field such as `active` and show only products where it is true.",
        "অর্ডারের লাইনগুলো Foreign Key দিয়ে পণ্যটির দিকে নির্দেশ করে। পণ্যটি না থাকলে পুরোনো অর্ডারগুলো অসম্পূর্ণ হয়ে যেত। দোকান আর সেটি বিক্রি না করলে আমি মুছব না, আড়াল করব। যেমন `active` নামে একটি Field রেখে শুধু চালু পণ্যগুলো দেখাব।",
      ],
    },
  ],
  "filtering-sorting-pagination": [
    {
      q: ["How do you show a long list page by page with Prisma?", "Prisma দিয়ে লম্বা একটি তালিকা পাতায় পাতায় কীভাবে দেখাবেন?"],
      a: [
        "I use `take` for the size of a page and `skip` to jump over the earlier pages. I also set `orderBy`, because without a fixed order the same product could appear on two pages. For the total number, I call `count` with the same `where`.",
        "এক পাতায় কয়টি থাকবে তা দিই `take`-এ, আর আগের পাতাগুলো বাদ দিই `skip` দিয়ে। সঙ্গে `orderBy`-ও দিই, কারণ ক্রম ঠিক না থাকলে একই পণ্য দুই পাতায় আসতে পারে। মোট সংখ্যার জন্য একই `where` দিয়ে `count` চালাই।",
      ],
    },
    {
      q: ["How do you find all products of one category when the category is in another table?", "বিভাগ আছে অন্য টেবিলে। তাহলে একটি বিভাগের সব পণ্য কীভাবে খুঁজবেন?"],
      a: [
        "I write the condition inside the relation, for example `categories: { some: { slug: \"home\" } }`. `some` means that at least one of the categories matches. The database does the filtering, so I don't have to load every product and check it in my code.",
        "শর্তটি Relation-এর ভেতরে লিখি, যেমন `categories: { some: { slug: \"home\" } }`। `some` মানে অন্তত একটি বিভাগ মিলতে হবে। বাছাইয়ের কাজ ডেটাবেসই করে, তাই সব পণ্য এনে কোডে যাচাই করতে হয় না।",
      ],
    },
  ],
  "nested-writes": [
    {
      q: ["What is a nested write, and what do you gain from it?", "Nested Write কী, আর এতে কী লাভ হয়?"],
      a: [
        "With a nested write I save related rows in one call, for example a user together with a profile. Prisma fills in the foreign key for me, so I never write `userId` myself. It also saves all of the rows or none of them.",
        "Nested Write দিয়ে সম্পর্কযুক্ত সারিগুলো একবারেই জমা দেওয়া যায়, যেমন একজন ব্যবহারকারী ও তাঁর প্রোফাইল। Foreign Key Prisma নিজেই বসিয়ে দেয়, তাই `userId` লিখতে হয় না। আর হয় সব সারি জমা হয়, নয়তো একটিও হয় না।",
      ],
    },
    {
      q: ["When do you use `create`, `connect` and `connectOrCreate`?", "`create`, `connect` ও `connectOrCreate` কখন কোনটি ব্যবহার করবেন?"],
      a: [
        "I use `create` for a new related row and `connect` for a row that already exists. `connectOrCreate` is for the case when I don't know: it links the row, or makes it first. That helps, for example, when I import products and some categories may be new.",
        "সম্পর্কযুক্ত নতুন সারির জন্য `create`, আর আগে থেকে থাকা সারির জন্য `connect` ব্যবহার করি। সারিটি আছে কি না জানা না থাকলে লাগে `connectOrCreate`। এটি সারিটি যুক্ত করে, না থাকলে আগে বানিয়ে নেয়। যেমন একসঙ্গে অনেক পণ্য আনার সময় কিছু বিভাগ নতুন হতে পারে।",
      ],
    },
  ],
  "include-and-select": [
    {
      q: ["What does a Prisma query return by default, and how do `include` and `select` change that?", "একটি Prisma Query এমনিতে কী দেয়, আর `include` ও `select` তা কীভাবে বদলায়?"],
      a: [
        "By default I get all columns of one model and no related data. `include` adds related data to all the columns, for example a user with the orders. `select` returns only the fields that I name.",
        "এমনিতে একটি Model-এর সব কলাম পাওয়া যায়, সম্পর্কযুক্ত তথ্য আসে না। `include` সব কলামের সঙ্গে সম্পর্কযুক্ত তথ্য যোগ করে, যেমন ব্যবহারকারীর সঙ্গে তাঁর অর্ডার। আর `select` শুধু আমার বলে দেওয়া Field-গুলোই দেয়।",
      ],
    },
    {
      q: ["Why can't `include` and `select` stand side by side, and what do you do instead?", "`include` ও `select` পাশাপাশি লেখা যায় না কেন, আর তখন কী করবেন?"],
      a: [
        "They say opposite things: `include` means all columns and more, and `select` means only these fields. So Prisma refuses both in the same place. When I need a few fields and related data, I use `select` and name the relation in it, for example `profile: { select: { address: true } }`.",
        "দুটির কথা পরস্পরবিরোধী: `include` মানে সব কলাম ও আরও কিছু, আর `select` মানে শুধু এই Field-গুলো। তাই একই জায়গায় দুটি দিলে Prisma তা নেয় না। কয়েকটি Field-এর সঙ্গে সম্পর্কযুক্ত তথ্যও লাগলে `select`-এর ভেতরেই Relation-টি লিখি, যেমন `profile: { select: { address: true } }`।",
      ],
    },
  ],
  transactions: [
    {
      q: ["What is a transaction? Give an example from an online shop.", "Transaction কী? অনলাইন দোকান থেকে একটি উদাহরণ দিন।"],
      a: [
        "A transaction makes several changes succeed or fail together. When a customer places an order, the stock goes down and the order is saved. If the second product is sold out, the stock of the first one goes back to what it was.",
        "Transaction-এ কয়েকটি পরিবর্তন একসঙ্গে সফল হয়, নয়তো একসঙ্গে বাতিল হয়। ক্রেতা অর্ডার দিলে মজুত কমে এবং অর্ডারটি জমা হয়। দ্বিতীয় পণ্যটি শেষ হয়ে গিয়ে থাকলে প্রথমটির মজুতও আগের অবস্থায় ফিরে যায়।",
      ],
    },
    {
      q: ["Why shouldn't you do slow work, such as sending an email, inside a transaction?", "Transaction-এর ভেতরে ইমেইল পাঠানোর মতো ধীর কাজ করা উচিত নয় কেন?"],
      a: [
        "An open transaction keeps a connection busy and can make other customers wait. Prisma also stops it when it takes too long, by default after 5 seconds. And an email can't be undone. So I finish the transaction first and send the email afterwards.",
        "Transaction খোলা থাকলে একটি Connection আটকে থাকে, আর অন্য ক্রেতাদের অপেক্ষা করতে হতে পারে। বেশি সময় লাগলে Prisma তা থামিয়েও দেয়, আলাদা করে না বললে ৫ সেকেন্ড পর। তা ছাড়া পাঠানো ইমেইল আর ফেরানো যায় না। তাই আগে Transaction শেষ করি, তারপর ইমেইল পাঠাই।",
      ],
    },
  ],
  "type-safety": [
    {
      q: ["What does end-to-end type safety mean with Prisma?", "Prisma-তে শুরু থেকে শেষ পর্যন্ত Type Safety বলতে কী বোঝায়?"],
      a: [
        "Prisma creates TypeScript types from my schema, and the type of each result follows from the query. So the types are right from the database to the page. If I use a field that doesn't exist, I see the mistake in my editor and not in front of a customer.",
        "Prisma আমার Schema থেকে TypeScript-এর Type তৈরি করে, আর প্রতিটি ফলাফলের Type আসে Query থেকে। তাই ডেটাবেস থেকে পাতা পর্যন্ত সব Type ঠিক থাকে। যে Field নেই তা ব্যবহার করলে ভুলটি ধরা পড়ে Editor-এই, ক্রেতার সামনে নয়।",
      ],
    },
    {
      q: ["How do you get the type of a query result with related data without writing it by hand?", "সম্পর্কযুক্ত তথ্যসহ একটি ফলাফলের Type নিজের হাতে না লিখে কীভাবে পাবেন?"],
      a: [
        "I put the `include` object in a constant and check it with `satisfies`. Then `Prisma.OrderGetPayload` works out the type of the result from it. When I change the query, the type changes too, so it never becomes outdated.",
        "`include`-এর Object-টি একটি Constant-এ রাখি এবং `satisfies` দিয়ে যাচাই করি। এরপর `Prisma.OrderGetPayload` তা থেকে ফলাফলের Type বের করে দেয়। Query বদলালে Type-ও বদলে যায়, তাই তা কখনো পুরোনো হয় না।",
      ],
    },
  ],
};
