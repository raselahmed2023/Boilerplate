export default {
  "sql-first": [
    {
      q: ["How do you safely put a value into your own SQL?", "নিজের লেখা SQL-এ নিরাপদে মান বসাবেন কীভাবে?"],
      a: ["`` sql`… WHERE slug = ${slug}` ``", "`sql.raw(\"… WHERE slug = '\" + slug + \"'\")`", ["Both ways are safe", "দুটিই নিরাপদ"]],
      why: ["In the `sql` template, Drizzle sends the value separately. `sql.raw` pastes it into the command.", "`sql` Template-এ Drizzle মানটি আলাদা পাঠায়। `sql.raw` সেটি সরাসরি কমান্ডে বসিয়ে দেয়।"],
    },
    {
      q: ["You want to see the exact SQL that a Drizzle query sends. What do you add to the query?", "একটি Drizzle Query হুবহু কোন SQL পাঠায়, তা দেখতে চান। Query-র শেষে কী যোগ করবেন?"],
      a: ["`.toSQL()`", "`.prepare()`", "`.returning()`"],
      why: ["`.toSQL()` shows the text and the values without running the query.", "`.toSQL()` Query না চালিয়েই SQL ও তার মানগুলো দেখায়।"],
    },
    {
      q: ["Your Drizzle query joins two tables. How many SQL statements does Drizzle send?", "আপনার Drizzle Query দুটি টেবিল জোড়া দেয়। Drizzle কয়টি SQL পাঠাবে?"],
      a: [["One, with nothing hidden", "একটি, আড়ালে আর কিছু নেই"], ["Two, one for each table", "দুটি, প্রতিটি টেবিলের জন্য একটি"], ["One for each row it finds", "পাওয়া প্রতিটি সারির জন্য একটি"]],
      why: ["Each Drizzle query becomes exactly one SQL statement, so you always know what the database has to do.", "Drizzle-এর প্রতিটি Query থেকে ঠিক একটি SQL তৈরি হয়। তাই ডেটাবেসকে কী করতে হচ্ছে, তা সব সময় বোঝা যায়।"],
    },
  ],
  "drizzle-vs-prisma": [
    {
      q: ["Where does Drizzle keep the schema?", "Drizzle-এর Schema কোথায় থাকে?"],
      a: [["In TypeScript", "TypeScript-এ"], ["In `schema.prisma`", "`schema.prisma`-তে"], ["Only in the database", "শুধু ডেটাবেসে"]],
      why: ["That is why Drizzle needs no extra step to create a client.", "তাই Drizzle-এ Client তৈরির আলাদা কোনো ধাপ লাগে না।"],
    },
    {
      q: ["You add a column to the Drizzle table `courses`. What must you do so that the type `Course` knows it?", "Drizzle-এর `courses` টেবিলে একটি কলাম যোগ করলেন। `Course` Type যেন সেটি চেনে, সে জন্য কী করতে হবে?"],
      a: [["Nothing, the type changes at once", "কিছুই না, Type সঙ্গে সঙ্গে বদলে যায়"], ["Generate a new client first", "আগে নতুন Client তৈরি করতে হবে"], ["Add the field to the type by hand", "Type-এ নিজের হাতে ঘরটি যোগ করতে হবে"]],
      why: ["`Course` is made from the table with `$inferSelect`, so TypeScript follows every change. Only the database still needs a migration.", "`Course` তৈরি হয় টেবিল থেকে, `$inferSelect` দিয়ে। তাই TypeScript প্রতিটি পরিবর্তন টের পায়। শুধু ডেটাবেসের জন্য Migration লাগে।"],
    },
    {
      q: ["Your team knows SQL well and wants control over each query. Which tool fits better, and why?", "আপনার দল SQL ভালো জানে এবং প্রতিটি Query নিজের নিয়ন্ত্রণে রাখতে চায়। কোন টুলটি বেশি মানায়, আর কেন?"],
      a: [["Drizzle, because its queries look like SQL", "Drizzle, কারণ এর Query দেখতে SQL-এর মতো"], ["Prisma, because its queries look like SQL", "Prisma, কারণ এর Query দেখতে SQL-এর মতো"], ["Drizzle, because it hides the SQL from you", "Drizzle, কারণ এটি SQL আড়াল করে রাখে"]],
      why: ["Drizzle uses the words of SQL. Prisma queries look like nested objects and suit people who prefer not to write SQL.", "Drizzle SQL-এর শব্দই ব্যবহার করে। Prisma-র Query দেখতে একটির ভেতর আরেকটি Object-এর মতো, যা SQL লিখতে না চাইলে মানায়।"],
    },
  ],
  "schema-definition": [
    {
      q: ["You forget `.notNull()` on a text column. What is its type?", "একটি Text কলামে `.notNull()` দিতে ভুলে গেলেন। তার Type কী হবে?"],
      a: ["`string | null`", "`string`", "`any`"],
      why: ["Columns accept `null` unless you say otherwise.", "আলাদা করে না বললে কলামে `null` থাকতে পারে।"],
    },
    {
      q: ["The table has a `check` that the price must be above 0. A bug in the code tries to save `-50`. What happens?", "টেবিলে একটি `check` আছে যে দাম শূন্যের বেশি হতে হবে। কোডের ভুলে `-50` জমা দেওয়ার চেষ্টা হলো। কী হবে?"],
      a: [["PostgreSQL refuses the row", "PostgreSQL সারিটি ফিরিয়ে দেবে"], ["The price is saved as 0", "দাম শূন্য হিসেবে জমা হবে"], ["The row is saved with a warning", "সতর্কবার্তাসহ সারিটি জমা হবে"]],
      why: ["The rule is in the database itself, so it works even when the code is wrong.", "নিয়মটি ডেটাবেসের ভেতরেই আছে, তাই কোড ভুল হলেও এটি কাজ করে।"],
    },
    {
      q: ["What is the difference between `.notNull()` and `.unique()`?", "`.notNull()` ও `.unique()`-এর পার্থক্য কী?"],
      a: [["`.notNull()` demands a value, `.unique()` forbids repeated ones", "`.notNull()` মান দিতে বাধ্য করে, `.unique()` একই মান দুবার নেয় না"], ["`.notNull()` forbids repeated values, `.unique()` demands one", "`.notNull()` একই মান দুবার নেয় না, `.unique()` মান দিতে বাধ্য করে"], ["`.notNull()` is for numbers, and `.unique()` is only for text", "`.notNull()` সংখ্যার জন্য, আর `.unique()` শুধু লেখার জন্য"]],
      why: ["They do different jobs, so a column such as `slug` often needs both.", "দুটির কাজ আলাদা, তাই `slug`-এর মতো কলামে প্রায়ই দুটিই লাগে।"],
    },
  ],
  migrations: [
    {
      q: ["Which command leaves no file behind and doesn't suit a real database?", "কোন কমান্ড কোনো ফাইল রেখে যায় না, তাই আসল ডেটাবেসের জন্য মানায় না?"],
      a: ["`drizzle-kit push`", "`drizzle-kit generate`", "`drizzle-kit migrate`"],
      why: ["`push` changes the tables directly, so nobody can see later what happened.", "`push` সরাসরি টেবিল বদলায়, তাই পরে কেউ দেখতে পায় না কী হয়েছিল।"],
    },
    {
      q: ["You added a column in `schema.ts`. What is the right order now?", "`schema.ts`-এ একটি কলাম যোগ করলেন। এবার সঠিক ক্রম কোনটি?"],
      a: [["`generate`, read the SQL, `migrate`", "`generate`, SQL পড়া, `migrate`"], ["`migrate`, read the SQL, `generate`", "`migrate`, SQL পড়া, `generate`"], ["`migrate`, `generate`, read the SQL", "`migrate`, `generate`, SQL পড়া"]],
      why: ["`generate` writes the SQL file and `migrate` applies it. In between, you can still catch a mistake.", "`generate` SQL ফাইলটি লেখে, আর `migrate` তা প্রয়োগ করে। মাঝখানে ভুল ধরার সুযোগ থাকে।"],
    },
    {
      q: ["A migration has already run on the real database, and then you find a mistake in it. What do you do?", "সত্যিকারের ডেটাবেসে একটি Migration চলে গেছে, তারপর তাতে ভুল পেলেন। কী করবেন?"],
      a: [["Fix the schema and generate a new migration", "Schema ঠিক করে নতুন একটি Migration তৈরি করবেন"], ["Correct the old file and commit it again", "পুরোনো ফাইলটি ঠিক করে আবার Commit করবেন"], ["Delete the old file and run the rest again", "পুরোনো ফাইলটি মুছে বাকিগুলো আবার চালাবেন"]],
      why: ["A migration that has run is not run again. If you edit it, your databases no longer match.", "যে Migration একবার চলেছে, তা আর চলে না। সেটি বদলালে আপনার ডেটাবেসগুলো আর এক রকম থাকে না।"],
    },
  ],
  "type-safe-queries": [
    {
      q: ["What does `db.delete(courses)` without `where` do?", "`where` ছাড়া `db.delete(courses)` কী করে?"],
      a: [["Deletes every course", "সব কোর্স মুছে ফেলে"], ["Shows an error", "ত্রুটি দেখায়"], ["Deletes the first course", "প্রথম কোর্সটি মোছে"]],
      why: ["It does the same as in SQL. Write the `where` first.", "SQL-এ যা হতো, এখানেও তাই হয়। আগে `where` লিখুন।"],
    },
    {
      q: ["Which condition finds the courses that cost 2,000 taka or less?", "যেসব কোর্সের দাম ২,০০০ টাকা বা তার কম, সেগুলো কোন শর্তে পাওয়া যাবে?"],
      a: ["`lte(courses.price, 2000)`", "`gt(courses.price, 2000)`", "`eq(courses.price, 2000)`"],
      why: ["`lte` means “less than or equal”, `gt` means “greater than” and `eq` means “equal”.", "`lte` মানে সর্বোচ্চ এত, `gt` মানে এর চেয়ে বেশি, আর `eq` মানে সমান।"],
    },
    {
      q: ["You change a price and want to show the new row. Why add `.returning()` to the `update`?", "দাম বদলে নতুন সারিটি দেখাতে চান। `update`-এর সঙ্গে `.returning()` যোগ করবেন কেন?"],
      a: [["It saves you a second query", "দ্বিতীয় একটি Query বেঁচে যায়"], ["It undoes the change on an error", "ভুল হলে পরিবর্তনটি বাতিল হয়"], ["It limits the change to one row", "পরিবর্তনটি এক সারিতে সীমিত থাকে"]],
      why: ["`.returning()` gives back the changed rows. Which rows change is still decided by `where`.", "`.returning()` বদলে যাওয়া সারিগুলো ফেরত দেয়। কোন সারি বদলাবে, তা ঠিক করে `where`।"],
    },
  ],
  "defining-relations": [
    {
      q: ["You define `relations()` but no `.references()`. What protects the data?", "`relations()` লিখেছেন, কিন্তু `.references()` লেখেননি। তথ্যকে কে রক্ষা করবে?"],
      a: [["Nothing", "কেউ না"], ["The relation", "Relation"], ["TypeScript", "TypeScript"]],
      why: ["`relations()` only helps `db.query`. The foreign key comes from `.references()`.", "`relations()` শুধু `db.query`-কে সাহায্য করে। Foreign Key তৈরি হয় `.references()` থেকে।"],
    },
    {
      q: ["A student takes many courses, and a course has many students. How do you store this?", "একজন শিক্ষার্থী অনেক কোর্স করেন, আবার একটি কোর্সে অনেক শিক্ষার্থী থাকেন। এটি কীভাবে রাখবেন?"],
      a: [["In a table in between, with both ids", "মাঝখানের একটি টেবিলে, দুটির আইডি দিয়ে"], ["In a `courseId` column of the student", "শিক্ষার্থীর টেবিলের `courseId` কলামে"], ["In a `studentId` column of the course", "কোর্সের টেবিলের `studentId` কলামে"]],
      why: ["One column holds only one id. In a table such as `enrollments`, each row connects one student with one course.", "একটি কলামে একটিই আইডি থাকে। `enrollments`-এর মতো টেবিলে প্রতিটি সারি একজন শিক্ষার্থীকে একটি কোর্সের সঙ্গে যুক্ত করে।"],
    },
    {
      q: ["Why do the relations of `lessons` name `fields` and `references`, while those of `courses` only say `many`?", "`lessons`-এর Relation-এ `fields` ও `references` লেখা, অথচ `courses`-এ শুধু `many`। কেন?"],
      a: [["The foreign key is in `lessons`", "Foreign Key আছে `lessons`-এ"], ["`courses` has no primary key", "`courses`-এর Primary Key নেই"], ["`many` creates the foreign key", "`many` নিজেই Foreign Key বানায়"]],
      why: ["The side with the foreign key says which columns match. For the other side, that is enough.", "যে পাশে Foreign Key আছে, সেখানেই লেখা থাকে কোন কলামের সঙ্গে কোনটি মিলবে। অন্য পাশের জন্য সেটুকুই যথেষ্ট।"],
    },
  ],
  "joins-aggregations": [
    {
      q: ["What does `sum()` return in Drizzle?", "Drizzle-এ `sum()` কী ফেরত দেয়?"],
      a: [["A string or `null`", "string অথবা `null`"], ["Always a number", "সব সময় সংখ্যা"], ["An array", "একটি Array"]],
      why: ["A sum can be larger than JavaScript can count exactly. Use `.mapWith(Number)` when it is small enough.", "যোগফল এত বড় হতে পারে যে JavaScript নির্ভুল রাখতে পারে না। ছোট হলে `.mapWith(Number)` লিখুন।"],
    },
    {
      q: ["The school has 5 courses, and nobody has bought 2 of them. You join the orders with `innerJoin` and group by course. How many courses do you see?", "মোট কোর্স ৫টি, তার ২টি কেউ কেনেনি। `innerJoin` দিয়ে অর্ডার জুড়ে কোর্স ধরে দল করলেন। কয়টি কোর্স দেখবেন?"],
      a: ["3", "5", "2"],
      why: ["`innerJoin` keeps only rows that match on both sides. With `leftJoin`, you would see all five.", "`innerJoin` শুধু দুই পাশে মেলা সারি রাখে। `leftJoin` দিলে পাঁচটিই দেখা যেত।"],
    },
    {
      q: ["You want the number of sales for each course, but `count()` gives one number for the whole school. What is missing?", "প্রতিটি কোর্সের বিক্রির সংখ্যা চান, কিন্তু `count()` পুরো প্রতিষ্ঠানের একটিই সংখ্যা দিচ্ছে। কী বাদ পড়েছে?"],
      a: ["`.groupBy(courses.id)`", "`.orderBy(courses.id)`", "`.mapWith(Number)`"],
      why: ["Without `groupBy`, an aggregation puts all rows into one group. `orderBy` only sorts.", "`groupBy` না থাকলে সব সারি মিলে একটিই দল হয়। `orderBy` শুধু সাজায়।"],
    },
  ],
  "relational-queries": [
    {
      q: ["You load ten courses, and then the lessons of each in a loop. How many queries is that?", "দশটি কোর্স আনলেন, তারপর লুপে প্রতিটির পাঠ আনলেন। মোট কয়টি Query হলো?"],
      a: ["11", "1", "10"],
      why: ["This is the N+1 problem. With `with`, one query is enough.", "একেই N+1 সমস্যা বলে। `with` ব্যবহার করলে একটি Query-ই যথেষ্ট।"],
    },
    {
      q: ["A course has three lessons. You load both tables with a join. How often does the course appear in the result?", "একটি কোর্সে তিনটি পাঠ। Join দিয়ে দুটি টেবিল একসঙ্গে আনলেন। ফলাফলে কোর্সটি কতবার আসবে?"],
      a: [["Three times", "তিনবার"], ["Once", "একবার"], ["Four times", "চারবার"]],
      why: ["A join gives one flat row for each lesson. `db.query` gives the course once, with a list of lessons inside.", "Join প্রতিটি পাঠের জন্য একটি সমতল সারি দেয়। `db.query` কোর্সটি একবারই দেয়, ভেতরে পাঠের তালিকাসহ।"],
    },
    {
      q: ["What is the difference between `columns` and `with` in `db.query`?", "`db.query`-তে `columns` ও `with`-এর পার্থক্য কী?"],
      a: [["`columns` picks fields, `with` adds related data", "`columns` কলাম বেছে নেয়, `with` সম্পর্কযুক্ত তথ্য যোগ করে"], ["`columns` adds related data, `with` picks fields", "`columns` সম্পর্কযুক্ত তথ্য যোগ করে, `with` কলাম বেছে নেয়"], ["`columns` filters the rows, `with` sorts them", "`columns` সারি বাছাই করে, `with` সেগুলো সাজায়"]],
      why: ["For a course page, `columns` takes the title and the price, and `with` brings the lessons.", "কোর্সের পাতার জন্য `columns` নেয় শিরোনাম ও দাম, আর `with` নিয়ে আসে পাঠগুলো।"],
    },
  ],
  "prepared-statements": [
    {
      q: ["When do you call `prepare`?", "`prepare` কখন ডাকবেন?"],
      a: [["Once, outside the request", "একবার, অনুরোধের বাইরে"], ["In every request", "প্রতিটি অনুরোধে"], ["After every query", "প্রতিটি Query-র পরে"]],
      why: ["If you prepare it each time, you do the same work again and gain nothing.", "প্রতিবার Prepare করলে একই কাজ বারবার হয়, কোনো লাভ হয় না।"],
    },
    {
      q: ['A prepared query is run with `query.execute({ slug: "javascript" })`. Where does the value go?', '`query.execute({ slug: "javascript" })` দিয়ে একটি Prepared Query চালানো হলো। মানটি কোথায় বসবে?'],
      a: [['In the place of `sql.placeholder("slug")`', '`sql.placeholder("slug")`-এর জায়গায়'], ["In the name of the statement", "Statement-এর নামের জায়গায়"], ["In a new column called `slug`", "`slug` নামের নতুন একটি কলামে"]],
      why: ["The placeholder marks a value that comes later. So one prepared query can find any course.", "Placeholder বোঝায় যে মানটি পরে আসবে। তাই একটি Prepared Query দিয়েই যেকোনো কোর্স খোঁজা যায়।"],
    },
    {
      q: ["Why can a prepared query be faster than a normal one?", "সাধারণ Query-র চেয়ে Prepared Query দ্রুত হতে পারে কেন?"],
      a: [["The SQL text and the plan are used again", "তৈরি SQL ও পরিকল্পনা আবার ব্যবহার হয়"], ["The last result is kept and sent again", "আগের ফলাফল রেখে সেটিই আবার পাঠানো হয়"], ["The query reads only half of the table", "Query টেবিলের কেবল অর্ধেক পড়ে"]],
      why: ["Only the preparation is saved. The database still looks up fresh data each time.", "বাঁচে শুধু প্রস্তুতির কাজটুকু। তথ্য প্রতিবার ডেটাবেস থেকে নতুন করেই আনা হয়।"],
    },
  ],
  transactions: [
    {
      q: ["Inside `db.transaction(async (tx) => …)`, which one runs the queries?", "`db.transaction(async (tx) => …)`-এর ভেতরে Query চালাবেন কোনটি দিয়ে?"],
      a: ["`tx`", "`db`", ["Either one", "যেকোনোটি"]],
      why: ["A query on `db` runs outside the transaction and isn't undone with the rest.", "`db` দিয়ে চালানো Query থাকে Transaction-এর বাইরে, তাই বাকিগুলোর সঙ্গে বাতিল হয় না।"],
    },
    {
      q: ["An order takes a seat in course A. Course B is full, so the code throws an error in the transaction. How many seats did course A lose?", "একটি অর্ডার A কোর্সে একটি আসন নিল। B কোর্সে আসন নেই, তাই Transaction-এর ভেতরে Error হলো। A কোর্সের কয়টি আসন কমল?"],
      a: [["None", "একটিও না"], ["One", "একটি"], ["Two", "দুটি"]],
      why: ["The error undoes everything in the transaction, also the seat that was already taken.", "Error হলে Transaction-এর সবকিছু বাতিল হয়, আগে নেওয়া আসনটিও ফিরে আসে।"],
    },
    {
      q: ["Why is the check `gt(courses.seats, 0)` part of the `update`, and not a separate query before it?", "`gt(courses.seats, 0)` শর্তটি আগে আলাদা Query-তে না দিয়ে `update`-এর ভেতরে রাখা হয়েছে কেন?"],
      a: [["So that two students can't both get the last seat", "যাতে শেষ আসনটি দুজন শিক্ষার্থীই না পায়"], ["So that the number of seats is easier to read", "যাতে আসনের সংখ্যা সহজে পড়া যায়"], ["So that the update works without a transaction", "যাতে Transaction ছাড়াই পরিবর্তনটি করা যায়"]],
      why: ["Between a separate check and the change, another student could take the seat. One statement leaves no gap.", "আলাদা যাচাই ও পরিবর্তনের মাঝখানে আরেকজন আসনটি নিয়ে নিতে পারে। একটি নির্দেশে সেই ফাঁক থাকে না।"],
    },
  ],
};
