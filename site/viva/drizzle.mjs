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
  "raw-sql-and-dynamic-queries": [
    {
      q: ["What is the difference between `${value}` in the `sql` template and `sql.raw(value)`?", "`sql` Template-এর `${value}` আর `sql.raw(value)`-এর পার্থক্য কী?"],
      a: ["In the template, a value becomes a parameter such as `$1`, and PostgreSQL gets it separately. It can never be read as a command. A table or a column becomes its quoted name. `sql.raw` puts the text into the statement exactly as it is. I use it only for text that I wrote myself, never for anything that comes from a visitor.", "Template-এ কোনো মান দিলে তা হয় `$1`-এর মতো একটি Parameter, আর PostgreSQL সেটি আলাদা করে পায়। তাই সেটি কখনো নির্দেশ হিসেবে পড়া হয় না। টেবিল বা কলাম দিলে বসে তার উদ্ধৃতিচিহ্ন দেওয়া নাম। `sql.raw` লেখাটি হুবহু বসিয়ে দেয়। শুধু নিজের লেখা অংশের জন্য আমি এটি ব্যবহার করি, ব্যবহারকারীর কাছ থেকে আসা কিছুর জন্য কখনো নয়।"],
    },
    {
      q: ["How do you build a query whose filters are optional?", "যে Query-র শর্তগুলো ঐচ্ছিক, সেটি কীভাবে তৈরি করবেন?"],
      a: ["I collect the conditions in a list and join them with `and()`, which leaves out every `undefined`. For parts that I add later, I use `.$dynamic()`, so that I can call a method inside an `if`. I don't call `where` twice, because the second call replaces the first one. For the order, I look up the visitor's choice in a fixed list.", "শর্তগুলো একটি তালিকায় জমা করে `and()` দিয়ে জুড়ে দিই। কোনোটি `undefined` হলে `and()` সেটি বাদ দেয়। পরে কোনো অংশ যোগ করতে হলে `.$dynamic()` ব্যবহার করি, তখন `if`-এর ভেতরেও Method চালানো যায়। `where` দুবার লিখি না, কারণ দ্বিতীয়টি প্রথমটিকে সরিয়ে দেয়। আর সাজানোর ক্রমের জন্য ব্যবহারকারীর পছন্দটি নির্দিষ্ট একটি তালিকায় খুঁজে নিই।"],
    },
  ],
  upserts: [
    {
      q: ["Why use an upsert instead of looking first and then deciding?", "আগে খুঁজে দেখে সিদ্ধান্ত নেওয়ার বদলে Upsert কেন?"],
      a: ["Between my `select` and my `insert`, another request can add the same row. Then my `insert` fails, although I had checked. An upsert is one statement, and PostgreSQL decides for each row whether to add or to change it. It also needs only one trip to the database, even for a list of a thousand courses.", "আমার `select` ও `insert`-এর মাঝখানে অন্য কোনো অনুরোধ একই সারি যোগ করে ফেলতে পারে। তখন যাচাই করার পরও আমার `insert` ব্যর্থ হয়। Upsert একটিই নির্দেশ, আর প্রতিটি সারি যোগ হবে না বদলাবে তা PostgreSQL নিজেই ঠিক করে। হাজার কোর্সের তালিকা হলেও ডেটাবেসে একবারই যেতে হয়।"],
    },
    {
      q: ["Which columns do you put into `set` when you import a price list?", "দামের তালিকা থেকে তথ্য আনার সময় `set`-এ কোন কোন কলাম রাখবেন?"],
      a: ["Only those that the list really decides, here the title and the price. The number of free seats changes with every sale, so an old number from the list would sell seats that are gone. I leave it out, and it is used only for new courses. With `setWhere`, I also skip rows that wouldn't change, so `returning` shows only real changes.", "শুধু সেগুলো, যা সত্যিই তালিকা থেকে ঠিক হয়, এখানে নাম ও দাম। খালি আসনের সংখ্যা প্রতিটি বিক্রিতে বদলায়, তাই তালিকার পুরোনো সংখ্যা বসালে বিক্রি হয়ে যাওয়া আসন আবার বিক্রি হতো। সেটি বাদ রাখি, শুধু নতুন কোর্সের বেলায় কাজে লাগে। যে সারিতে কিছু বদলাবে না, `setWhere` দিয়ে সেটিও বাদ দিই। তখন `returning` শুধু সত্যিকারের পরিবর্তন দেখায়।"],
    },
  ],
  "ctes-and-window-functions": [
    {
      q: ["How do you write a CTE in Drizzle?", "Drizzle-এ CTE কীভাবে লিখবেন?"],
      a: ["First I define it: `const sales = db.$with(\"sales\").as(…)`, with a normal Drizzle query inside. That doesn't run anything. Then I write `db.with(sales).select().from(sales)` and use its columns like those of a table, with their types. A calculated column needs a name with `.as(…)`. In the end, PostgreSQL gets one statement that begins with `with`.", "আগে সেটি তৈরি করি: `const sales = db.$with(\"sales\").as(…)`, ভেতরে থাকে সাধারণ একটি Drizzle Query। এতে কিছু চলে না। তারপর লিখি `db.with(sales).select().from(sales)`, আর তার কলামগুলো টেবিলের মতোই Type-সহ ব্যবহার করি। হিসাব করা কলামের একটি নাম দিতে হয় `.as(…)` দিয়ে। শেষে PostgreSQL একটিই নির্দেশ পায়, যা শুরু হয় `with` দিয়ে।"],
    },
    {
      q: ["Would you calculate a ranking in SQL or in JavaScript?", "কার স্থান কত, তা SQL-এ বের করবেন, নাকি JavaScript-এ?"],
      a: ["For a short list that I have loaded anyway, JavaScript is fine. In SQL it's better when the table is large, because only the result travels to my program. It's also right when I show only one page: `rank()` counts all courses, but JavaScript would see only the ten on this page. Drizzle has no function for it, so I write that part with `sql`.", "ছোট কোনো তালিকা এমনিতেই আনা থাকলে JavaScript-এ করলেও চলে। টেবিল বড় হলে SQL ভালো, কারণ তখন শুধু ফলাফলটুকুই প্রোগ্রামে আসে। এক পাতা করে দেখানোর সময়ও SQL-ই ঠিক: `rank()` সব কোর্স ধরে হিসাব করে, কিন্তু JavaScript দেখত শুধু ওই পাতার দশটি। Drizzle-এ এর জন্য Function নেই, তাই অংশটি `sql` দিয়ে লিখি।"],
    },
  ],
  "cursor-pagination": [
    {
      q: ["Compare `offset` with a cursor.", "`offset` ও Cursor-এর তুলনা করুন।"],
      a: ["`offset` skips a number of rows. It is easy and allows page numbers, but PostgreSQL still walks through all skipped rows, and new rows move the pages. A cursor remembers the last row and asks for those after it. With an index, every page is equally fast, and nothing appears twice. But I can only go to the next page, not to page 7.", "`offset` নির্দিষ্ট সংখ্যক সারি বাদ দেয়। এটি সহজ, পাতার নম্বরও দেখানো যায়, কিন্তু বাদ দেওয়া সারিগুলোও PostgreSQL-কে পার হয়ে আসতে হয়, আর নতুন সারি এলে পাতা সরে যায়। Cursor শেষ সারিটি মনে রেখে তার পরেরগুলো চায়। Index থাকলে সব পাতা সমান দ্রুত, আর কিছু দুবার আসে না। তবে শুধু পরের পাতায় যাওয়া যায়, সরাসরি ৭ নম্বর পাতায় নয়।"],
    },
    {
      q: ["Why does the cursor contain the id as well as the price?", "Cursor-এ দামের সঙ্গে `id`-ও থাকে কেন?"],
      a: ["Several courses can have the same price. If a page ends in the middle of them, the price alone doesn't say where to go on, and I would lose some or show them twice. The id is unique, so the pair of price and id names exactly one place in the list. The `orderBy` must use the same two columns in the same order.", "একই দামের কয়েকটি কোর্স থাকতে পারে। পাতাটি সেগুলোর মাঝখানে শেষ হলে শুধু দাম দেখে বোঝা যায় না কোথা থেকে আবার শুরু হবে। তখন কিছু কোর্স বাদ পড়ত, নয়তো দুবার আসত। `id` একবারের বেশি থাকে না, তাই দাম ও `id` মিলে তালিকার ঠিক একটি জায়গা বোঝায়। `orderBy`-তেও একই দুটি কলাম একই ক্রমে রাখতে হয়।"],
    },
  ],
  "row-locks": [
    {
      q: ["When do you need `for(\"update\")`, if `update` locks rows anyway?", "`update` তো নিজেই Lock দেয়। তাহলে `for(\"update\")` কখন লাগে?"],
      a: ["When my program has to decide something between reading and writing. For example, a team wants eight seats and gets as many as there are. I read the number, calculate and write the new one. Without the lock, two teams could read the same number. If the rule fits into the `where` of a single `update`, I don't need it.", "যখন পড়া ও লেখার মাঝখানে প্রোগ্রামকে কোনো সিদ্ধান্ত নিতে হয়। যেমন একটি দল আটটি আসন চায়, আর যতগুলো আছে ততগুলোই পাবে। আমি সংখ্যাটি পড়ি, হিসাব করি, তারপর নতুন সংখ্যা লিখি। Lock না থাকলে দুটি দল একই সংখ্যা পড়ে ফেলতে পারত। নিয়মটি একটি `update`-এর `where`-এই লেখা গেলে আলাদা Lock লাগে না।"],
    },
    {
      q: ["How can a table work as a queue for several workers?", "একটি টেবিল কীভাবে কয়েকজন Worker-এর কাজের তালিকা হতে পারে?"],
      a: ["Each worker opens a transaction and selects one open job with `limit(1)` and `for(\"update\", { skipLocked: true })`. Rows that another worker holds are left out, so everyone gets a different job without waiting. The worker does the job, marks it as done and commits. If the worker crashes, the transaction is undone, the lock is gone, and another worker takes the job.", "প্রতিটি Worker একটি Transaction খুলে `limit(1)` ও `for(\"update\", { skipLocked: true })` দিয়ে একটি বাকি কাজ নেয়। অন্যের হাতে থাকা সারি বাদ পড়ে, তাই অপেক্ষা ছাড়াই সবাই আলাদা কাজ পায়। কাজ শেষ হলে সেটি চিহ্নিত করে `commit` করে। মাঝপথে Worker বন্ধ হয়ে গেলে Transaction বাতিল হয়, Lock-ও চলে যায়, আর কাজটি নেয় অন্য কেউ।"],
    },
  ],
};
