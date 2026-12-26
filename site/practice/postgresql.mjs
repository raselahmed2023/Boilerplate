export default {
  "relational-model": [
    {
      q: ["You run a `SELECT` without `ORDER BY`. In which order do the rows come?", "`ORDER BY` ছাড়া `SELECT` চালালেন। সারিগুলো কোন ক্রমে আসবে?"],
      a: [["In no guaranteed order", "কোনো নিশ্চিত ক্রম নেই"], ["By `id`", "`id` অনুযায়ী"], ["The newest first", "নতুনগুলো আগে"]],
      why: ["A table has no order. It may look sorted today and change tomorrow.", "টেবিলের কোনো ক্রম নেই। আজ সাজানো মনে হলেও কাল বদলে যেতে পারে।"],
    },
    {
      q: ["A table stores `id`, `title` and `category` for each of 8 books. What does the table have?", "একটি টেবিলে ৮টি বইয়ের প্রতিটির জন্য `id`, `title` ও `category` রাখা আছে। টেবিলটিতে কী আছে?"],
      a: [["8 rows and 3 columns", "৮টি সারি ও ৩টি কলাম"], ["3 rows and 8 columns", "৩টি সারি ও ৮টি কলাম"], ["8 tables and 3 rows", "৮টি টেবিল ও ৩টি সারি"]],
      why: ["Each book is one row, and each fact about it is one column.", "প্রতিটি বই একটি সারি, আর বইয়ের প্রতিটি তথ্য একটি কলাম।"],
    },
    {
      q: ["What is the difference between SQL and PostgreSQL?", "SQL ও PostgreSQL-এর তফাত কী?"],
      a: [["SQL is the language, PostgreSQL is the program", "SQL হলো ভাষা, PostgreSQL হলো প্রোগ্রাম"], ["SQL is the program, PostgreSQL is the language", "SQL হলো প্রোগ্রাম, PostgreSQL হলো ভাষা"], ["They are two names for the same program", "দুটি একই প্রোগ্রামের দুই নাম"]],
      why: ["You write SQL, and PostgreSQL decides how to find the answer.", "আপনি SQL লেখেন, আর উত্তরটি কীভাবে খুঁজতে হবে তা PostgreSQL ঠিক করে।"],
    },
  ],
  "postgresql-and-psql": [
    {
      q: ["In `psql` you press Enter, and the prompt changes to `-#` or `->`. What is missing?", "`psql`-এ Enter চাপলেন, আর Prompt হয়ে গেল `-#` বা `->`। কী বাকি আছে?"],
      a: [["A semicolon", "সেমিকোলন"], ["A password", "পাসওয়ার্ড"], ["A table", "টেবিল"]],
      why: ["`psql` runs nothing until it sees `;`.", "`;` না পাওয়া পর্যন্ত `psql` কিছুই চালায় না।"],
    },
    {
      q: ["In `psql`, you want to see the columns and rules of the table `loans`. What do you type?", "`psql`-এ `loans` টেবিলের কলাম ও নিয়মগুলো দেখতে চান। কী লিখবেন?"],
      a: ["`\\d loans`", "`\\l loans`", "`\\c loans`"],
      why: ["`\\d` describes one table. `\\l` lists databases, and `\\c` connects to one.", "`\\d` একটি টেবিলের বিবরণ দেখায়। `\\l` ডেটাবেসের তালিকা দেখায়, আর `\\c` একটি ডেটাবেসে যুক্ত হয়।"],
    },
    {
      q: ["PGlite runs inside Node.js. Why does a real product need a PostgreSQL server instead?", "PGlite চলে Node.js-এর ভেতরে। তাহলে সত্যিকারের পণ্যে PostgreSQL সার্ভার লাগে কেন?"],
      a: [["Several programs have to connect at once", "একই সময়ে অনেকগুলো প্রোগ্রামকে যুক্ত হতে হয়"], ["PGlite can't keep its data in a folder", "PGlite কোনো ফোল্ডারে তথ্য রাখতে পারে না"], ["PGlite understands a different language", "PGlite অন্য একটি ভাষা বোঝে"]],
      why: ["PGlite belongs to one program, which is fine for learning and tests. A server waits for many clients.", "PGlite থাকে একটি প্রোগ্রামের ভেতরে, শেখা ও পরীক্ষার জন্য তা যথেষ্ট। সার্ভার অনেক Client-এর জন্য অপেক্ষা করে।"],
    },
  ],
  "data-types": [
    {
      q: ["Which type fits a price with two decimals?", "দুই ঘর দশমিকসহ দামের জন্য কোন Type মানায়?"],
      a: ["`numeric(10, 2)`", "`real`", "`text`"],
      why: ["`real` is only approximate, so totals can be slightly wrong.", "`real` শুধু কাছাকাছি মান রাখে, তাই মোট হিসাবে সামান্য ভুল হতে পারে।"],
    },
    {
      q: ["You save the phone number `01000000004` in an `integer` column. What goes wrong?", "`01000000004` ফোন নম্বরটি `integer` কলামে রাখলেন। কী সমস্যা হবে?"],
      a: [["The zero at the front is lost", "শুরুর শূন্য হারিয়ে যাবে"], ["The last digits are rounded", "শেষের অঙ্কগুলো কাছাকাছি মানে বদলে যাবে"], ["It is stored as text anyway", "নম্বরটি তবু লেখা হিসেবেই থাকবে"]],
      why: ["A number has no zero at the front. Nobody adds up phone numbers, so use `text`.", "সংখ্যার শুরুতে শূন্য থাকে না। ফোন নম্বর কেউ যোগও করে না, তাই `text` ব্যবহার করুন।"],
    },
    {
      q: ["Why is a due date safer in a `date` column than in a `text` column?", "ফেরত দেওয়ার শেষ দিনটি `text`-এর চেয়ে `date` কলামে রাখা নিরাপদ কেন?"],
      a: [["PostgreSQL refuses a value such as `'soon'`", "`'soon'`-এর মতো মান PostgreSQL নেয় না"], ["PostgreSQL changes `'soon'` into today's date", "PostgreSQL `'soon'`-কে আজকের তারিখ বানিয়ে দেয়"], ["PostgreSQL can't sort a `text` column", "PostgreSQL `text` কলাম সাজাতে পারে না"]],
      why: ["Every value has to fit the type. A `text` column accepts anything.", "প্রতিটি মানকে কলামের ধরনের সঙ্গে মিলতে হয়। `text` কলাম যেকোনো কিছু নিয়ে নেয়।"],
    },
  ],
  constraints: [
    {
      q: ["A column has `CHECK (price > 0)` and nothing else. Which value gets in?", "একটি কলামে শুধু `CHECK (price > 0)` আছে। কোন মানটি ঢুকতে পারবে?"],
      a: ["`NULL`", "`0`", "`-5`"],
      why: ["`NULL > 0` is unknown, not false, and `CHECK` lets that pass. Add `NOT NULL`.", "`NULL > 0` মিথ্যা নয়, অজানা। `CHECK` তা ছেড়ে দেয়। সঙ্গে `NOT NULL` দিন।"],
    },
    {
      q: ["A column is `condition text NOT NULL DEFAULT 'good'`. You add a row and leave the column out. What happens?", "একটি কলাম হলো `condition text NOT NULL DEFAULT 'good'`। নতুন সারি যোগ করার সময় কলামটি বাদ দিলেন। কী হবে?"],
      a: [["The row is saved with `'good'`", "সারিটি `'good'` মানসহ জমা হবে"], ["The row is saved with `NULL`", "সারিটি `NULL` মানসহ জমা হবে"], ["The row is refused by `NOT NULL`", "`NOT NULL` সারিটি আটকে দেবে"]],
      why: ["`DEFAULT` fills in a value when you leave the column out, so `NOT NULL` is satisfied.", "কলাম বাদ দিলে `DEFAULT` একটি মান বসিয়ে দেয়, তাই `NOT NULL` নিয়মটিও মানা হয়।"],
    },
    {
      q: ["Your program already checks the data. Why add constraints too?", "আপনার প্রোগ্রাম তথ্য যাচাই করেই। তবু Constraint দেবেন কেন?"],
      a: [["They also work when a program has a bug", "প্রোগ্রামে ত্রুটি থাকলেও এগুলো কাজ করে"], ["They correct wrong values by themselves", "এগুলো ভুল মান নিজেই ঠিক করে দেয়"], ["They make the checks in the program faster", "এগুলো প্রোগ্রামের যাচাইয়ের গতি বাড়ায়"]],
      why: ["A constraint also stops a mistake made by hand. It refuses the row and never repairs it.", "কেউ হাতে ভুল করলেও Constraint তা আটকায়। এটি সারিটি ফিরিয়ে দেয়, নিজে ঠিক করে না।"],
    },
  ],
  keys: [
    {
      q: ["Why isn't a phone number a good primary key?", "ফোন নম্বর ভালো Primary Key নয় কেন?"],
      a: [["People change it", "মানুষ নম্বর বদলায়"], ["It is too long", "এটি বেশি লম্বা"], ["It can't be unique", "এটি আলাদা হতে পারে না"]],
      why: ["Then every row that points to it has to change too. Use an `id`, and make the number `UNIQUE`.", "তখন যেসব সারি এটিকে নির্দেশ করে, সেগুলোও বদলাতে হয়। `id` ব্যবহার করুন, আর নম্বরটি `UNIQUE` রাখুন।"],
    },
    {
      q: ["`book_authors` has `PRIMARY KEY (book_id, author_id)`. Which new row is refused?", "`book_authors`-এ আছে `PRIMARY KEY (book_id, author_id)`। কোন নতুন সারিটি নেওয়া হবে না?"],
      a: [["The same book with the same author", "একই বই, একই লেখক"], ["The same book with another author", "একই বই, অন্য লেখক"], ["Another book with the same author", "অন্য বই, একই লেখক"]],
      why: ["Only the pair must be unique. Each part alone may appear many times.", "শুধু জোড়াটি আলাদা হতে হয়। প্রতিটি অংশ আলাদাভাবে বহুবার থাকতে পারে।"],
    },
    {
      q: ["`id` finds exactly one row. Why is `id` together with `name` not a candidate key?", "`id` দিয়েই ঠিক একটি সারি পাওয়া যায়। তাহলে `id` ও `name` একসঙ্গে Candidate Key নয় কেন?"],
      a: [["`name` is extra, `id` alone is enough", "`name` বাড়তি, শুধু `id`-ই যথেষ্ট"], ["A key can never have two columns", "একটি Key-তে কখনো দুটি কলাম থাকে না"], ["Together they aren't unique any more", "একসঙ্গে নিলে এরা আর আলাদা থাকে না"]],
      why: ["Together they are a super key. A candidate key is a super key with nothing extra.", "একসঙ্গে এরা একটি Super Key। যে Super Key-তে বাড়তি কিছু নেই, সেটিই Candidate Key।"],
    },
  ],
  "select-and-filter": [
    {
      q: ["Which condition finds novels and poetry from before 1970?", "১৯৭০ সালের আগের উপন্যাস ও কবিতা কোন শর্তে পাবেন?"],
      a: ["`category IN ('Novel', 'Poetry') AND published_year < 1970`", "`category = 'Novel' OR category = 'Poetry' AND published_year < 1970`", "`category = 'Novel' AND 'Poetry' AND published_year < 1970`"],
      why: ["`AND` is stronger than `OR`, so the version with `OR` also finds new novels.", "`AND` হলো `OR`-এর চেয়ে শক্তিশালী, তাই `OR` দিয়ে লেখা শর্তে নতুন উপন্যাসও চলে আসে।"],
    },
    {
      q: ["Each page shows 10 books. Which part gives you page 3?", "প্রতি পৃষ্ঠায় ১০টি বই দেখানো হয়। তৃতীয় পৃষ্ঠা পেতে কী লিখবেন?"],
      a: ["`LIMIT 10 OFFSET 20`", "`LIMIT 10 OFFSET 30`", "`LIMIT 30 OFFSET 10`"],
      why: ["Pages 1 and 2 hold 20 books. Skip those, then take 10.", "প্রথম দুই পৃষ্ঠায় ২০টি বই থাকে। সেগুলো বাদ দিয়ে পরের ১০টি নিন।"],
    },
    {
      q: ["Which condition finds the title `The Pragmatic Programmer`?", "কোন শর্তটি `The Pragmatic Programmer` নামটি খুঁজে পাবে?"],
      a: ["`title ILIKE 'the%'`", "`title LIKE 'the%'`", "`title = 'the%'`"],
      why: ["For `LIKE`, `t` and `T` are different letters. `ILIKE` treats them as the same.", "`LIKE`-এর কাছে `t` ও `T` আলাদা অক্ষর। `ILIKE` এ দুটিতে তফাত করে না।"],
    },
  ],
  null: [
    {
      q: ["How do you find members without an email address?", "যাঁদের ইমেইল নেই, তাঁদের খুঁজবেন কীভাবে?"],
      a: ["`WHERE email IS NULL`", "`WHERE email = NULL`", "`WHERE email = ''`"],
      why: ["Any comparison with `NULL` is unknown, so `= NULL` never finds anything.", "`NULL`-এর সঙ্গে যেকোনো তুলনার ফল অজানা। তাই `= NULL` কখনো কিছু পায় না।"],
    },
    {
      q: ["Of 4 members, one has `rafi@example.com`, two have other addresses, and one has `NULL`. How many does `WHERE email <> 'rafi@example.com'` find?", "৪ জন সদস্যের একজনের ইমেইল `rafi@example.com`, দুজনের অন্য ঠিকানা, আর একজনের `NULL`। `WHERE email <> 'rafi@example.com'` কয়জনকে পাবে?"],
      a: [["2 members", "২ জনকে"], ["3 members", "৩ জনকে"], ["4 members", "৪ জনকে"]],
      why: ["Comparing `NULL` gives `NULL`, not true, so `WHERE` drops that member as well.", "`NULL`-এর সঙ্গে তুলনার ফল সত্য নয়, `NULL`। তাই `WHERE` সেই সদস্যকেও বাদ দেয়।"],
    },
    {
      q: ["Why does `WHERE id NOT IN (1, 2, NULL)` never find a row?", "`WHERE id NOT IN (1, 2, NULL)` কখনো কোনো সারি পায় না কেন?"],
      a: [["Nobody can say that an `id` differs from an unknown value", "কোনো `id` অজানা মান থেকে আলাদা কি না, তা বলা যায় না"], ["`NOT IN` accepts only two values, so the third one is an error", "`NOT IN` শুধু দুটি মান নেয়, তাই তৃতীয়টি একটি ত্রুটি"], ["`NULL` counts as zero here, and every `id` is larger than zero", "এখানে `NULL` মানে শূন্য, আর সব `id` শূন্যের চেয়ে বড়"]],
      why: ["The answer is never true while the list has a `NULL`. For a list from a query, use `NOT EXISTS`.", "তালিকায় `NULL` থাকলে উত্তর কখনো সত্য হয় না। তালিকা Query থেকে এলে `NOT EXISTS` ব্যবহার করুন।"],
    },
  ],
  "insert-update-delete": [
    {
      q: ["What does `DELETE FROM loans;` do?", "`DELETE FROM loans;` কী করে?"],
      a: [["Deletes every loan", "সব ধারের হিসাব মুছে ফেলে"], ["Deletes the last loan", "শেষ হিসাবটি মোছে"], ["Nothing without `WHERE`", "`WHERE` ছাড়া কিছুই করে না"]],
      why: ["Without `WHERE`, it means all rows. Try the condition with `SELECT` first.", "`WHERE` না থাকলে সব সারি বোঝায়। আগে `SELECT` দিয়ে শর্তটি দেখে নিন।"],
    },
    {
      q: ["A member with this phone number exists already. What does `INSERT … ON CONFLICT (phone) DO UPDATE SET email = EXCLUDED.email` do?", "এই ফোন নম্বরের সদস্য আগে থেকেই আছেন। `INSERT … ON CONFLICT (phone) DO UPDATE SET email = EXCLUDED.email` কী করবে?"],
      a: [["Changes the email of that member", "সেই সদস্যের ইমেইল বদলে দেবে"], ["Adds a second row with the same number", "একই নম্বরে দ্বিতীয় একটি সারি যোগ করবে"], ["Deletes the old row and adds a new one", "পুরোনো সারি মুছে নতুন একটি যোগ করবে"]],
      why: ["The row can't be added, so PostgreSQL changes the existing one. `EXCLUDED` holds the new values.", "সারিটি যোগ করা যায় না, তাই আগেরটিই বদলানো হয়। নতুন মানগুলো থাকে `EXCLUDED`-এ।"],
    },
    {
      q: ["You need the `id` of the row that you just added. What is the best way?", "এইমাত্র যোগ করা সারিটির `id` দরকার। সবচেয়ে ভালো উপায় কোনটি?"],
      a: [["Add `RETURNING id` to the `INSERT`", "`INSERT`-এর শেষে `RETURNING id` লেখা"], ["Run `SELECT max(id)` after the `INSERT`", "`INSERT`-এর পরে `SELECT max(id)` চালানো"], ["Run `SELECT count(*)` after the `INSERT`", "`INSERT`-এর পরে `SELECT count(*)` চালানো"]],
      why: ["`RETURNING` gives you your own row in the same step. A second query may find a row that someone else added.", "`RETURNING` একই ধাপে আপনার সারিটিই দেয়। আলাদা Query চালালে অন্য কারও যোগ করা সারি চলে আসতে পারে।"],
    },
  ],
  "er-diagrams": [
    {
      q: ["A book has several authors, and an author several books. How do you store that?", "একটি বইয়ের কয়েকজন লেখক, আবার একজন লেখকের কয়েকটি বই। এটি কীভাবে রাখবেন?"],
      a: [["With a third table between them", "মাঝখানে তৃতীয় একটি টেবিল দিয়ে"], ["With a list of names in `books`", "`books`-এ নামের তালিকা দিয়ে"], ["With `author_id` in `books`", "`books`-এ `author_id` দিয়ে"]],
      why: ["Many-to-many needs a junction table, here `book_authors`.", "Many-to-Many সম্পর্কে মাঝখানে একটি টেবিল লাগে, এখানে `book_authors`।"],
    },
    {
      q: ["What does the line `members ||--o{ loans` say?", "`members ||--o{ loans` লাইনটি কী বোঝায়?"],
      a: [["A member can have no loans or many", "একজন সদস্যের ধার শূন্য বা অনেক হতে পারে"], ["A loan can belong to many members", "একটি ধার অনেক সদস্যের হতে পারে"], ["A member always has at least one loan", "প্রত্যেক সদস্যের অন্তত একটি ধার থাকেই"]],
      why: ["`||` means exactly one, and `o{` means none or many.", "`||` মানে ঠিক একটি, আর `o{` মানে একটিও নয় বা অনেকগুলো।"],
    },
    {
      q: ["Why is `loan_id` the primary key of `fines`, and not only a foreign key?", "`fines`-এ `loan_id` শুধু Foreign Key নয়, Primary Key-ও কেন?"],
      a: [["So that a loan can't get two fines", "যাতে একটি ধারের দুটি জরিমানা না হয়"], ["So that every loan must have a fine", "যাতে প্রতিটি ধারের জরিমানা থাকতেই হয়"], ["So that a fine can have two loans", "যাতে একটি জরিমানার দুটি ধার থাকতে পারে"]],
      why: ["A primary key is unique, so each loan appears once at most. That makes it one-to-one.", "Primary Key আলাদা হতেই হয়, তাই প্রতিটি ধার বড়জোর একবার থাকে। এভাবেই সম্পর্কটি One-to-One হয়।"],
    },
  ],
  normalization: [
    {
      q: ["An order stores the price that the customer paid. Is that a copy to remove?", "অর্ডারে ক্রেতার দেওয়া দাম রাখা আছে। এটি কি বাদ দেওয়ার মতো বাড়তি কপি?"],
      a: [["No, it is a fact of its own", "না, এটি আলাদা একটি তথ্য"], ["Yes, the product has a price", "হ্যাঁ, পণ্যের তো দাম আছেই"], ["Yes, prices never change", "হ্যাঁ, দাম কখনো বদলায় না"]],
      why: ["It says what was paid on that day. Otherwise a new price would change old bills.", "এটি বলে সেদিন কত দেওয়া হয়েছিল। নইলে নতুন দামে পুরোনো বিলও বদলে যেত।"],
    },
    {
      q: ["The key is `slip` and `code` together, but `title` depends only on `code`. What do you do?", "Key হলো `slip` ও `code` একসঙ্গে, কিন্তু `title` নির্ভর করে শুধু `code`-এর ওপর। কী করবেন?"],
      a: [["Move `code` and `title` to a table of their own", "`code` ও `title` আলাদা একটি টেবিলে নেবেন"], ["Make `title` the third part of the key", "`title`-কে Key-এর তৃতীয় অংশ বানাবেন"], ["Write all titles of a `slip` into one cell", "এক `slip`-এর সব নাম একটি ঘরে লিখবেন"]],
      why: ["2NF says that nothing may depend on only a part of the key. Now each title is written once.", "2NF বলে, কোনো তথ্য Key-এর শুধু একটি অংশের ওপর নির্ভর করবে না। এখন প্রতিটি নাম একবারই লেখা থাকে।"],
    },
    {
      q: ["One big table holds the loans together with each member's phone number. You delete Mim's only loan. What else happens?", "একটি বড় টেবিলে ধারের সঙ্গে সদস্যের ফোন নম্বরও লেখা আছে। মিমের একমাত্র ধারটি মুছে দিলেন। আর কী হবে?"],
      a: [["Her phone number is lost as well", "তাঁর ফোন নম্বরও হারিয়ে যাবে"], ["Her phone number stays in the table", "তাঁর ফোন নম্বর টেবিলে থেকে যাবে"], ["PostgreSQL refuses to delete the row", "PostgreSQL সারিটি মুছতে দেবে না"]],
      why: ["The number was only in that row. With a `members` table, it has a place of its own.", "নম্বরটি শুধু ওই সারিতেই ছিল। `members` টেবিল থাকলে সেটির নিজের একটি জায়গা থাকে।"],
    },
  ],
  "referential-integrity": [
    {
      q: ["A member has loans, and you delete the member. What happens by default?", "একজন সদস্যের ধারের হিসাব আছে, আর আপনি সদস্যকে মুছতে চান। সাধারণভাবে কী হবে?"],
      a: [["PostgreSQL refuses", "PostgreSQL মুছতে দেবে না"], ["The loans are deleted too", "ধারের হিসাবও মুছে যাবে"], ["The loans keep an id that no longer exists", "হিসাবে এমন id থেকে যাবে, যা আর নেই"]],
      why: ["Only `ON DELETE CASCADE` would delete the loans as well.", "শুধু `ON DELETE CASCADE` থাকলে হিসাবও মুছে যেত।"],
    },
    {
      q: ["`fines.loan_id` has `ON DELETE CASCADE`. You delete a loan that has a fine. What happens?", "`fines.loan_id`-তে `ON DELETE CASCADE` আছে। জরিমানা আছে এমন একটি ধার মুছলেন। কী হবে?"],
      a: [["The fine is deleted with it", "জরিমানাটিও সঙ্গে মুছে যাবে"], ["The deletion is refused", "মোছার কাজটি আটকে যাবে"], ["The fine stays without a loan", "ধার ছাড়াই জরিমানাটি থেকে যাবে"]],
      why: ["`CASCADE` also deletes the rows that point to the deleted one.", "যে সারিটি মুছলেন, তার ওপর নির্ভরশীল সারিগুলোও `CASCADE` মুছে দেয়।"],
    },
    {
      q: ["Why shouldn't every foreign key have `ON DELETE CASCADE`?", "সব Foreign Key-তে `ON DELETE CASCADE` দেওয়া ঠিক নয় কেন?"],
      a: [["Deleting one book could wipe out its history", "একটি বই মুছলেই তার পুরো ইতিহাস মুছে যেতে পারে"], ["A table may use `CASCADE` only one time", "একটি টেবিলে `CASCADE` একবারই লেখা যায়"], ["The rows could then never be deleted", "সারিগুলো তখন আর কখনো মোছা যাবে না"]],
      why: ["It deletes without asking. Keep it for parts that can't exist alone, such as a fine.", "এটি কিছু না জিজ্ঞেস করেই মুছে দেয়। যে অংশ একা থাকতে পারে না, যেমন জরিমানা, শুধু সেখানে দিন।"],
    },
  ],
  joins: [
    {
      q: ["You want every member, also those who never borrowed a book. Which join fits?", "সব সদস্যকে চান, যাঁরা কখনো বই নেননি তাঁদেরও। কোন Join মানায়?"],
      a: ["`members LEFT JOIN loans`", "`members JOIN loans`", "`members CROSS JOIN loans`"],
      why: ["`LEFT JOIN` keeps every row of the left table, even without a partner.", "`LEFT JOIN` বাঁ দিকের টেবিলের সব সারি রাখে, জোড়া না থাকলেও।"],
    },
    {
      q: ["Rafi has no loans. What does he get in `members LEFT JOIN loans ON loans.member_id = members.id`?", "রাফির কোনো ধার নেই। `members LEFT JOIN loans ON loans.member_id = members.id`-এ তিনি কী পাবেন?"],
      a: [["One row, with `NULL` in the loan columns", "একটি সারি, যার ধারের কলামগুলোতে `NULL`"], ["No row, because he has no partner", "কোনো সারি নয়, কারণ তাঁর জোড়া নেই"], ["One row for every loan in the table", "টেবিলের প্রতিটি ধারের জন্য একটি করে সারি"]],
      why: ["`LEFT JOIN` keeps every member. Where the partner is missing, its columns are `NULL`.", "`LEFT JOIN` সব সদস্যকে রাখে। জোড়া না থাকলে অন্য টেবিলের কলামগুলোতে `NULL` থাকে।"],
    },
    {
      q: ["You join `members LEFT JOIN loans` and add `WHERE loans.returned_on > '2026-01-01'`. What goes wrong?", "`members LEFT JOIN loans` লিখে সঙ্গে `WHERE loans.returned_on > '2026-01-01'` দিলেন। সমস্যা কোথায়?"],
      a: [["Members without a loan disappear", "যাঁদের ধার নেই, তাঁরা বাদ পড়ে যান"], ["Members without a loan appear twice", "যাঁদের ধার নেই, তাঁরা দুইবার আসেন"], ["PostgreSQL refuses to run the query", "PostgreSQL এই Query চালায় না"]],
      why: ["Their `returned_on` is `NULL`, and `NULL` never passes a comparison. Put the condition into `ON`.", "তাঁদের `returned_on` হলো `NULL`, আর `NULL` কখনো তুলনায় উত্তীর্ণ হয় না। শর্তটি `ON`-এ লিখুন।"],
    },
  ],
  "group-by-having": [
    {
      q: ["You want categories with more than two books. Where does the condition go?", "দুইয়ের বেশি বই আছে এমন বিভাগ চান। শর্তটি কোথায় লিখবেন?"],
      a: ["`HAVING count(*) > 2`", "`WHERE count(*) > 2`", "`ORDER BY count(*) > 2`"],
      why: ["`WHERE` filters rows before counting. `HAVING` filters the groups after it.", "`WHERE` গোনার আগে সারি বাছে। `HAVING` গোনার পরে দল বাছে।"],
    },
    {
      q: ["There are 4 members, and one of them has no email. What do `count(*)` and `count(email)` give?", "৪ জন সদস্যের একজনের ইমেইল নেই। `count(*)` ও `count(email)` কত দেবে?"],
      a: [["4 and 3", "৪ ও ৩"], ["4 and 4", "৪ ও ৪"], ["3 and 3", "৩ ও ৩"]],
      why: ["`count(*)` counts rows. `count(email)` leaves out the rows where `email` is `NULL`.", "`count(*)` সব সারি গোনে। `email` যেখানে `NULL`, `count(email)` সেই সারি বাদ দেয়।"],
    },
    {
      q: ["You count the loans of each member. Why is `GROUP BY members.id` better than `GROUP BY members.name`?", "প্রত্যেক সদস্যের ধার গুনছেন। `GROUP BY members.name`-এর চেয়ে `GROUP BY members.id` ভালো কেন?"],
      a: [["Two members can have the same name", "দুজন সদস্যের নাম একই হতে পারে"], ["PostgreSQL can't group by a text column", "PostgreSQL লেখার কলাম দিয়ে দল করতে পারে না"], ["`count(*)` works only with a number", "`count(*)` শুধু সংখ্যার সঙ্গে কাজ করে"]],
      why: ["Grouped by name, two people would become one group with a wrong count.", "নাম দিয়ে দল করলে দুজন মানুষ এক দলে পড়ে যান, আর হিসাব ভুল হয়।"],
    },
  ],
  "dates-and-times": [
    {
      q: ["Which type fits the exact moment of a payment?", "টাকা দেওয়ার ঠিক মুহূর্তটি রাখতে কোন Type মানায়?"],
      a: ["`timestamptz`", "`date`", "`text`"],
      why: ["It stores one exact moment and shows it in the time zone of your connection.", "এটি নির্দিষ্ট মুহূর্তটি রাখে, আর আপনার সংযোগের Time Zone অনুযায়ী দেখায়।"],
    },
    {
      q: ["`due_on` is March 1 and `returned_on` is March 8, both of type `date`. What does `returned_on - due_on` give?", "`due_on` হলো ১ মার্চ আর `returned_on` ৮ মার্চ, দুটিরই ধরন `date`। `returned_on - due_on` কী দেবে?"],
      a: [["The number 7", "৭ সংখ্যাটি"], ["The date March 7", "৭ মার্চ তারিখটি"], ["An error message", "একটি ত্রুটির বার্তা"]],
      why: ["A date minus a date gives a number of days. That is how the late fee is worked out.", "এক তারিখ থেকে আরেক তারিখ বিয়োগ করলে দিনের সংখ্যা পাওয়া যায়। দেরির টাকার হিসাব এভাবেই হয়।"],
    },
    {
      q: ["In Dhaka it is May 2, 3 in the morning. The connection uses UTC. What is `CURRENT_DATE`?", "ঢাকায় এখন ২ মে, রাত ৩টা। সংযোগটি UTC অনুযায়ী চলে। `CURRENT_DATE` কত?"],
      a: [["May 1", "১ মে"], ["May 2", "২ মে"], ["May 3", "৩ মে"]],
      why: ["UTC is 6 hours behind Dhaka, so it is still May 1 there. Set the time zone of the connection.", "UTC ঢাকার চেয়ে ৬ ঘণ্টা পিছিয়ে, তাই সেখানে তখনো ১ মে। সংযোগের Time Zone ঠিক করে দিন।"],
    },
  ],
  "subqueries-and-ctes": [
    {
      q: ["A subquery after `=` gives two rows. What happens?", "`=`-এর পরের Subquery থেকে দুটি সারি এল। কী হবে?"],
      a: [["An error", "ত্রুটি"], ["The first row is used", "প্রথম সারিটি ব্যবহার হবে"], ["Both rows are compared", "দুটির সঙ্গেই তুলনা হবে"]],
      why: ["`=` needs one value. Use `IN` when there can be more.", "`=`-এর জন্য একটি মান দরকার। বেশি আসতে পারলে `IN` ব্যবহার করুন।"],
    },
    {
      q: ["What does `SELECT title FROM books WHERE published_year > (SELECT avg(published_year) FROM books)` find?", "`SELECT title FROM books WHERE published_year > (SELECT avg(published_year) FROM books)` কী খুঁজে দেয়?"],
      a: [["Books newer than the average year", "গড় সালের চেয়ে নতুন বইগুলো"], ["The average year of all the books", "সব বইয়ের গড় সাল"], ["Only the newest book of all", "শুধু সবচেয়ে নতুন বইটি"]],
      why: ["The subquery gives one value, the average. The outer query compares each book with it.", "Subquery একটি মান দেয়, অর্থাৎ গড়। বাইরের Query প্রতিটি বইকে তার সঙ্গে তুলনা করে।"],
    },
    {
      q: ["Why would you write a long query with `WITH`?", "লম্বা একটি Query-তে `WITH` ব্যবহার করবেন কেন?"],
      a: [["You can read it from top to bottom", "ওপর থেকে নিচে ধাপে ধাপে পড়া যায়"], ["It saves the result for the next query", "পরের Query-র জন্য ফল জমা থাকে"], ["It locks the tables while it runs", "চলার সময় টেবিলগুলোতে Lock পড়ে"]],
      why: ["`WITH` gives a subquery a name and puts it first. The name exists only in this one query.", "`WITH` একটি Subquery-র নাম দেয় এবং সেটি সবার আগে রাখে। নামটি শুধু এই একটি Query-তেই থাকে।"],
    },
  ],
  "transactions-and-locks": [
    {
      q: ["The connection is lost between `BEGIN` and `COMMIT`. What happens to the changes?", "`BEGIN` ও `COMMIT`-এর মাঝখানে সংযোগ কেটে গেল। পরিবর্তনগুলোর কী হবে?"],
      a: [["They are undone", "বাতিল হয়ে যাবে"], ["They are saved", "জমা হবে"], ["Half of them are saved", "অর্ধেক জমা হবে"]],
      why: ["Nothing is final until `COMMIT`. That is the A in ACID: all or nothing.", "`COMMIT`-এর আগে কিছুই চূড়ান্ত নয়। এটিই ACID-এর A: হয় সব, নয় কিছুই না।"],
    },
    {
      q: ["There are 2 fines. You run `BEGIN; DELETE FROM fines; ROLLBACK;`. How many are left?", "২টি জরিমানা আছে। আপনি `BEGIN; DELETE FROM fines; ROLLBACK;` চালালেন। কয়টি রইল?"],
      a: [["Both of them", "দুটিই"], ["One of them", "একটি"], ["None of them", "একটিও না"]],
      why: ["`ROLLBACK` undoes everything since `BEGIN`.", "`BEGIN`-এর পরের সবকিছু `ROLLBACK` বাতিল করে দেয়।"],
    },
    {
      q: ["Two desks run `SELECT … FOR UPDATE` on the same member's row at the same moment. What happens?", "দুজন কর্মী একই মুহূর্তে একই সদস্যের সারিতে `SELECT … FOR UPDATE` চালালেন। কী হবে?"],
      a: [["The second one waits for the first", "দ্বিতীয় জন প্রথম জনের জন্য অপেক্ষা করবেন"], ["Both go on without waiting", "কেউ অপেক্ষা না করে দুজনেই এগিয়ে যাবেন"], ["Both transactions are undone", "দুজনের Transaction-ই বাতিল হবে"]],
      why: ["The lock lasts until the first transaction ends. Only then does the second desk count the books.", "প্রথম Transaction শেষ না হওয়া পর্যন্ত Lock থাকে। তার পরেই দ্বিতীয় জন বই গুনতে পারেন।"],
    },
  ],
  views: [
    {
      q: ["What does an ordinary view store?", "সাধারণ View কী জমা রাখে?"],
      a: [["Only the query", "শুধু Query-টি"], ["A copy of the rows", "সারিগুলোর একটি কপি"], ["An index", "একটি Index"]],
      why: ["PostgreSQL runs the query each time. A materialized view stores the result.", "PostgreSQL প্রতিবার Query-টি চালায়। ফল জমা রাখে Materialized View।"],
    },
    {
      q: ["`popular_books` is an ordinary view. A book was borrowed a minute ago. What does the view show?", "`popular_books` একটি সাধারণ View। এক মিনিট আগে একটি বই ধার দেওয়া হলো। View-টি কী দেখাবে?"],
      a: [["The count with the new loan", "নতুন ধারসহ হিসাব"], ["The count from the day it was created", "View তৈরির দিনের হিসাব"], ["The old count until you refresh it", "হালনাগাদ না করা পর্যন্ত পুরোনো হিসাব"]],
      why: ["Its query runs each time you read it, so the answer is up to date.", "যতবার পড়বেন, ততবার এর Query চলে। তাই উত্তর হালনাগাদ থাকে।"],
    },
    {
      q: ["A slow query becomes an ordinary view. How fast is `SELECT * FROM` that view?", "ধীর একটি Query দিয়ে সাধারণ View বানালেন। সেই View-তে `SELECT * FROM` চালালে গতি কেমন হবে?"],
      a: [["As slow as the query itself", "মূল Query-র মতোই ধীর"], ["Fast after the first time", "প্রথমবারের পর থেকে দ্রুত"], ["Always as fast as a table", "সব সময় টেবিলের মতো দ্রুত"]],
      why: ["A view saves typing, not time. A `MATERIALIZED VIEW` stores the result.", "View লেখার পরিশ্রম কমায়, সময় নয়। ফল জমা রাখে `MATERIALIZED VIEW`।"],
    },
  ],
  "functions-and-procedures": [
    {
      q: ["How do you run a procedure?", "Procedure কীভাবে চালাবেন?"],
      a: ["`CALL close_for_holiday(…)`", "`SELECT close_for_holiday(…)`", "`RUN close_for_holiday(…)`"],
      why: ["A procedure does a job on its own. A function gives a value inside a query.", "Procedure আলাদাভাবে একটি কাজ করে। Function একটি Query-র ভেতরে মান দেয়।"],
    },
    {
      q: ["The late fee is `GREATEST(returned_on - due_on, 0) * 5`. A book comes back 2 days early. What is the fee?", "দেরির টাকা হলো `GREATEST(returned_on - due_on, 0) * 5`। একটি বই ২ দিন আগেই ফেরত এল। কত টাকা হবে?"],
      a: ["`0`", "`-10`", "`10`"],
      why: ["The difference is `-2`, and `GREATEST` takes the larger value, which is `0`.", "বিয়োগফল `-2`, আর `GREATEST` বড় মানটি নেয়, অর্থাৎ `0`।"],
    },
    {
      q: ["The trigger, the reports and the program all need the late fee. Why put it in one function?", "Trigger, প্রতিবেদন ও প্রোগ্রাম সবারই দেরির টাকার হিসাব লাগে। এটি একটি Function-এ রাখা ভালো কেন?"],
      a: [["A new price is changed in one place", "দাম বদলালে এক জায়গায় বদলালেই চলে"], ["Only a function can subtract dates", "শুধু Function-ই তারিখ বিয়োগ করতে পারে"], ["Only a function can be tested", "শুধু Function-ই পরীক্ষা করা যায়"]],
      why: ["If the rule is written three times, sooner or later the three disagree.", "একই নিয়ম তিন জায়গায় লেখা থাকলে একসময় তিনটিতে গরমিল হবেই।"],
    },
  ],
  triggers: [
    {
      q: ["A trigger should change a new row before it is saved. When does it run?", "জমা হওয়ার আগে নতুন সারি বদলাতে চান। Trigger কখন চলবে?"],
      a: ["`BEFORE INSERT`", "`AFTER INSERT`", "`BEFORE DELETE`"],
      why: ["`BEFORE` can still change `NEW`. `AFTER` is for work in other tables.", "`BEFORE` হলে `NEW` বদলানো যায়। `AFTER` হলো অন্য টেবিলে কাজের জন্য।"],
    },
    {
      q: ["A trigger has `WHEN (NEW.returned_on > NEW.due_on)`. A book comes back on time. Does its function run?", "একটি Trigger-এ আছে `WHEN (NEW.returned_on > NEW.due_on)`। বইটি সময়মতো ফেরত এল। Function-টি কি চলবে?"],
      a: [["No, the condition isn't true", "না, শর্তটি সত্য নয়"], ["Yes, every change starts it", "হ্যাঁ, যেকোনো পরিবর্তনেই চলে"], ["Yes, but only after a restart", "হ্যাঁ, তবে সার্ভার আবার চালু হলে"]],
      why: ["`WHEN` adds a condition. If it isn't true for a row, the function doesn't run.", "`WHEN` দিয়ে বাড়তি শর্ত দেওয়া হয়। কোনো সারির জন্য শর্ত সত্য না হলে Function চলে না।"],
    },
    {
      q: ["Why is it better to use only a few triggers?", "Trigger কম ব্যবহার করা ভালো কেন?"],
      a: [["You can't see them where you write the `UPDATE`", "যেখানে `UPDATE` লেখেন, সেখান থেকে এদের দেখা যায় না"], ["A table can have only one trigger for `UPDATE`", "একটি টেবিলে `UPDATE`-এর জন্য একটিই Trigger থাকতে পারে"], ["They save their changes outside the transaction", "এরা Transaction-এর বাইরে পরিবর্তন জমা করে"]],
      why: ["Hidden effects are hard to follow. For a rule about one row, a `CHECK` is simpler.", "লুকানো প্রভাব খুঁজে বের করা কঠিন। নিয়মটি একটি সারির হলে `CHECK` দেওয়াই সহজ।"],
    },
  ],
  "indexes-and-explain": [
    {
      q: ["Which column usually needs an index that you add yourself?", "সাধারণত কোন কলামে নিজে থেকে Index দিতে হয়?"],
      a: [["A foreign key", "Foreign Key"], ["The primary key", "Primary Key"], ["A `UNIQUE` column", "`UNIQUE` কলাম"]],
      why: ["PostgreSQL makes one for the other two, but not for foreign keys.", "বাকি দুটির জন্য PostgreSQL নিজেই বানায়, কিন্তু Foreign Key-র জন্য নয়।"],
    },
    {
      q: ["There is an index on `(member_id, borrowed_on)`. Which condition gains the most from it?", "`(member_id, borrowed_on)`-এর ওপর একটি Index আছে। কোন শর্তে এটি সবচেয়ে বেশি কাজে লাগবে?"],
      a: ["`WHERE member_id = 42`", "`WHERE borrowed_on = '2026-01-04'`", "`WHERE copy_id = 42`"],
      why: ["The index is sorted by its first column, so that one matters most.", "Index সাজানো থাকে প্রথম কলাম অনুযায়ী, তাই সেটিই সবচেয়ে গুরুত্বপূর্ণ।"],
    },
    {
      q: ["`books` has 8 rows, and `EXPLAIN` shows `Seq Scan`. What does that tell you?", "`books`-এ ৮টি সারি, আর `EXPLAIN` দেখাচ্ছে `Seq Scan`। এ থেকে কী বোঝা যায়?"],
      a: [["All is well, reading 8 rows is fast", "সব ঠিক আছে, ৮টি সারি পড়া দ্রুত"], ["An index is missing and must be added", "একটি Index নেই, সেটি দিতেই হবে"], ["The index is broken and must be rebuilt", "Index নষ্ট, আবার বানাতে হবে"]],
      why: ["`Seq Scan` means that the whole table is read. On a small table, that is the fastest way.", "`Seq Scan` মানে পুরো টেবিল পড়া। টেবিল ছোট হলে সেটিই সবচেয়ে দ্রুত উপায়।"],
    },
  ],
  "alter-table": [
    {
      q: ["You add a column with `ALTER TABLE`. What happens to the rows?", "`ALTER TABLE` দিয়ে একটি কলাম যোগ করলেন। সারিগুলোর কী হবে?"],
      a: [["They stay", "থেকে যাবে"], ["They are deleted", "মুছে যাবে"], ["They move to a new table", "নতুন টেবিলে চলে যাবে"]],
      why: ["`ALTER TABLE` changes the table and keeps its data. Write the change in a migration.", "`ALTER TABLE` টেবিল বদলায়, তথ্য রেখে দেয়। পরিবর্তনটি Migration-এ লিখে রাখুন।"],
    },
    {
      q: ["`books` has rows. You run `ALTER TABLE books ADD COLUMN language text NOT NULL;`. What happens?", "`books`-এ সারি আছে। আপনি `ALTER TABLE books ADD COLUMN language text NOT NULL;` চালালেন। কী হবে?"],
      a: [["PostgreSQL refuses to add it", "PostgreSQL কলামটি যোগ করবে না"], ["The old rows get an empty text", "পুরোনো সারিতে ফাঁকা লেখা বসবে"], ["The old rows are deleted", "পুরোনো সারিগুলো মুছে যাবে"]],
      why: ["The old rows would have no value, and that breaks `NOT NULL`. Add a `DEFAULT`.", "পুরোনো সারিতে কোনো মান থাকত না, আর তাতে `NOT NULL` ভাঙত। সঙ্গে `DEFAULT` দিন।"],
    },
    {
      q: ["Why do you write each `ALTER TABLE` in a migration file instead of typing it by hand?", "`ALTER TABLE` হাতে না লিখে Migration ফাইলে লিখে রাখা হয় কেন?"],
      a: [["Every database can get the same change", "সব ডেটাবেসে একই পরিবর্তন করা যায়"], ["PostgreSQL accepts it only from a file", "PostgreSQL শুধু ফাইল থেকেই এটি নেয়"], ["The rows are deleted if you type it", "হাতে লিখলে সারিগুলো মুছে যায়"]],
      why: ["The file is in Git, so everybody sees what changed and can run the same steps.", "ফাইলটি Git-এ থাকে। তাই কী বদলেছে তা সবাই দেখে, আর একই ধাপগুলো চালাতে পারে।"],
    },
  ],
  "roles-and-privileges": [
    {
      q: ["Which role should your program use?", "আপনার প্রোগ্রাম কোন Role ব্যবহার করবে?"],
      a: [["One with only the rights it needs", "যার শুধু দরকারি অধিকারগুলো আছে"], ["`postgres`, the superuser", "`postgres`, অর্থাৎ Superuser"], ["Any role, if the password is long", "পাসওয়ার্ড লম্বা হলে যেকোনোটি"]],
      why: ["One leaked password then does much less damage.", "তাহলে একটি পাসওয়ার্ড ফাঁস হলেও ক্ষতি অনেক কম হয়।"],
    },
    {
      q: ["The only `UPDATE` right of a role is `GRANT UPDATE (paid_at) ON fines`. What can it change?", "একটি Role-এর `UPDATE`-এর একমাত্র অধিকার `GRANT UPDATE (paid_at) ON fines`। এটি কী বদলাতে পারবে?"],
      a: [["When a fine was paid", "জরিমানা কখন দেওয়া হয়েছে"], ["How much a fine costs", "জরিমানা কত টাকা"], ["Which loan a fine is for", "জরিমানা কোন ধারের জন্য"]],
      why: ["The right covers only the column in brackets. `amount` and `loan_id` stay protected.", "অধিকারটি শুধু বন্ধনীর ভেতরের কলামের জন্য। `amount` ও `loan_id` সুরক্ষিত থাকে।"],
    },
    {
      q: ["You have just created a new role. What can it read in your tables?", "এইমাত্র নতুন একটি Role তৈরি করলেন। এটি আপনার টেবিলের কী পড়তে পারবে?"],
      a: [["Nothing, until you use `GRANT`", "`GRANT` না দেওয়া পর্যন্ত কিছুই না"], ["Everything, until you use `REVOKE`", "`REVOKE` না দেওয়া পর্যন্ত সবকিছু"], ["Everything except passwords", "পাসওয়ার্ড ছাড়া সবকিছু"]],
      why: ["A new role starts without rights to your tables. You hand out each one yourself.", "শুরুতে নতুন Role-এর আপনার টেবিলে কোনো অধিকার থাকে না। প্রতিটি অধিকার আপনাকেই দিতে হয়।"],
    },
  ],
  "pools-and-safe-queries": [
    {
      q: ["How do you safely search for a name that a visitor typed?", "দর্শকের লেখা নাম নিরাপদে খুঁজবেন কীভাবে?"],
      a: ["`query(\"… WHERE name = $1\", [name])`", "`query(\"… WHERE name = '\" + name + \"'\")`", "`` query(`… WHERE name = '${name}'`) ``"],
      why: ["With `$1`, the value travels separately and can never become a command.", "`$1` লিখলে মানটি আলাদাভাবে যায়, তাই কখনো কমান্ড হয়ে উঠতে পারে না।"],
    },
    {
      q: ["A pool has `max: 10`, and all 10 connections are busy. What happens to the next query?", "একটি Pool-এ `max: 10` দেওয়া, আর ১০টি সংযোগই ব্যস্ত। পরের Query-র কী হবে?"],
      a: [["It waits for a free connection", "খালি সংযোগের জন্য অপেক্ষা করবে"], ["It opens connection number 11", "১১ নম্বর সংযোগ খুলবে"], ["It ends another query early", "অন্য একটি Query মাঝপথে থামিয়ে দেবে"]],
      why: ["Each query gives its connection back when it has finished, and the next one takes it.", "প্রতিটি Query কাজ শেষ করে সংযোগটি ফেরত দেয়, তখন পরেরটি সেটি নেয়।"],
    },
    {
      q: ["Why doesn't `pool.query(\"BEGIN\")` protect the queries that follow?", "`pool.query(\"BEGIN\")` চালালে পরের Query-গুলো সুরক্ষিত হয় না কেন?"],
      a: [["They may run on another connection", "সেগুলো অন্য সংযোগে চলতে পারে"], ["A pool can run only one query", "একটি Pool একটিই Query চালাতে পারে"], ["`BEGIN` works only in `psql`", "`BEGIN` শুধু `psql`-এ কাজ করে"]],
      why: ["A transaction belongs to one connection. Take one with `pool.connect()` and use it for all the steps.", "একটি Transaction একটি সংযোগেরই অংশ। `pool.connect()` দিয়ে একটি সংযোগ নিন, আর সব ধাপ সেটি দিয়েই করুন।"],
    },
  ],
  "window-functions": [
    {
      q: ["The table `loans` has 8 rows. What does `SELECT count(*) OVER () FROM loans` give?", "`loans` টেবিলে ৮টি সারি আছে। `SELECT count(*) OVER () FROM loans` থেকে কী পাবেন?"],
      a: [["8 rows, each with the number 8", "৮টি সারি, প্রতিটিতে ৮"], ["1 row with the number 8", "১টি সারি, তাতে ৮"], ["8 rows with the numbers 1 to 8", "৮টি সারি, তাতে ১ থেকে ৮"]],
      why: ["`OVER` keeps every row. Without it, `count(*)` gives a single row.", "`OVER` থাকলে প্রতিটি সারিই থেকে যায়। না থাকলে `count(*)` একটিই সারি দেয়।"],
    },
    {
      q: ["Four books were borrowed 3, 1, 1 and 0 times. Which places does `rank() OVER (ORDER BY times DESC)` give?", "চারটি বই ধার নেওয়া হয়েছে ৩, ১, ১ ও ০ বার। `rank() OVER (ORDER BY times DESC)` কোন কোন স্থান দেবে?"],
      a: ["1, 2, 2, 4", "1, 2, 2, 3", "1, 2, 3, 4"],
      why: ["Equal rows share a place, and `rank` then leaves a gap. `dense_rank` gives 1, 2, 2, 3, and `row_number` gives 1, 2, 3, 4.", "সমান সারি একই স্থান পায়, আর `rank` তার পরের সংখ্যাটি বাদ দেয়। `dense_rank` দেয় 1, 2, 2, 3, আর `row_number` দেয় 1, 2, 3, 4।"],
    },
    {
      q: ["`SELECT * FROM loans WHERE row_number() OVER (ORDER BY borrowed_on) = 1;` Why is this an error?", "`SELECT * FROM loans WHERE row_number() OVER (ORDER BY borrowed_on) = 1;` লিখলে ত্রুটি হয় কেন?"],
      a: [["`WHERE` comes before window functions", "`WHERE`-এর কাজ হয় Window Function-এর আগে"], ["`row_number()` begins with 0, not with 1", "`row_number()` শুরু হয় ০ থেকে, ১ থেকে নয়"], ["`OVER` always needs `PARTITION BY`", "`OVER`-এ সব সময় `PARTITION BY` লাগে"]],
      why: ["The number doesn't exist yet when `WHERE` runs. Calculate it in a `WITH`, and filter in the query outside.", "`WHERE` চলার সময় সংখ্যাটি তৈরিই হয়নি। `WITH`-এর ভেতরে সেটি বের করুন, আর বাছাই করুন বাইরের Query-তে।"],
    },
  ],
  "recursive-queries": [
    {
      q: ["The second part of a `WITH RECURSIVE` query uses the query's own name. Which rows does it read there?", "`WITH RECURSIVE` Query-র দ্বিতীয় ভাগ নিজের নামটিই ব্যবহার করে। সেখানে কোন সারিগুলো পড়া হয়?"],
      a: [["Those from the last round", "আগের বারে পাওয়া সারিগুলো"], ["All rows of the table", "টেবিলের সব সারি"], ["Only the very first row", "শুধু একেবারে প্রথম সারিটি"]],
      why: ["Each round goes one level deeper. When a round finds nothing, the query is finished.", "প্রতিবার এক স্তর করে নিচে নামা হয়। কোনো বার কিছু না পেলে Query শেষ।"],
    },
    {
      q: ["`WITH RECURSIVE n AS (SELECT 1 AS x UNION ALL SELECT x + 1 FROM n WHERE x < 5) SELECT x FROM n;` What is the last number?", "`WITH RECURSIVE n AS (SELECT 1 AS x UNION ALL SELECT x + 1 FROM n WHERE x < 5) SELECT x FROM n;` শেষ সংখ্যাটি কত?"],
      a: ["5", "4", "6"],
      why: ["4 is still smaller than 5, so it makes one more row: 5. From 5, no new row comes.", "4 এখনো 5-এর চেয়ে ছোট, তাই আরেকটি সারি হয়: 5। এরপর 5 থেকে আর নতুন সারি আসে না।"],
    },
    {
      q: ["By mistake, section A is inside B, and B is inside A. What does a recursive query without `CYCLE` do?", "ভুল করে ক বিভাগ রাখা হয়েছে খ-এর ভেতরে, আর খ রাখা হয়েছে ক-এর ভেতরে। `CYCLE` ছাড়া Recursive Query কী করবে?"],
      a: [["It goes round and round without an end", "ঘুরতেই থাকবে, শেষ হবে না"], ["It leaves both sections out of the result", "দুটি বিভাগই ফলাফল থেকে বাদ দেবে"], ["It stops with an error after 100 rounds", "১০০ বার ঘুরে ত্রুটি দিয়ে থামবে"]],
      why: ["PostgreSQL has no limit of its own here. `CYCLE` notices a row that it has seen before.", "এখানে PostgreSQL-এর নিজের কোনো সীমা নেই। আগে দেখা সারি আবার এলে `CYCLE` তা ধরে ফেলে।"],
    },
  ],
  jsonb: [
    {
      q: ["`facts` is `{\"language\": \"Bangla\"}`. What exactly does `facts -> 'language'` give?", "`facts`-এ আছে `{\"language\": \"Bangla\"}`। `facts -> 'language'` হুবহু কী দেয়?"],
      a: ["`\"Bangla\"`", "`Bangla`", "`language`"],
      why: ["`->` gives JSON, and a text in JSON has quotes. `->>` gives the plain text.", "`->` দেয় JSON, আর JSON-এ লেখার চারপাশে উদ্ধৃতিচিহ্ন থাকে। সাধারণ লেখাটি দেয় `->>`।"],
    },
    {
      q: ["There is a GIN index on `facts`. Which condition can use it?", "`facts` কলামে একটি GIN Index আছে। কোন শর্তটি সেটি ব্যবহার করতে পারে?"],
      a: ["`facts @> '{\"language\": \"Urdu\"}'`", "`facts ->> 'language' = 'Urdu'`", "`facts::text ILIKE '%Urdu%'`"],
      why: ["The index knows keys and values, and `@>` and `?` ask for exactly these. The other two read every row.", "Index-টি Key ও মানগুলো চেনে, আর `@>` ও `?` ঠিক সেগুলোই খোঁজে। অন্য দুটি প্রতিটি সারি পড়ে।"],
    },
    {
      q: ["Every book has a category, and you often filter by it. Where should it be?", "প্রতিটি বইয়ের একটি বিভাগ আছে, আর সেটি দিয়ে প্রায়ই খুঁজতে হয়। তথ্যটি কোথায় রাখা উচিত?"],
      a: [["In a normal column", "সাধারণ একটি কলামে"], ["In the `jsonb` column", "`jsonb` কলামে"], ["In both of these columns", "দুই ধরনের কলামেই"]],
      why: ["A column has a type and can have constraints. JSON is for facts that only some rows have.", "কলামের একটি ধরন আছে, আর তাতে Constraint দেওয়া যায়। JSON হলো সেই তথ্যের জন্য, যা শুধু কিছু সারিতে আছে।"],
    },
  ],
  "full-text-search": [
    {
      q: ["A summary contains the word \"writes\". Which search finds it for the word \"writing\"?", "একটি সারসংক্ষেপে \"writes\" শব্দটি আছে। \"writing\" লিখে খুঁজলে কোনটি সেটি পাবে?"],
      a: [["Full-text search with `'english'`", "`'english'` দিয়ে Full-Text Search"], ["`body ILIKE '%writing%'`", "`body ILIKE '%writing%'`"], ["Full-text search with `'simple'`", "`'simple'` দিয়ে Full-Text Search"]],
      why: ["`'english'` turns both words into `write`. The other two compare them as they are.", "`'english'` দুটি শব্দকেই `write` বানিয়ে নেয়। অন্য দুটি শব্দগুলো যেমন আছে তেমনই মেলায়।"],
    },
    {
      q: ["Somebody types `river -boat`. What does `websearch_to_tsquery('english', 'river -boat')` look for?", "কেউ লিখলেন `river -boat`। `websearch_to_tsquery('english', 'river -boat')` কী খুঁজবে?"],
      a: [["Texts with \"river\", but without \"boat\"", "\"river\" আছে, কিন্তু \"boat\" নেই এমন লেখা"], ["Texts with \"river\" right before \"boat\"", "\"boat\"-এর ঠিক আগে \"river\" আছে এমন লেখা"], ["Texts with \"river\", \"boat\" or both", "\"river\", \"boat\" বা দুটিই আছে এমন লেখা"]],
      why: ["A minus excludes a word, as in a search engine. Quotes would keep words together.", "Search Engine-এর মতোই বিয়োগচিহ্ন দিলে শব্দটি বাদ যায়। শব্দ পাশাপাশি চাইলে উদ্ধৃতিচিহ্ন দিতে হয়।"],
    },
    {
      q: ["Your library has summaries in Bangla. Which configuration do you use for them?", "আপনার গ্রন্থাগারে বাংলায় লেখা সারসংক্ষেপ আছে। এগুলোর জন্য কোনটি ব্যবহার করবেন?"],
      a: ["`'simple'`", "`'english'`", "`'bangla'`"],
      why: ["PostgreSQL has no dictionary for Bangla. `'simple'` keeps each word as it is.", "বাংলার জন্য PostgreSQL-এ কোনো অভিধান নেই। `'simple'` প্রতিটি শব্দ যেমন আছে তেমনই রাখে।"],
    },
  ],
  "isolation-levels": [
    {
      q: ["With Read Committed, you count the loans twice in one transaction. In between, a colleague commits a new loan. What does the second count show?", "Read Committed স্তরে একই Transaction-এ দুবার ধার গুনলেন। মাঝখানে এক সহকর্মী নতুন একটি ধার চূড়ান্ত করলেন। দ্বিতীয়বার কী দেখবেন?"],
      a: [["One loan more than before", "আগের চেয়ে একটি বেশি"], ["The same number as before", "আগের সংখ্যাটিই"], ["The error `40001`", "`40001` ত্রুটি"]],
      why: ["Here each query sees what was committed before it began. With Repeatable Read, both counts would be the same.", "এই স্তরে প্রতিটি Query তার শুরুর আগে চূড়ান্ত হওয়া সবকিছু দেখে। Repeatable Read হলে দুবারই একই সংখ্যা আসত।"],
    },
    {
      q: ["Your Serializable transaction stops with the error `40001`. What does your program do?", "আপনার Serializable Transaction `40001` ত্রুটি দিয়ে থেমে গেল। প্রোগ্রাম কী করবে?"],
      a: [["It runs the whole transaction again", "পুরো Transaction আবার চালাবে"], ["It runs only the last query again", "শুধু শেষ Query-টি আবার চালাবে"], ["It runs only the `COMMIT` again", "শুধু `COMMIT` আবার চালাবে"]],
      why: ["Everything is undone, and what you read may be out of date. The next attempt usually works.", "সবকিছু বাতিল হয়ে গেছে, আর আগে পড়া তথ্যও পুরোনো হয়ে থাকতে পারে। পরের চেষ্টায় সাধারণত কাজ হয়।"],
    },
    {
      q: ["A colleague has changed a row, but hasn't committed yet. You read it with a normal `SELECT`. What happens?", "এক সহকর্মী একটি সারি বদলেছেন, কিন্তু এখনো `COMMIT` করেননি। আপনি সাধারণ `SELECT` দিয়ে সেটি পড়লেন। কী হবে?"],
      a: [["You get the old version at once", "সঙ্গে সঙ্গে পুরোনো সংস্করণ পাবেন"], ["You get the new version at once", "সঙ্গে সঙ্গে নতুন সংস্করণ পাবেন"], ["You wait for the `COMMIT`", "`COMMIT` পর্যন্ত অপেক্ষা করবেন"]],
      why: ["The `UPDATE` wrote a new version and left the old one in place. This is MVCC.", "`UPDATE` নতুন একটি সংস্করণ লিখেছে, পুরোনোটি আগের জায়গাতেই আছে। এটিই MVCC।"],
    },
  ],
  partitioning: [
    {
      q: ["`visits` has one partition for each year, divided by `visited_on`. Which condition lets PostgreSQL read only one of them?", "`visits` টেবিল `visited_on` ধরে বছর অনুযায়ী ভাগ করা। কোন শর্তে PostgreSQL একটি মাত্র Partition পড়বে?"],
      a: ["`WHERE visited_on = '2026-03-05'`", "`WHERE member_id = 42 AND id > 1000`", "`WHERE id BETWEEN 1 AND 1000`"],
      why: ["Only the date says which partition the rows are in. For the other two, any of them could hold a match.", "সারি কোন Partition-এ আছে, তা শুধু তারিখ থেকেই বোঝা যায়। অন্য দুটির বেলায় যেকোনোটিতে মিল থাকতে পারে।"],
    },
    {
      q: ["How do you remove all visits of 2024 most quickly?", "২০২৪ সালের সব উপস্থিতি সবচেয়ে দ্রুত মুছবেন কীভাবে?"],
      a: ["`DROP TABLE visits_2024;`", "`DELETE FROM visits_2024;`", "`TRUNCATE visits;`"],
      why: ["`DELETE` has to touch every row. `TRUNCATE visits` is quick, but it empties every year.", "`DELETE`-কে প্রতিটি সারি ধরতে হয়। `TRUNCATE visits` দ্রুত, কিন্তু তাতে সব বছরের তথ্যই মুছে যায়।"],
    },
    {
      q: ["There are partitions for 2024, 2025 and 2026, and no `DEFAULT`. What happens to an `INSERT` for 1 January 2027?", "২০২৪, ২০২৫ ও ২০২৬ সালের Partition আছে, `DEFAULT` নেই। ১ জানুয়ারি ২০২৭ তারিখের একটি `INSERT` দিলে কী হবে?"],
      a: [["It fails with an error", "ত্রুটি দিয়ে ব্যর্থ হবে"], ["It goes into the 2026 partition", "২০২৬-এর Partition-এ যাবে"], ["PostgreSQL adds a partition for 2027", "PostgreSQL ২০২৭-এর Partition বানিয়ে নেবে"]],
      why: ["PostgreSQL doesn't create partitions by itself. Prepare the next ones early.", "PostgreSQL নিজে থেকে Partition তৈরি করে না। পরেরগুলো আগেভাগেই তৈরি রাখুন।"],
    },
  ],
};
