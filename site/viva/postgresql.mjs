// Oral exam questions for each lesson, with an answer to say aloud.
export default {
  "relational-model": [
    {
      q: ["What is a relational database?", "Relational ডেটাবেস কী?"],
      a: ["It is a database that keeps all its data in tables. A table holds one kind of thing, a row is one of them, and a column is one fact about each. For example, `books` is a table, Gitanjali is a row, and `title` is a column.", "যে ডেটাবেসের সব তথ্য টেবিলে থাকে, তাকে Relational ডেটাবেস বলে। একটি টেবিলে এক ধরনের জিনিস থাকে, একটি সারি মানে তার একটি, আর একটি কলাম মানে প্রতিটির একটি করে তথ্য। যেমন `books` একটি টেবিল, গীতাঞ্জলি একটি সারি, আর `title` একটি কলাম।"],
    },
    {
      q: ["What is the difference between a database and a DBMS?", "ডেটাবেস ও DBMS-এর তফাত কী?"],
      a: ["The database is the data itself, such as the books, members and loans of a library. The DBMS is the program that stores this data, protects it and answers our questions. PostgreSQL is a DBMS, and we talk to it in SQL.", "ডেটাবেস হলো তথ্যগুলো নিজেই, যেমন একটি গ্রন্থাগারের বই, সদস্য ও ধারের হিসাব। যে প্রোগ্রাম এই তথ্য জমা রাখে, রক্ষা করে এবং আমাদের প্রশ্নের উত্তর দেয়, সেটি DBMS। PostgreSQL একটি DBMS, আর এর সঙ্গে আমরা SQL-এ কথা বলি।"],
    },
  ],
  "postgresql-and-psql": [
    {
      q: ["What is a database server, and what is a client?", "ডেটাবেস সার্ভার কী, আর Client কী?"],
      a: ["The server is a program that looks after the data and waits for questions. A client is any program that connects to it and asks. PostgreSQL is the server, while `psql`, pgAdmin and our own Node.js code are clients.", "সার্ভার এমন একটি প্রোগ্রাম, যা তথ্যের দেখাশোনা করে এবং প্রশ্নের অপেক্ষায় থাকে। যে প্রোগ্রাম তার সঙ্গে যুক্ত হয়ে প্রশ্ন করে, সেটি Client। এখানে PostgreSQL হলো সার্ভার, আর `psql`, pgAdmin ও আমাদের নিজের Node.js কোড হলো Client।"],
    },
    {
      q: ["How does a command such as `\\dt` differ from an SQL statement in `psql`?", "`psql`-এ `\\dt`-এর মতো কমান্ড আর SQL-এর নির্দেশের মধ্যে তফাত কী?"],
      a: ["`\\dt` is a command of `psql` itself. It lists the tables and needs no semicolon. An SQL statement such as `SELECT` goes to the server, and `psql` waits for the `;` before it sends it. That is why `\\dt` doesn't work from our Node.js code.", "`\\dt` হলো `psql`-এর নিজের কমান্ড। এটি টেবিলের তালিকা দেখায়, সেমিকোলন লাগে না। `SELECT`-এর মতো SQL-এর নির্দেশ সার্ভারে যায়, আর `;` না পাওয়া পর্যন্ত `psql` তা পাঠায় না। এ কারণেই আমাদের Node.js কোড থেকে `\\dt` কাজ করে না।"],
    },
  ],
  "data-types": [
    {
      q: ["Why does every column have a data type?", "প্রতিটি কলামের একটি Data Type থাকে কেন?"],
      a: ["The type tells PostgreSQL which values fit, so it refuses the others. A date column never accepts the word `'soon'`. The type also decides what we can do with a value: we can add up numbers and subtract two dates.", "কোন মান মানানসই, তা Type বলে দেয়, আর PostgreSQL বাকিগুলো নেয় না। তারিখের কলামে কখনো `'soon'` শব্দটি রাখা যায় না। মানটি দিয়ে কী করা যাবে, তা-ও Type ঠিক করে: সংখ্যা যোগ করা যায়, দুটি তারিখ বিয়োগ করা যায়।"],
    },
    {
      q: ["When would you use `jsonb` instead of ordinary columns?", "সাধারণ কলামের বদলে `jsonb` কখন ব্যবহার করবেন?"],
      a: ["I use `jsonb` for data without a fixed shape. In a shop, a phone has a screen size and a shirt has a color, so the details differ from row to row. Facts that every row has, such as the name and the price, stay in ordinary columns, where types and constraints protect them.", "যে তথ্যের গঠন আগে থেকে ঠিক করা নেই, তার জন্য `jsonb` ব্যবহার করি। দোকানে ফোনের থাকে স্ক্রিনের মাপ, শার্টের থাকে রং, তাই একেক সারির বিবরণ একেক রকম। নাম ও দামের মতো যে তথ্য সব সারিতে আছে, তা সাধারণ কলামেই রাখি। সেখানে Type ও Constraint তথ্যকে রক্ষা করে।"],
    },
  ],
  constraints: [
    {
      q: ["What is a constraint? Name the most important ones.", "Constraint কী? প্রধানগুলোর নাম বলুন।"],
      a: ["A constraint is a rule that every row must follow, and PostgreSQL refuses a row that breaks it. The most important ones are `NOT NULL`, `UNIQUE`, `CHECK`, `PRIMARY KEY` and `REFERENCES`. For example, `CHECK (price > 0)` refuses a price of `-5`.", "Constraint এমন একটি নিয়ম, যা প্রতিটি সারিকে মানতে হয়। কোনো সারি নিয়ম ভাঙলে PostgreSQL তা নেয় না। প্রধানগুলো হলো `NOT NULL`, `UNIQUE`, `CHECK`, `PRIMARY KEY` ও `REFERENCES`। যেমন `CHECK (price > 0)` থাকলে দাম হিসেবে `-5` রাখা যায় না।"],
    },
    {
      q: ["What is the difference between `UNIQUE` and `PRIMARY KEY`?", "`UNIQUE` ও `PRIMARY KEY`-এর তফাত কী?"],
      a: ["Both refuse the same value twice. A primary key is the name of the row, so it also refuses `NULL`, and a table can have only one. `UNIQUE` allows `NULL`, and I can use it several times in a table, for example on `phone` and on `email`.", "দুটিই একই মান দুইবার রাখতে দেয় না। Primary Key হলো সারিটির পরিচয়, তাই এতে `NULL`-ও রাখা যায় না, আর একটি টেবিলে এটি একটিই থাকে। `UNIQUE` কলামে `NULL` রাখা যায়, আর একটি টেবিলে এটি কয়েকবার দেওয়া যায়, যেমন `phone` ও `email`-এ।"],
    },
  ],
  keys: [
    {
      q: ["What is a primary key, and what is a foreign key?", "Primary Key কী, আর Foreign Key কী?"],
      a: ["A primary key points to exactly one row in its own table, so it is unique and never `NULL`. A foreign key holds the key of a row in another table and connects the two. In `loans`, `id` is the primary key, and `member_id` is a foreign key to `members`.", "Primary Key দিয়ে নিজের টেবিলের ঠিক একটি সারিকে চেনা যায়, তাই এটি প্রতিটি সারিতে আলাদা এবং কখনো `NULL` হয় না। Foreign Key-তে থাকে অন্য টেবিলের কোনো সারির Key, আর এভাবে দুটি টেবিল যুক্ত হয়। `loans`-এ `id` হলো Primary Key, আর `member_id` হলো `members`-এর দিকে একটি Foreign Key।"],
    },
    {
      q: ["How do a candidate key, a primary key and an alternate key belong together?", "Candidate Key, Primary Key ও Alternate Key-এর সম্পর্ক কী?"],
      a: ["A candidate key finds exactly one row and has no extra columns. A table can have several of them. The one that I choose is the primary key, and the others are alternate keys. A copy of a book has `id` and `code`: I choose `id`, and I protect `code` with `UNIQUE`.", "Candidate Key দিয়ে ঠিক একটি সারি পাওয়া যায়, আর তাতে বাড়তি কোনো কলাম থাকে না। একটি টেবিলে এমন Key কয়েকটি থাকতে পারে। যেটি বেছে নিই সেটি Primary Key, বাকিগুলো Alternate Key। বইয়ের একটি কপির আছে `id` ও `code`: আমি `id` বেছে নিই, আর `code`-এ `UNIQUE` দিয়ে রাখি।"],
    },
  ],
  "select-and-filter": [
    {
      q: ["What are the main parts of a `SELECT` query?", "একটি `SELECT` Query-র প্রধান অংশগুলো কী কী?"],
      a: ["`SELECT` names the columns, and `FROM` names the table. `WHERE` keeps only the rows that we want, `ORDER BY` sorts them, and `LIMIT` says how many we take. We always write them in this order.", "`SELECT`-এর পরে থাকে কলামের নাম, আর `FROM`-এর পরে টেবিলের নাম। `WHERE` শুধু দরকারি সারিগুলো রাখে, `ORDER BY` সেগুলো সাজায়, আর `LIMIT` বলে দেয় কয়টি নেব। এগুলো সব সময় এই ক্রমেই লিখতে হয়।"],
    },
    {
      q: ["How would you find the books from 1970 to 1989? Are both years included?", "১৯৭০ থেকে ১৯৮৯ সালের বইগুলো কীভাবে খুঁজবেন? দুই প্রান্তের সালও কি থাকবে?"],
      a: ["I write `WHERE published_year BETWEEN 1970 AND 1989`. Yes, both years are included. It means the same as `published_year >= 1970 AND published_year <= 1989`. If one end shouldn't count, I use `<` or `>` instead.", "আমি লিখব `WHERE published_year BETWEEN 1970 AND 1989`। হ্যাঁ, দুই প্রান্তের সালও থাকবে। এটি আর `published_year >= 1970 AND published_year <= 1989` একই কথা। কোনো একটি প্রান্ত বাদ দিতে চাইলে `<` বা `>` ব্যবহার করব।"],
    },
  ],
  null: [
    {
      q: ["What is `NULL`? Is it the same as zero or empty text?", "`NULL` কী? এটি কি শূন্য বা ফাঁকা লেখার সমান?"],
      a: ["No. `NULL` means that we don't know the value, or that there is none. Zero is a known number, and empty text is a known text. If a member's `email` is `NULL`, we simply have no address for that member.", "না। `NULL` মানে মানটি আমাদের জানা নেই, অথবা এমন কিছু নেই। শূন্য একটি জানা সংখ্যা, আর ফাঁকা লেখাও একটি জানা লেখা। কোনো সদস্যের `email` যদি `NULL` হয়, তার মানে তাঁর কোনো ঠিকানা আমাদের কাছে নেই।"],
    },
    {
      q: ["What does `COALESCE` do? Give an example.", "`COALESCE` কী করে? একটি উদাহরণ দিন।"],
      a: ["`COALESCE` goes through its values from left to right and gives the first one that isn't `NULL`. With `COALESCE(email, phone)`, the desk sees the email address, or the phone number when there is no email. If all the values are `NULL`, the result is `NULL` too.", "`COALESCE` মানগুলো বাঁ থেকে ডানে দেখে এবং প্রথম যেটি `NULL` নয়, সেটি দেয়। `COALESCE(email, phone)` লিখলে ইমেইল ঠিকানা দেখা যায়, আর ইমেইল না থাকলে ফোন নম্বর। সবগুলো মানই `NULL` হলে ফলও `NULL` হয়।"],
    },
  ],
  "insert-update-delete": [
    {
      q: ["Which statements change the data in a table?", "কোন কোন নির্দেশ দিয়ে টেবিলের তথ্য বদলানো যায়?"],
      a: ["`INSERT` adds new rows, `UPDATE` changes rows that exist, and `DELETE` removes rows. For `UPDATE` and `DELETE`, the `WHERE` part chooses the rows. If I forget it, the statement works on every row in the table.", "`INSERT` নতুন সারি যোগ করে, `UPDATE` আগের সারি বদলায়, আর `DELETE` সারি মুছে দেয়। `UPDATE` ও `DELETE`-এ কোন সারিগুলো নেওয়া হবে, তা ঠিক করে `WHERE`। সেটি লিখতে ভুলে গেলে নির্দেশটি টেবিলের সব সারিতে কাজ করে।"],
    },
    {
      q: ["How do you change data by hand without causing damage?", "হাতে তথ্য বদলানোর সময় ক্ষতি এড়াবেন কীভাবে?"],
      a: ["First I test the `WHERE` condition with a `SELECT`, so that I see which rows it finds. Then I write `BEGIN`, run the `UPDATE` or `DELETE`, and look at the result. If it is right, I write `COMMIT`. If not, `ROLLBACK` undoes it.", "আগে `SELECT` দিয়ে `WHERE`-এর শর্তটি পরীক্ষা করি, যাতে কোন সারিগুলো পাওয়া যাচ্ছে তা দেখা যায়। তারপর `BEGIN` লিখে `UPDATE` বা `DELETE` চালাই এবং ফল দেখি। সব ঠিক থাকলে `COMMIT` লিখি, না থাকলে `ROLLBACK` দিয়ে বাতিল করি।"],
    },
  ],
  "er-diagrams": [
    {
      q: ["What is an ER diagram, and why do we draw one first?", "ER Diagram কী, আর এটি আগে আঁকা হয় কেন?"],
      a: ["An ER diagram is a drawing of the tables and how they belong together. We draw it before we write SQL, because a mistake is easier to correct in a drawing than in a full database. In a sentence such as \"A member borrows a copy\", the nouns become tables and the verb becomes a line.", "ER Diagram হলো টেবিলগুলো ও তাদের সম্পর্কের একটি ছবি। SQL লেখার আগেই এটি আঁকা হয়, কারণ তথ্যে ভরা ডেটাবেসের চেয়ে ছবিতে ভুল ঠিক করা সহজ। \"একজন সদস্য একটি কপি ধার নেন\", এমন বাক্যের বিশেষ্যগুলো হয় টেবিল, আর ক্রিয়াটি হয় মাঝখানের দাগ।"],
    },
    {
      q: ["What is cardinality? Explain the three kinds with examples.", "Cardinality কী? তিন ধরনের উদাহরণসহ বলুন।"],
      a: ["Cardinality says how many rows can belong together. One-to-one is a loan and its fine, one-to-many is a book and its copies, and many-to-many is books and authors. For one-to-many, the foreign key is on the \"many\" side. Many-to-many needs a junction table.", "কয়টি সারি একে অন্যের সঙ্গে যুক্ত থাকতে পারে, Cardinality তা-ই বলে। One-to-One হলো একটি ধার ও তার জরিমানা, One-to-Many হলো একটি বই ও তার কপিগুলো, আর Many-to-Many হলো বই ও লেখক। One-to-Many হলে যে দিকে অনেকগুলো, Foreign Key থাকে সেই টেবিলে। Many-to-Many হলে মাঝখানে একটি Junction Table লাগে।"],
    },
  ],
  normalization: [
    {
      q: ["What is normalization, and why do we do it?", "Normalization কী, আর কেন করা হয়?"],
      a: ["Normalization means splitting tables until every fact is written in only one place. If a phone number stands on ten rows and I change only nine, the data disagrees with itself. It also prevents problems when we add or delete rows.", "Normalization মানে টেবিলগুলো এমনভাবে ভাগ করা, যাতে প্রতিটি তথ্য শুধু এক জায়গায় লেখা থাকে। একটি ফোন নম্বর দশটি সারিতে থাকলে আর আমি নয়টিতে বদলালে তথ্যে গরমিল হয়ে যায়। সারি যোগ করা ও মোছার সময়ের সমস্যাও এতে দূর হয়।"],
    },
    {
      q: ["Explain 1NF, 2NF and 3NF in simple words.", "1NF, 2NF ও 3NF সহজ ভাষায় বুঝিয়ে বলুন।"],
      a: ["1NF means one value in each cell, so no lists. 2NF means that nothing depends on only a part of the key. 3NF means that nothing depends on a column that isn't a key. A phone number depends on the member, so it belongs in `members` and not in `loans`.", "1NF মানে প্রতিটি ঘরে একটি মাত্র মান, কোনো তালিকা নয়। 2NF মানে কোনো তথ্য Key-এর শুধু একটি অংশের ওপর নির্ভর করবে না। 3NF মানে Key নয় এমন কলামের ওপর কোনো তথ্য নির্ভর করবে না। ফোন নম্বর নির্ভর করে সদস্যের ওপর, তাই সেটি `loans`-এ নয়, `members`-এ থাকবে।"],
    },
  ],
  "referential-integrity": [
    {
      q: ["What is referential integrity?", "Referential Integrity কী?"],
      a: ["It means that a foreign key always points to a row that really exists. PostgreSQL checks this when we add a row, and also when we delete a row that others point to. So nobody can save a loan for a member who isn't in `members`.", "এর মানে হলো, Foreign Key যে সারিকে নির্দেশ করে, সেটি সত্যিই আছে। নতুন সারি যোগ করার সময় PostgreSQL এটি যাচাই করে, আবার যে সারির ওপর অন্যরা নির্ভর করে আছে তা মোছার সময়ও করে। তাই `members`-এ নেই এমন কারও নামে ধার জমা করা যায় না।"],
    },
    {
      q: ["How do you choose between `CASCADE`, `SET NULL` and the default for `ON DELETE`?", "`ON DELETE`-এ `CASCADE`, `SET NULL` নাকি সাধারণ নিয়মটি, কীভাবে ঠিক করবেন?"],
      a: ["`CASCADE` fits parts that can't exist alone, such as the fine of a loan. `SET NULL` fits when the row should stay without the link, such as a task whose worker has left. For important history, such as loans, I keep the default, so PostgreSQL refuses the deletion.", "যে অংশ একা থাকতে পারে না, যেমন ধারের জরিমানা, তার জন্য `CASCADE`। সম্পর্ক না থাকলেও সারিটি রাখতে চাইলে `SET NULL`, যেমন কর্মী চলে গেলেও তাঁর কাজের তালিকা থেকে যায়। ধারের হিসাবের মতো দরকারি ইতিহাসের বেলায় সাধারণ নিয়মটিই রাখি, তখন PostgreSQL মুছতে দেয় না।"],
    },
  ],
  joins: [
    {
      q: ["What is a join, and why do we need it?", "Join কী, আর কেন দরকার হয়?"],
      a: ["A join puts rows from two tables next to each other in one result. We need it because each table holds only one kind of thing: names are in `members`, and dates are in `loans`. `ON` says which rows belong together, such as `loans.member_id = members.id`.", "Join দুটি টেবিলের সারি পাশাপাশি বসিয়ে একটি ফল দেয়। এটি দরকার, কারণ প্রতিটি টেবিলে শুধু এক ধরনের জিনিস থাকে: নাম থাকে `members`-এ, আর তারিখ থাকে `loans`-এ। কোন সারির সঙ্গে কোনটি মিলবে, তা বলে `ON`, যেমন `loans.member_id = members.id`।"],
    },
    {
      q: ["How do `INNER`, `LEFT`, `RIGHT` and `FULL JOIN` differ?", "`INNER`, `LEFT`, `RIGHT` ও `FULL JOIN`-এর মধ্যে তফাত কী?"],
      a: ["They differ in what happens to a row without a partner. `INNER JOIN` leaves it out. `LEFT JOIN` keeps every row of the left table, `RIGHT JOIN` every row of the right one, and `FULL JOIN` keeps every row of both. Where the partner is missing, its columns are `NULL`.", "তফাত হলো, যে সারির কোনো জোড়া নেই তার কী হবে। `INNER JOIN` সেটি বাদ দেয়। `LEFT JOIN` বাঁ দিকের টেবিলের সব সারি রাখে, `RIGHT JOIN` ডান দিকের সব সারি, আর `FULL JOIN` দুই টেবিলেরই সব সারি। জোড়া না থাকলে অন্য টেবিলের কলামগুলোতে `NULL` থাকে।"],
    },
  ],
  "group-by-having": [
    {
      q: ["What does `GROUP BY` do?", "`GROUP BY` কী করে?"],
      a: ["`GROUP BY` puts the rows with the same value into one group. An aggregate function such as `count` or `sum` then gives one result for each group. For example, `SELECT category, count(*) FROM books GROUP BY category` shows how many books each category has.", "যেসব সারিতে একই মান আছে, `GROUP BY` সেগুলোকে এক দলে রাখে। এরপর `count` বা `sum`-এর মতো Aggregate Function প্রতিটি দলের জন্য একটি করে ফল দেয়। যেমন `SELECT category, count(*) FROM books GROUP BY category` দেখায়, কোন বিভাগে কয়টি বই আছে।"],
    },
    {
      q: ["A book has two authors and three copies. Why can a query with both joins count six copies?", "একটি বইয়ের দুজন লেখক ও তিনটি কপি। দুটি তালিকাই Join করলে কপির সংখ্যা ছয় আসে কেন?"],
      a: ["The joins make one row for every pair of author and copy, and two times three is six. So `count(copies.id)` counts each copy twice. I count each list in its own subquery, and then the numbers are right.", "Join করলে লেখক ও কপির প্রতিটি জোড়ার জন্য একটি করে সারি হয়, আর দুই গুণ তিন হলো ছয়। তাই `count(copies.id)` প্রতিটি কপিকে দুইবার গোনে। আমি প্রতিটি তালিকা আলাদা Subquery-তে গুনি, তাহলে হিসাব ঠিক আসে।"],
    },
  ],
  "dates-and-times": [
    {
      q: ["Which types do you use for days, moments and lengths of time?", "দিন, মুহূর্ত ও সময়ের দৈর্ঘ্যের জন্য কোন কোন Type ব্যবহার করবেন?"],
      a: ["`date` is for a day, such as the due date of a book. `timestamptz` is for an exact moment, such as a payment. `interval` is a length of time, so `now() + interval '3 months'` is the same time of day three months later.", "`date` একটি দিনের জন্য, যেমন বই ফেরত দেওয়ার শেষ দিন। `timestamptz` একটি সুনির্দিষ্ট মুহূর্তের জন্য, যেমন টাকা দেওয়ার সময়। `interval` হলো সময়ের দৈর্ঘ্য, তাই `now() + interval '3 months'` মানে তিন মাস পরের একই সময়।"],
    },
    {
      q: ["What is the difference between `timestamp` and `timestamptz`?", "`timestamp` ও `timestamptz`-এর তফাত কী?"],
      a: ["`timestamptz` is one exact moment. PostgreSQL stores it in UTC and shows it in the time zone of the connection. `timestamp` keeps only a date and a clock time, and nobody knows whether that clock was in Dhaka or in London. For payments and logins, I use `timestamptz`.", "`timestamptz` একটি সুনির্দিষ্ট মুহূর্ত। PostgreSQL এটি UTC-তে জমা রাখে এবং সংযোগের Time Zone অনুযায়ী দেখায়। `timestamp` শুধু তারিখ ও ঘড়ির সময় রাখে, ঘড়িটি ঢাকার না লন্ডনের তা জানা যায় না। টাকা দেওয়া বা লগইনের সময়ের জন্য আমি `timestamptz` ব্যবহার করি।"],
    },
  ],
  "subqueries-and-ctes": [
    {
      q: ["What is a subquery, and where can you use one?", "Subquery কী, আর কোথায় ব্যবহার করা যায়?"],
      a: ["A subquery is a query inside another query. If it gives one value, I can use it after `=` or `<`. If it gives a list, I use it after `IN`. In `FROM`, it works like a table, and I give it a name.", "একটি Query-র ভেতরে লেখা আরেকটি Query-কে Subquery বলে। এটি একটি মান দিলে `=` বা `<`-এর পরে লেখা যায়। একটি তালিকা দিলে `IN`-এর পরে লিখি। আর `FROM`-এ লিখলে এটি টেবিলের মতো কাজ করে, তখন একটি নাম দিই।"],
    },
    {
      q: ["How does `NOT EXISTS` find the copies that nobody has borrowed now?", "এখন কারও কাছে নেই এমন কপিগুলো `NOT EXISTS` কীভাবে খুঁজে পায়?"],
      a: ["The subquery uses `copies.id` from the outer query, so it asks about each copy: is there a loan that hasn't been returned? `NOT EXISTS` keeps the copies for which it finds no such row. We call this a correlated subquery, because it depends on the outer row.", "Subquery-টি বাইরের Query-র `copies.id` ব্যবহার করে, তাই প্রতিটি কপির জন্য প্রশ্ন করে: ফেরত আসেনি এমন কোনো ধার কি আছে? যে কপির জন্য এমন সারি পাওয়া যায় না, `NOT EXISTS` সেটি রাখে। বাইরের সারির ওপর নির্ভর করে বলে একে Correlated Subquery বলা হয়।"],
    },
  ],
  "transactions-and-locks": [
    {
      q: ["What is a transaction? Give an example.", "Transaction কী? একটি উদাহরণ দিন।"],
      a: ["A transaction makes several statements one unit: either all of them count, or none does. When I send money, one account gets less and the other gets more. If the second step fails, `ROLLBACK` undoes the first one too, so no money is lost.", "Transaction কয়েকটি নির্দেশকে এক কাজে বেঁধে দেয়: হয় সবগুলো হবে, নয়তো একটিও না। টাকা পাঠালে এক হিসাবে টাকা কমে, আরেক হিসাবে বাড়ে। দ্বিতীয় ধাপে ত্রুটি হলে `ROLLBACK` প্রথমটিও বাতিল করে, তাই কোনো টাকা হারায় না।"],
    },
    {
      q: ["What do the four letters of ACID stand for?", "ACID-এর চারটি অক্ষর দিয়ে কী বোঝায়?"],
      a: ["Atomic means all or nothing. Consistent means that the rules of the database always hold. Isolated means that others don't see half-finished work. Durable means that a committed change survives, even if the server crashes a second later.", "Atomic মানে হয় সব হবে, নয়তো কিছুই না। Consistent মানে ডেটাবেসের নিয়মগুলো সব সময় মানা হবে। Isolated মানে অর্ধেক হওয়া কাজ অন্যরা দেখবে না। Durable মানে চূড়ান্ত হওয়া পরিবর্তন থেকে যাবে, এক সেকেন্ড পরে সার্ভার বন্ধ হয়ে গেলেও।"],
    },
  ],
  views: [
    {
      q: ["What is a view, and when would you create one?", "View কী, আর কখন তৈরি করবেন?"],
      a: ["A view is a query with a name, and we read it like a table. I create one when many places need the same query, or when someone may see only a part of the data. For example, `popular_books` shows how often each book was borrowed, but no member names.", "View হলো নাম দেওয়া একটি Query, যা টেবিলের মতো পড়া যায়। একই Query অনেক জায়গায় লাগলে, কিংবা কাউকে তথ্যের শুধু একটি অংশ দেখাতে চাইলে View তৈরি করি। যেমন `popular_books` দেখায় কোন বই কতবার ধার নেওয়া হয়েছে, কিন্তু কোনো সদস্যের নাম দেখায় না।"],
    },
    {
      q: ["What is the difference between a view and a materialized view?", "View ও Materialized View-এর তফাত কী?"],
      a: ["A view runs its query every time, so the data is always up to date. A materialized view stores the result, so reading it is fast, but the data gets old until I run `REFRESH MATERIALIZED VIEW`. It is good for a slow report that may show yesterday's numbers.", "View প্রতিবার তার Query চালায়, তাই তথ্য সব সময় হালনাগাদ থাকে। Materialized View ফল জমা রাখে, তাই দ্রুত পড়া যায়, কিন্তু `REFRESH MATERIALIZED VIEW` না চালানো পর্যন্ত তথ্য পুরোনো থাকে। যে ধীর প্রতিবেদনে গতকালের হিসাব দেখালেও চলে, তার জন্য এটি ভালো।"],
    },
  ],
  "functions-and-procedures": [
    {
      q: ["What is the difference between a function and a procedure?", "Function ও Procedure-এর তফাত কী?"],
      a: ["A function works out a value, and we use it inside a query, such as `SELECT late_fee(…)`. A procedure does a job, and we start it on its own with `CALL`. In the library, `close_for_holiday` moves the due dates, so it is a procedure.", "Function একটি মান বের করে, আর সেটি Query-র ভেতরে ব্যবহার করা হয়, যেমন `SELECT late_fee(…)`। Procedure একটি কাজ করে, আর সেটি আলাদাভাবে `CALL` দিয়ে চালানো হয়। গ্রন্থাগারে `close_for_holiday` বই ফেরতের তারিখ পিছিয়ে দেয়, তাই এটি একটি Procedure।"],
    },
    {
      q: ["Would you write all the logic of a program as database functions?", "প্রোগ্রামের সব নিয়ম কি ডেটাবেসের Function হিসেবে লিখবেন?"],
      a: ["No. Functions in the database are harder to test, to find and to change than normal code. I keep a rule there if it protects the data or if several programs share it, such as the late fee. Everything else stays in the program.", "না। সাধারণ কোডের তুলনায় ডেটাবেসের Function পরীক্ষা করা, খুঁজে পাওয়া ও বদলানো কঠিন। যে নিয়ম তথ্যকে রক্ষা করে বা কয়েকটি প্রোগ্রামে লাগে, যেমন দেরির টাকার হিসাব, সেটি ডেটাবেসে রাখি। বাকি সব প্রোগ্রামেই থাকে।"],
    },
  ],
  triggers: [
    {
      q: ["What is a trigger? Give an example.", "Trigger কী? একটি উদাহরণ দিন।"],
      a: ["A trigger runs a function by itself when rows in a table change. We choose which change starts it: `INSERT`, `UPDATE` or `DELETE`. In the library, a trigger saves a fine when a book comes back late, so it doesn't matter which program takes the book back.", "টেবিলের সারি বদলালে Trigger নিজে থেকেই একটি Function চালায়। কোন পরিবর্তনে চলবে, তা আমরা ঠিক করি: `INSERT`, `UPDATE` বা `DELETE`। গ্রন্থাগারে বই দেরিতে ফেরত এলে একটি Trigger জরিমানা জমা করে, তাই কোন প্রোগ্রাম বইটি ফেরত নিল তাতে কিছু যায় আসে না।"],
    },
    {
      q: ["What are `NEW` and `OLD` in a trigger function?", "Trigger-এর Function-এ `NEW` ও `OLD` কী?"],
      a: ["`NEW` is the row after the change, and `OLD` is the row before it. For an `INSERT` there is only a new row, and for a `DELETE` only an old one. If `OLD.returned_on` is `NULL` and `NEW.returned_on` has a date, the book has just come back.", "`NEW` হলো পরিবর্তনের পরের সারি, আর `OLD` আগের সারি। `INSERT`-এর বেলায় শুধু নতুন সারি থাকে, আর `DELETE`-এর বেলায় শুধু পুরোনোটি। যদি `OLD.returned_on` হয় `NULL` আর `NEW.returned_on`-এ একটি তারিখ থাকে, তাহলে বইটি এইমাত্র ফেরত এসেছে।"],
    },
  ],
  "indexes-and-explain": [
    {
      q: ["What is an index, and how does it make a search faster?", "Index কী, আর এতে খোঁজার গতি বাড়ে কীভাবে?"],
      a: ["An index is a second, sorted structure that leads straight to the right rows, like the index at the end of a book. Without one, PostgreSQL has to read the whole table to find a few rows. The usual kind is called a B-tree.", "Index হলো আলাদা করে সাজানো একটি তালিকা, যা সরাসরি ঠিক সারিগুলোর কাছে নিয়ে যায়, বইয়ের শেষের নির্ঘণ্টের মতো। এটি না থাকলে অল্প কয়েকটি সারি খুঁজতেও PostgreSQL-কে পুরো টেবিল পড়তে হয়। সাধারণত যে ধরনটি ব্যবহার হয়, তার নাম B-tree।"],
    },
    {
      q: ["Why don't we simply put an index on every column?", "সব কলামেই Index দিয়ে রাখি না কেন?"],
      a: ["Every index needs space, and each `INSERT` has to update it, so writing becomes slower. An index is worth it only if queries really search or join on that column. With `EXPLAIN ANALYZE`, I can see whether PostgreSQL uses it and how long the query takes.", "প্রতিটি Index জায়গা নেয়, আর প্রতিটি `INSERT`-এর সময় সেটি হালনাগাদ করতে হয়, তাই লেখার গতি কমে। কোনো কলাম দিয়ে সত্যিই খোঁজা বা Join করা হলে তবেই Index দেওয়া লাভজনক। PostgreSQL সেটি ব্যবহার করছে কি না এবং কত সময় লাগছে, তা `EXPLAIN ANALYZE` দিয়ে দেখে নিই।"],
    },
  ],
  "alter-table": [
    {
      q: ["What do we use `ALTER TABLE` for?", "`ALTER TABLE` কী কাজে লাগে?"],
      a: ["It changes the structure of a table and keeps the rows in it. We can add, rename or delete a column, change its type, and add or remove a constraint. For example, `ALTER TABLE books ADD COLUMN language text` adds a column for the language.", "এটি সারিগুলো রেখেই টেবিলের গঠন বদলায়। কলাম যোগ করা, নাম বদলানো বা মোছা যায়, কলামের ধরন বদলানো যায়, আবার Constraint যোগ করা বা সরানো যায়। যেমন `ALTER TABLE books ADD COLUMN language text` লিখলে ভাষার জন্য একটি কলাম যোগ হয়।"],
    },
    {
      q: ["You make three changes to a table, and the third one fails. How do you avoid a half-changed table?", "একটি টেবিলে তিনটি পরিবর্তন করছেন, তৃতীয়টিতে ত্রুটি হলো। টেবিল অর্ধেক বদলানো অবস্থায় থাকা কীভাবে এড়াবেন?"],
      a: ["I put all three into one transaction, with `BEGIN` at the start and `COMMIT` at the end. In PostgreSQL, `ALTER TABLE` can be undone like other changes. So if the third step fails, `ROLLBACK` takes back the first two as well.", "তিনটিকেই এক Transaction-এ রাখি, শুরুতে `BEGIN` আর শেষে `COMMIT`। PostgreSQL-এ অন্য পরিবর্তনের মতো `ALTER TABLE`-ও বাতিল করা যায়। তাই তৃতীয় ধাপে ত্রুটি হলে `ROLLBACK` প্রথম দুটিও ফিরিয়ে নেয়।"],
    },
  ],
  "roles-and-privileges": [
    {
      q: ["What is a role, and what do `GRANT` and `REVOKE` do?", "Role কী, আর `GRANT` ও `REVOKE` কী করে?"],
      a: ["A role is a user or a group of users. `GRANT` gives it a right, which is called a privilege, and `REVOKE` takes that right back. For example, `GRANT SELECT ON books TO library_desk` lets the desk read the books, but not change them.", "Role মানে একজন ব্যবহারকারী বা ব্যবহারকারীদের একটি দল। `GRANT` তাকে একটি অধিকার দেয়, যার নাম Privilege, আর `REVOKE` তা ফিরিয়ে নেয়। যেমন `GRANT SELECT ON books TO library_desk` লিখলে গ্রন্থাগারের কর্মী বই পড়ে দেখতে পারেন, কিন্তু বদলাতে পারেন না।"],
    },
    {
      q: ["How would you let a report program work without showing it any phone numbers?", "কোনো ফোন নম্বর না দেখিয়ে প্রতিবেদনের প্রোগ্রামকে কীভাবে কাজ করতে দেবেন?"],
      a: ["I create a view without names and phone numbers, such as `popular_books`. The program gets its own role, and this role gets only `SELECT` on that view. Even if someone steals its password, they can't read `members` or delete a loan.", "নাম ও ফোন নম্বর নেই এমন একটি View বানাব, যেমন `popular_books`। প্রোগ্রামের জন্য আলাদা একটি Role থাকবে, আর সেই Role পাবে শুধু ওই View-তে `SELECT`-এর অধিকার। পাসওয়ার্ড চুরি গেলেও তখন কেউ `members` পড়তে বা ধারের হিসাব মুছতে পারবে না।"],
    },
  ],
  "pools-and-safe-queries": [
    {
      q: ["What is a connection pool, and why do we use one?", "Connection Pool কী, আর কেন ব্যবহার করি?"],
      a: ["A pool keeps a few connections open and lends them out: a query takes one, uses it and gives it back. Opening a connection takes time, and a server allows only a limited number, 100 by default. So a program creates one pool when it starts and uses it everywhere.", "Pool কয়েকটি সংযোগ খুলে রেখে সেগুলো ধার দেয়। একটি Query একটি সংযোগ নেয়, কাজ শেষে ফেরত দেয়। সংযোগ খুলতে সময় লাগে, আর একটি সার্ভার সীমিত সংখ্যক সংযোগ নেয়, সাধারণত ১০০টি। তাই প্রোগ্রাম চালু হওয়ার সময় একটিই Pool তৈরি হয়, আর সব জায়গায় সেটিই ব্যবহার করা হয়।"],
    },
    {
      q: ["What is SQL injection? How can it happen?", "SQL Injection কী? এটি কীভাবে ঘটে?"],
      a: ["A visitor types a piece of SQL into a form, and a careless program glues that text into its query. With `' OR true --` in the name field, a search could suddenly show every member. If I write `$1` and send the value separately, PostgreSQL reads it only as text.", "কেউ ফর্মের ঘরে SQL-এর একটি টুকরো লিখে দেয়, আর অসতর্ক প্রোগ্রাম সেটি সরাসরি নিজের Query-তে জুড়ে দেয়। নামের ঘরে `' OR true --` লিখলে খোঁজার ফলে হঠাৎ সব সদস্যের তথ্য চলে আসতে পারে। `$1` লিখে মানটি আলাদা করে পাঠালে PostgreSQL সেটিকে শুধু লেখা হিসেবেই পড়ে।"],
    },
  ],
  "window-functions": [
    {
      q: ["What is the difference between `GROUP BY` and a window function?", "`GROUP BY` ও Window Function-এর পার্থক্য কী?"],
      a: ["`GROUP BY` gives one row for each group, so the single rows are gone. A window function also calculates over a group, but every row stays. With `count(*) OVER (PARTITION BY category)`, I still see each book, and next to it the number of books in its category. I use window functions for rankings, running totals and comparisons with the row before.", "`GROUP BY` প্রতিটি দলের জন্য একটি সারি দেয়, আলাদা সারিগুলো আর থাকে না। Window Function-ও দল ধরে হিসাব করে, কিন্তু প্রতিটি সারি থেকে যায়। `count(*) OVER (PARTITION BY category)` লিখলে প্রতিটি বইও দেখি, পাশে দেখি তার বিভাগে মোট কয়টি বই। স্থান বের করা, জমতে থাকা যোগফল ও আগের সারির সঙ্গে তুলনার কাজে এটি ব্যবহার করি।"],
    },
    {
      q: ["How do you find the latest loan of each member?", "প্রতিটি সদস্যের সবশেষ ধারটি কীভাবে বের করবেন?"],
      a: ["I number the loans of each member, the newest first: `row_number() OVER (PARTITION BY member_id ORDER BY borrowed_on DESC)`. Then I keep only the rows with the number 1. This isn't possible in the same `WHERE`, because window functions are calculated after it. So I put the numbered query into a `WITH` and filter in the query outside.", "প্রতিটি সদস্যের ধারগুলোতে নম্বর দিই, নতুনটি সবার আগে: `row_number() OVER (PARTITION BY member_id ORDER BY borrowed_on DESC)`। তারপর শুধু ১ নম্বর সারিগুলো রাখি। একই Query-র `WHERE`-এ এটি করা যায় না, কারণ Window Function-এর হিসাব হয় তার পরে। তাই নম্বর দেওয়া Query-টি `WITH`-এর ভেতরে রেখে বাইরের Query-তে বাছাই করি।"],
    },
  ],
  "recursive-queries": [
    {
      q: ["How does `WITH RECURSIVE` work?", "`WITH RECURSIVE` কীভাবে কাজ করে?"],
      a: ["It has two parts with `UNION ALL` between them. The first part gives the rows to begin with, such as the categories at the top. The second part refers to the query's own name and joins the rows of the last round with their children. PostgreSQL repeats it until a round finds nothing. In the end, all rounds together are the result.", "এর দুটি ভাগ আছে, মাঝখানে থাকে `UNION ALL`। প্রথম ভাগ শুরুর সারিগুলো দেয়, যেমন সবচেয়ে ওপরের বিভাগগুলো। দ্বিতীয় ভাগ Query-র নিজের নামটি ব্যবহার করে আগের বারে পাওয়া সারিগুলোর সঙ্গে তাদের নিচের সারিগুলো জোড়ে। কোনো বার কিছু না পাওয়া পর্যন্ত PostgreSQL এটি চালিয়ে যায়। সব বারের সারি মিলেই চূড়ান্ত ফল।"],
    },
    {
      q: ["What can make a recursive query endless, and what do you do about it?", "Recursive Query কেন কখনো শেষ না-ও হতে পারে, আর তখন কী করবেন?"],
      a: ["A circle in the data: a category that lies inside its own child. The query then walks round and round. In PostgreSQL, I add `CYCLE id SET is_circle USING path`, which notices an id that it has seen before and stops there. I also check in the program that nobody can move a category into one of its own children.", "তথ্যে চক্র থাকলে, অর্থাৎ কোনো বিভাগ যদি তার নিজেরই ভেতরের বিভাগের মধ্যে রাখা থাকে। তখন Query শুধু ঘুরতেই থাকে। PostgreSQL-এ আমি `CYCLE id SET is_circle USING path` যোগ করি। আগে দেখা কোনো `id` আবার এলে সেটি তা ধরে ফেলে এবং সেখানেই থামে। কেউ যেন কোনো বিভাগকে তার নিজের ভেতরের বিভাগে সরাতে না পারে, প্রোগ্রামেও তা যাচাই করি।"],
    },
  ],
  jsonb: [
    {
      q: ["When do you use a `jsonb` column, and when normal columns?", "কখন `jsonb` কলাম ব্যবহার করবেন, আর কখন সাধারণ কলাম?"],
      a: ["Normal columns are my first choice, because they have types, constraints and foreign keys. I use `jsonb` when the facts differ from row to row. In a shop, a saree has a length and a phone has a battery. A column for each of these would be empty almost everywhere. Answers from another company's API are also a good case.", "প্রথম পছন্দ সাধারণ কলাম, কারণ সেখানে ধরন, Constraint ও Foreign Key আছে। একেক সারির তথ্য একেক রকম হলে `jsonb` নিই। যেমন দোকানে শাড়ির থাকে দৈর্ঘ্য, আর ফোনের থাকে ব্যাটারি। প্রতিটির জন্য আলাদা কলাম করলে প্রায় সব জায়গায় তা ফাঁকা থাকত। অন্য প্রতিষ্ঠানের API থেকে আসা উত্তর রাখতেও এটি ভালো।"],
    },
    {
      q: ["What is a GIN index, and how is it different from a B-tree?", "GIN Index কী, আর B-tree থেকে এটি কীভাবে আলাদা?"],
      a: ["A B-tree has one entry for each row and is sorted, so it is good for equal, smaller and larger. A GIN index has an entry for each part inside a value, such as every key of a JSON or every word of a text, with a list of the rows where it occurs. It suits `@>` and full-text search. Changes cost more than with a B-tree.", "B-tree-তে প্রতিটি সারির জন্য একটি তথ্য থাকে এবং সব সাজানো থাকে, তাই সমান, ছোট বা বড় খুঁজতে এটি ভালো। GIN Index তথ্য রাখে মানের ভেতরের প্রতিটি অংশের জন্য, যেমন JSON-এর প্রতিটি Key বা লেখার প্রতিটি শব্দ, সঙ্গে থাকে সারিগুলোর তালিকা। `@>` ও Full-Text Search-এর জন্য এটি মানানসই। তবে তথ্য বদলালে B-tree-র চেয়ে খরচ বেশি।"],
    },
  ],
  "full-text-search": [
    {
      q: ["Why isn't `ILIKE '%word%'` enough for searching long texts?", "লম্বা লেখায় খোঁজার জন্য `ILIKE '%word%'` যথেষ্ট নয় কেন?"],
      a: ["It only compares letters. A search for \"boats\" doesn't find \"boat\", and a search for \"art\" also finds \"start\". It can't use a normal index either, and it doesn't know which result is best. Full-text search compares words in their basic form, uses a GIN index, and sorts the results with `ts_rank`.", "এটি শুধু অক্ষর মেলায়। \"boats\" খুঁজলে \"boat\" পাওয়া যায় না, আবার \"art\" খুঁজলে \"start\"-ও চলে আসে। সাধারণ Index-ও এটি ব্যবহার করতে পারে না, আর কোন ফলটি সবচেয়ে ভালো তা-ও বলতে পারে না। Full-Text Search শব্দের মূল রূপ মেলায়, GIN Index ব্যবহার করে, আর `ts_rank` দিয়ে ফলগুলো সাজায়।"],
    },
    {
      q: ["What are a `tsvector` and a `tsquery`?", "`tsvector` ও `tsquery` কী?"],
      a: ["A `tsvector` is the text, prepared for searching: the basic form of each word and its places, without words like \"the\". A `tsquery` is what I look for, for example `river & !boat`. The operator `@@` tells me whether they match. For text from visitors I use `websearch_to_tsquery`, because `to_tsquery` gives a syntax error for two plain words.", "`tsvector` হলো খোঁজার জন্য তৈরি করা লেখা: প্রতিটি শব্দের মূল রূপ ও তার অবস্থান, \"the\"-এর মতো শব্দ বাদে। `tsquery` হলো যা খুঁজছি, যেমন `river & !boat`। দুটি মেলে কি না তা জানায় `@@`। ব্যবহারকারীর লেখার জন্য `websearch_to_tsquery` নিই, কারণ পাশাপাশি দুটি সাধারণ শব্দ পেলে `to_tsquery` ত্রুটি দেয়।"],
    },
  ],
  "isolation-levels": [
    {
      q: ["What is MVCC?", "MVCC কী?"],
      a: ["It stands for multi-version concurrency control. PostgreSQL doesn't overwrite a row when I change it. It writes a new version and keeps the old one for transactions that still need it. So readers don't wait for writers, and writers don't wait for readers. The price is old versions that nobody needs any more. `VACUUM` cleans them up, usually by itself.", "পুরো নাম Multi-Version Concurrency Control। কোনো সারি বদলালে PostgreSQL সেটির ওপর লেখে না। নতুন একটি সংস্করণ লেখে, আর যে Transaction-এর এখনো দরকার তার জন্য পুরোনোটি রেখে দেয়। তাই যে পড়ে আর যে লেখে, কেউ কারও জন্য অপেক্ষা করে না। এর খরচ হলো জমে থাকা পুরোনো সংস্করণ। `VACUUM` সেগুলো পরিষ্কার করে, সাধারণত নিজে থেকেই।"],
    },
    {
      q: ["What does Serializable prevent that Repeatable Read allows?", "Repeatable Read যা হতে দেয়, Serializable তার মধ্যে কোনটি আটকায়?"],
      a: ["Two transactions that read the same rows, but change different ones. For example, two doctors are on duty and one must stay. Both check, both see the other one, and both sign off. Each step was correct, but together they broke the rule. This is called write skew. Serializable stops one of the two with error `40001`, and my program runs it again.", "দুটি Transaction যখন একই সারিগুলো পড়ে, কিন্তু বদলায় আলাদা সারি। যেমন দুজন ডাক্তার দায়িত্বে আছেন, একজনকে থাকতেই হবে। দুজনেই দেখলেন অন্যজন আছেন, আর দুজনেই ছুটি নিলেন। আলাদাভাবে দুটিই ঠিক ছিল, কিন্তু একসঙ্গে নিয়মটি ভেঙে গেল। একে বলে Write Skew। Serializable একজনকে `40001` ত্রুটি দিয়ে থামায়, আর আমার প্রোগ্রাম সেটি আবার চালায়।"],
    },
  ],
  partitioning: [
    {
      q: ["What do you gain when you divide a large table into partitions?", "বড় একটি টেবিল Partition-এ ভাগ করলে কী লাভ হয়?"],
      a: ["Two things above all. If my query names the date, PostgreSQL reads only the partitions for that time and leaves out the rest. And I can remove an old year with one `DROP TABLE`, instead of a `DELETE` that runs for hours. Each partition also has its own smaller indexes. The program still works with one table and doesn't notice the difference.", "মূলত দুটি লাভ। Query-তে তারিখ থাকলে PostgreSQL শুধু সেই সময়ের Partition পড়ে, বাকিগুলো বাদ দেয়। আর পুরোনো একটি বছর সরাতে একটি `DROP TABLE`-ই যথেষ্ট, কয়েক ঘণ্টার `DELETE` লাগে না। প্রতিটি Partition-এর Index-ও আলাদা এবং ছোট। প্রোগ্রাম কিন্তু আগের মতো একটি টেবিল নিয়েই কাজ করে, পার্থক্যটি টেরই পায় না।"],
    },
    {
      q: ["When would you not partition a table?", "কখন টেবিল Partition-এ ভাগ করবেন না?"],
      a: ["When a good index is enough, which is true for most tables. Partitions make work: I have to create new ones in time, and the primary key must contain the column that divides the table. If most queries don't use that column, PostgreSQL looks into every partition, and some queries even get slower. So I first look at the plan with `EXPLAIN`.", "যখন ভালো একটি Index-ই যথেষ্ট, আর বেশির ভাগ টেবিলের বেলায় তা-ই হয়। Partition রাখলে কাজ বাড়ে: সময়মতো নতুনগুলো তৈরি করতে হয়, আর যে কলাম দিয়ে ভাগ করা হয় সেটি Primary Key-তে রাখতে হয়। বেশির ভাগ Query-তে ওই কলাম না থাকলে PostgreSQL সব Partition-ই দেখে, কিছু Query উল্টো ধীরও হয়ে যায়। তাই আগে `EXPLAIN` দিয়ে দেখে নিই।"],
    },
  ],
};
