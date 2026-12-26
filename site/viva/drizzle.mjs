// Oral exam questions for each lesson, with an answer to say aloud.
export default {
  "sql-first": [
    {
      q: ["What does it mean that Drizzle is a SQL-first ORM?", "Drizzle SQL-কে প্রাধান্য দেয়, এ কথার মানে কী?"],
      a: [
        "An ORM connects database tables with the objects in my code. Drizzle is SQL-first because its functions have the same names as SQL, such as `select`, `from` and `where`. So if I know SQL, I can read Drizzle code, and each query becomes one SQL statement.",
        "ORM ডেটাবেসের টেবিলের সঙ্গে কোডের Object-এর সম্পর্ক তৈরি করে। Drizzle SQL-কে প্রাধান্য দেয়, কারণ এর Function-গুলোর নাম SQL-এর মতোই, যেমন `select`, `from` ও `where`। তাই SQL জানলে Drizzle-এর কোড পড়া যায়, আর প্রতিটি Query থেকে একটিই SQL তৈরি হয়।",
      ],
    },
    {
      q: ["How does Drizzle protect you from SQL injection, and when is that protection gone?", "Drizzle কীভাবে SQL Injection থেকে রক্ষা করে, আর কখন সেই সুরক্ষা থাকে না?"],
      a: [
        "Drizzle sends values separately from the SQL text, also when I use the `sql` template. The database then treats a value as data and never as a command. The protection is gone when I put user input into `sql.raw`, because that text becomes part of the command.",
        "Drizzle মানগুলো SQL থেকে আলাদা করে পাঠায়, `sql` Template ব্যবহার করলেও তাই। ফলে ডেটাবেস মানটিকে শুধু তথ্য হিসেবে দেখে, কখনো নির্দেশ হিসেবে নয়। কিন্তু ব্যবহারকারীর দেওয়া লেখা `sql.raw`-এ বসালে সুরক্ষা আর থাকে না, কারণ তা নির্দেশের অংশ হয়ে যায়।",
      ],
    },
  ],
  "drizzle-vs-prisma": [
    {
      q: ["What are the main differences between Drizzle and Prisma?", "Drizzle ও Prisma-র প্রধান পার্থক্যগুলো কী?"],
      a: [
        "In Drizzle, the schema is written in TypeScript and the queries look like SQL. In Prisma, the schema is in its own file, `schema.prisma`, the queries look like nested objects, and I run `prisma generate` after each change. Both give me typed results and migrations.",
        "Drizzle-এ Schema লেখা হয় TypeScript-এ, আর Query দেখতে SQL-এর মতো। Prisma-তে Schema থাকে নিজস্ব ফাইল `schema.prisma`-তে, Query দেখতে একটির ভেতর আরেকটি Object-এর মতো, আর প্রতিবার বদলের পর `prisma generate` চালাতে হয়। দুটিতেই Type-সহ ফলাফল ও Migration পাওয়া যায়।",
      ],
    },
    {
      q: ["A colleague wants to use Drizzle and Prisma for the same database. What do you say?", "একজন সহকর্মী একই ডেটাবেসে Drizzle ও Prisma দুটিই ব্যবহার করতে চান। আপনি কী বলবেন?"],
      a: [
        "I would advise against it. Both tools want to manage the same tables, each with its own schema and its own migrations. Soon one of them changes a table and the other doesn't know about it. We should pick one tool for each database.",
        "আমি নিষেধ করব। দুটি টুলই একই টেবিল সামলাতে চায়, আর দুটিরই নিজস্ব Schema ও Migration আছে। অল্প দিনেই একটি কোনো টেবিল বদলে ফেলবে, অথচ অন্যটি তা জানবে না। তাই প্রতিটি ডেটাবেসের জন্য একটি টুল বেছে নেওয়া উচিত।",
      ],
    },
  ],
  "schema-definition": [
    {
      q: ["How do you describe a table in Drizzle?", "Drizzle-এ একটি টেবিলের বর্ণনা কীভাবে লেখা হয়?"],
      a: [
        "For PostgreSQL, I call `pgTable` with the name of the table and its columns, for example `title: text().notNull()`. For SQLite there is `sqliteTable`, and for MySQL `mysqlTable`. My TypeScript types come from the same description, so I write everything only once.",
        "PostgreSQL-এর জন্য `pgTable`-এ টেবিলের নাম ও কলামগুলো দিই, যেমন `title: text().notNull()`। SQLite-এর জন্য আছে `sqliteTable`, আর MySQL-এর জন্য `mysqlTable`। TypeScript-এর Type-ও এই বর্ণনা থেকেই আসে, তাই সবকিছু একবারই লিখতে হয়।",
      ],
    },
    {
      q: ["Your code already checks the input. Why add rules to the table as well?", "আপনার কোড তো আগেই তথ্য যাচাই করে। তাহলে টেবিলেও নিয়ম দেবেন কেন?"],
      a: [
        "Code can have a bug, and another program can write to the same database. A rule in the table protects the data in every case. For example, with a `check` that seats can't be negative, PostgreSQL refuses a wrong row, whatever the code does.",
        "কোডে ভুল থাকতে পারে, আবার অন্য কোনো প্রোগ্রামও একই ডেটাবেসে তথ্য লিখতে পারে। টেবিলের নিয়ম সব ক্ষেত্রেই তথ্যকে রক্ষা করে। যেমন আসনসংখ্যা শূন্যের কম হতে পারবে না, এমন একটি `check` থাকলে কোড যা-ই করুক, PostgreSQL ভুল সারিটি নেবে না।",
      ],
    },
  ],
  migrations: [
    {
      q: ["What is a migration, and what does Drizzle Kit do for you?", "Migration কী, আর Drizzle Kit এখানে কী কাজ করে?"],
      a: [
        "A migration is a SQL file that takes the database from one version to the next. Drizzle Kit compares my schema with the last migration and writes this file for me. I commit it, so every computer builds the same database.",
        "Migration হলো একটি SQL ফাইল, যা ডেটাবেসকে এক সংস্করণ থেকে পরের সংস্করণে নিয়ে যায়। Drizzle Kit আমার Schema-র সঙ্গে সবশেষ Migration মিলিয়ে দেখে ফাইলটি লিখে দেয়। আমি সেটি Commit করি, তাই সব কম্পিউটারে একই ডেটাবেস তৈরি হয়।",
      ],
    },
    {
      q: ["Why should you read a generated migration before you run it?", "নিজে থেকে তৈরি হওয়া Migration চালানোর আগে পড়ে দেখা উচিত কেন?"],
      a: [
        "The tool only compares two versions of the schema, so it can't be sure what I meant. A renamed column can look like one that was deleted and a new one that was added, and then its data would be lost. The SQL shows me this before it touches real data.",
        "টুলটি শুধু Schema-র দুটি সংস্করণ মিলিয়ে দেখে, আমি কী চেয়েছি তা নিশ্চিত জানে না। কলামের নাম বদলালে মনে হতে পারে একটি কলাম মুছে আরেকটি যোগ হয়েছে, আর তখন তথ্য হারিয়ে যাবে। SQL-টি পড়লে সত্যিকারের তথ্যে হাত পড়ার আগেই তা ধরা পড়ে।",
      ],
    },
  ],
  "type-safe-queries": [
    {
      q: ["What does it mean that Drizzle queries are type-safe?", "Drizzle-এর Query Type-safe, এর মানে কী?"],
      a: [
        "TypeScript knows the type of every column, so it checks the values that I write and it knows the result. For example, `lte(courses.price, \"cheap\")` is an error in my editor, because the price is a number. I find the mistake before the program runs.",
        "TypeScript প্রতিটি কলামের Type জানে। তাই আমার লেখা মান যাচাই করে, আর ফলাফল কেমন হবে তা-ও জানে। যেমন দাম একটি সংখ্যা, তাই `lte(courses.price, \"cheap\")` লিখলে Editor-এই ভুল দেখা যায়। প্রোগ্রাম চালানোর আগেই ভুলটি ধরা পড়ে।",
      ],
    },
    {
      q: ["How would you build a search in which every filter is optional?", "যে খোঁজায় প্রতিটি শর্ত ঐচ্ছিক, সেটি কীভাবে লিখবেন?"],
      a: [
        "I put all conditions into `and()` and write `undefined` for each filter that the user didn't choose. `and()` leaves those out, so one query is enough for every combination. If no filter is set, I get all courses, so I also use `limit`.",
        "সব শর্ত `and()`-এর ভেতরে দিই, আর ব্যবহারকারী যেটি বেছে নেননি তার জায়গায় `undefined` লিখি। `and()` সেগুলো বাদ দেয়, তাই সব ক্ষেত্রের জন্য একটি Query-ই যথেষ্ট। কোনো শর্ত না থাকলে সব কোর্স চলে আসে, তাই `limit`-ও ব্যবহার করি।",
      ],
    },
  ],
  "defining-relations": [
    {
      q: ["What is a relation in Drizzle, and what is it for?", "Drizzle-এ Relation কী, আর এটি কী কাজে লাগে?"],
      a: [
        "A relation tells Drizzle which tables belong together, for example that a course has many lessons. With it, `db.query` can load a course together with its lessons. It exists only in my TypeScript code and changes nothing in the database.",
        "Relation Drizzle-কে জানায় কোন টেবিলের সঙ্গে কোনটির সম্পর্ক, যেমন একটি কোর্সের অনেকগুলো পাঠ থাকে। এর সাহায্যে `db.query` একটি কোর্স ও তার পাঠগুলো একসঙ্গে আনতে পারে। এটি থাকে শুধু TypeScript কোডে, ডেটাবেসে কিছুই বদলায় না।",
      ],
    },
    {
      q: ["What is the difference between `.references()` and `relations()`?", "`.references()` ও `relations()`-এর পার্থক্য কী?"],
      a: [
        "`.references()` creates a foreign key in the database, so PostgreSQL refuses a lesson for a course that doesn't exist. `relations()` only helps Drizzle to load related data. I usually write both: one protects the data, and the other makes my queries simple.",
        "`.references()` ডেটাবেসে একটি Foreign Key তৈরি করে, তাই অস্তিত্বহীন কোর্সের পাঠ PostgreSQL নেয় না। `relations()` শুধু সম্পর্কযুক্ত তথ্য আনতে Drizzle-কে সাহায্য করে। সাধারণত আমি দুটিই লিখি: একটি তথ্যকে রক্ষা করে, অন্যটি Query সহজ করে।",
      ],
    },
  ],
  "joins-aggregations": [
    {
      q: ["What is a join, and what is an aggregation?", "Join কী, আর Aggregation কী?"],
      a: [
        "A join combines rows from two tables, for example courses with their orders. An aggregation such as `count` or `sum` turns many rows into one value. Together they answer questions such as how often each course was sold.",
        "Join দুটি টেবিলের সারি একসঙ্গে জুড়ে দেয়, যেমন কোর্সের সঙ্গে তার অর্ডার। আর `count` বা `sum`-এর মতো Aggregation অনেক সারি থেকে একটি মান বের করে। দুটি মিলিয়ে জানা যায়, যেমন কোন কোর্স কতবার বিক্রি হয়েছে।",
      ],
    },
    {
      q: ["A sales report checks for paid orders inside `leftJoin`. What changes if you move this condition to `where`?", "বিক্রির প্রতিবেদনে পরিশোধিত অর্ডারের শর্তটি আছে `leftJoin`-এর ভেতরে। সেটি `where`-এ সরালে কী বদলাবে?"],
      a: [
        "Courses without a paid order disappear from the report. Their order columns are `null`, which doesn't match the condition, so `where` removes the whole row. Inside `leftJoin`, the condition only decides which orders are attached, and every course stays.",
        "যেসব কোর্সের পরিশোধিত অর্ডার নেই, সেগুলো প্রতিবেদন থেকে হারিয়ে যাবে। তাদের অর্ডারের কলামে থাকে `null`, যা শর্তের সঙ্গে মেলে না, তাই `where` পুরো সারিটিই বাদ দেয়। `leftJoin`-এর ভেতরে থাকলে শর্তটি শুধু ঠিক করে কোন অর্ডার জুড়বে, কোর্স সবই থাকে।",
      ],
    },
  ],
  "relational-queries": [
    {
      q: ["What does the relational query API of Drizzle give you?", "Drizzle-এর Relational Query API থেকে কী সুবিধা পাওয়া যায়?"],
      a: [
        "With `db.query` I get nested objects instead of flat rows, for example one course with a list of its lessons inside. The result is ready for a web page, and its type lists exactly the fields that I asked for. Drizzle still sends only one SQL statement.",
        "`db.query` থেকে সমতল সারির বদলে সাজানো Object পাওয়া যায়, যেমন একটি কোর্স আর তার ভেতরে পাঠের তালিকা। ফলাফলটি সরাসরি ওয়েব পাতায় ব্যবহার করা যায়, আর Type-এ ঠিক চাওয়া তথ্যগুলোই থাকে। এর জন্যও Drizzle একটিই SQL পাঠায়।",
      ],
    },
    {
      q: ["When would you write a join yourself instead of using `db.query`?", "কখন `db.query` ব্যবহার না করে নিজে Join লিখবেন?"],
      a: [
        "`db.query` is best for related data as nested objects, such as a course page with its lessons. For a report with totals, such as the sales of each course, I write `leftJoin` and `groupBy` myself. There I need one calculated row for each group, not a nested list.",
        "সম্পর্কযুক্ত তথ্য সাজানো Object হিসেবে লাগলে `db.query` সবচেয়ে ভালো, যেমন পাঠসহ একটি কোর্সের পাতা। কিন্তু প্রতিটি কোর্সের বিক্রির মতো হিসাবের প্রতিবেদনে আমি নিজেই `leftJoin` ও `groupBy` লিখি। সেখানে দরকার প্রতিটি দলের জন্য হিসাব করা একটি সারি, ভেতরে সাজানো তালিকা নয়।",
      ],
    },
  ],
  "prepared-statements": [
    {
      q: ["What is a prepared statement, and when is it useful?", "Prepared Statement কী, আর কখন এটি কাজে লাগে?"],
      a: [
        "Normally Drizzle builds the SQL text again each time I run a query. With `prepare` this happens only once, and PostgreSQL can also use its own plan again. It is useful for a query that runs very often, such as finding a course by its address.",
        "সাধারণত প্রতিবার Query চালানোর সময় Drizzle নতুন করে SQL তৈরি করে। `prepare` ব্যবহার করলে কাজটি একবারই হয়, আর PostgreSQL-ও তার পরিকল্পনা আবার ব্যবহার করতে পারে। যে Query খুব ঘন ঘন চলে, তার জন্য এটি কাজের, যেমন ঠিকানা দিয়ে কোর্স খোঁজা।",
      ],
    },
    {
      q: ["What can go wrong with named prepared statements behind a connection pooler?", "মাঝখানে Connection Pooler থাকলে নামসহ Prepared Statement-এ কী সমস্যা হতে পারে?"],
      a: [
        "A named statement belongs to one database connection. A pooler can send my next query through another connection that doesn't know this name, and then the query fails. Older versions of PgBouncer have this problem, so I check the version and the settings of my pooler first.",
        "নামসহ একটি Statement থাকে ডেটাবেসের একটি নির্দিষ্ট Connection-এ। Pooler আমার পরের Query অন্য Connection দিয়ে পাঠাতে পারে, যেটি এই নাম চেনে না, ফলে Query ব্যর্থ হয়। PgBouncer-এর পুরোনো সংস্করণে এই সমস্যা আছে, তাই আগে আমার Pooler-এর সংস্করণ ও সেটিং দেখে নিই।",
      ],
    },
  ],
  transactions: [
    {
      q: ["What is a transaction, and why does an order need one?", "Transaction কী, আর অর্ডারের জন্য এটি কেন দরকার?"],
      a: [
        "A transaction makes several changes succeed or fail together. An order takes a seat, saves the order and enrolls the student. If the last step failed without a transaction, the seat would be gone, but the student would have no course.",
        "Transaction কয়েকটি পরিবর্তনকে একসঙ্গে সফল বা একসঙ্গে বাতিল করে। একটি অর্ডারে আসন কমে, অর্ডার জমা হয় এবং শিক্ষার্থী কোর্সে যুক্ত হয়। Transaction ছাড়া শেষ ধাপটি ব্যর্থ হলে আসন কমে যেত, অথচ শিক্ষার্থী কোর্স পেতেন না।",
      ],
    },
    {
      q: ["How does Drizzle know that it must undo a transaction?", "Transaction বাতিল করতে হবে, Drizzle তা কীভাবে বোঝে?"],
      a: [
        "If the function that I give to `db.transaction` throws an error, Drizzle undoes everything that was done with `tx`. So when no seat is left, I throw an error on purpose. If I caught that error inside the function and went on, the earlier changes would be saved.",
        "`db.transaction`-এ দেওয়া Function কোনো Error দিলে `tx` দিয়ে করা সবকিছু Drizzle বাতিল করে। তাই আসন না থাকলে আমি ইচ্ছা করেই Error দিই। Function-এর ভেতরেই সেই Error ধরে ফেলে কাজ চালিয়ে গেলে আগের পরিবর্তনগুলো জমা হয়ে যেত।",
      ],
    },
  ],
};
