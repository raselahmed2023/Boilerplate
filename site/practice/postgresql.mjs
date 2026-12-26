export default {
  "relational-model": {
    q: ["You run a `SELECT` without `ORDER BY`. In which order do the rows come?", "`ORDER BY` ছাড়া `SELECT` চালালেন। সারিগুলো কোন ক্রমে আসবে?"],
    a: [["In no guaranteed order", "কোনো নিশ্চিত ক্রম নেই"], ["By `id`", "`id` অনুযায়ী"], ["The newest first", "নতুনগুলো আগে"]],
    why: ["A table has no order. It may look sorted today and change tomorrow.", "টেবিলের কোনো ক্রম নেই। আজ সাজানো মনে হলেও কাল বদলে যেতে পারে।"],
  },
  "postgresql-and-psql": {
    q: ["In `psql` you press Enter, and the prompt changes to `-#`. What is missing?", "`psql`-এ Enter চাপলেন, আর Prompt হয়ে গেল `-#`। কী বাকি আছে?"],
    a: [["A semicolon", "সেমিকোলন"], ["A password", "পাসওয়ার্ড"], ["A table", "টেবিল"]],
    why: ["`psql` runs nothing until it sees `;`.", "`;` না পাওয়া পর্যন্ত `psql` কিছুই চালায় না।"],
  },
  "data-types": {
    q: ["Which type fits a price with two decimals?", "দুই ঘর দশমিকসহ দামের জন্য কোন Type মানায়?"],
    a: ["`numeric(10, 2)`", "`real`", "`text`"],
    why: ["`real` is only approximate, so totals can be slightly wrong.", "`real` শুধু কাছাকাছি মান রাখে, তাই মোট হিসাবে সামান্য ভুল হতে পারে।"],
  },
  constraints: {
    q: ["A column has `CHECK (price > 0)` and nothing else. Which value gets in?", "একটি কলামে শুধু `CHECK (price > 0)` আছে। কোন মানটি ঢুকতে পারবে?"],
    a: ["`NULL`", "`0`", "`-5`"],
    why: ["`NULL > 0` is unknown, not false, and `CHECK` lets that pass. Add `NOT NULL`.", "`NULL > 0` মিথ্যা নয়, অজানা। `CHECK` তা ছেড়ে দেয়। সঙ্গে `NOT NULL` দিন।"],
  },
  keys: {
    q: ["Why isn't a phone number a good primary key?", "ফোন নম্বর ভালো Primary Key নয় কেন?"],
    a: [["People change it", "মানুষ নম্বর বদলায়"], ["It is too long", "এটি বেশি লম্বা"], ["It can't be unique", "এটি আলাদা হতে পারে না"]],
    why: ["Then every row that points to it has to change too. Use an `id`, and make the number `UNIQUE`.", "তখন যেসব সারি এটিকে নির্দেশ করে, সেগুলোও বদলাতে হয়। `id` ব্যবহার করুন, আর নম্বরটি `UNIQUE` রাখুন।"],
  },
  "select-and-filter": {
    q: ["Which condition finds novels and poetry from before 1970?", "১৯৭০ সালের আগের উপন্যাস ও কবিতা কোন শর্তে পাবেন?"],
    a: ["`category IN ('Novel', 'Poetry') AND published_year < 1970`", "`category = 'Novel' OR category = 'Poetry' AND published_year < 1970`", "`category = 'Novel' AND 'Poetry' AND published_year < 1970`"],
    why: ["`AND` is stronger than `OR`, so the second one also finds new novels.", "`AND` হলো `OR`-এর চেয়ে শক্তিশালী, তাই দ্বিতীয়টিতে নতুন উপন্যাসও চলে আসে।"],
  },
  null: {
    q: ["How do you find members without an email address?", "যাঁদের ইমেইল নেই, তাঁদের খুঁজবেন কীভাবে?"],
    a: ["`WHERE email IS NULL`", "`WHERE email = NULL`", "`WHERE email = ''`"],
    why: ["Any comparison with `NULL` is unknown, so `= NULL` never finds anything.", "`NULL`-এর সঙ্গে যেকোনো তুলনার ফল অজানা। তাই `= NULL` কখনো কিছু পায় না।"],
  },
  "insert-update-delete": {
    q: ["What does `DELETE FROM loans;` do?", "`DELETE FROM loans;` কী করে?"],
    a: [["Deletes every loan", "সব ধারের হিসাব মুছে ফেলে"], ["Deletes the last loan", "শেষ হিসাবটি মোছে"], ["Nothing without `WHERE`", "`WHERE` ছাড়া কিছুই করে না"]],
    why: ["Without `WHERE`, it means all rows. Try the condition with `SELECT` first.", "`WHERE` না থাকলে সব সারি বোঝায়। আগে `SELECT` দিয়ে শর্তটি দেখে নিন।"],
  },
  "er-diagrams": {
    q: ["A book has several authors, and an author several books. How do you store that?", "একটি বইয়ের কয়েকজন লেখক, আবার একজন লেখকের কয়েকটি বই। এটি কীভাবে রাখবেন?"],
    a: [["With a third table between them", "মাঝখানে তৃতীয় একটি টেবিল দিয়ে"], ["With a list of names in `books`", "`books`-এ নামের তালিকা দিয়ে"], ["With `author_id` in `books`", "`books`-এ `author_id` দিয়ে"]],
    why: ["Many-to-many needs a junction table, here `book_authors`.", "Many-to-Many সম্পর্কে মাঝখানে একটি টেবিল লাগে, এখানে `book_authors`।"],
  },
  normalization: {
    q: ["An order stores the price that the customer paid. Is that a copy to remove?", "অর্ডারে ক্রেতার দেওয়া দাম রাখা আছে। এটি কি বাদ দেওয়ার মতো বাড়তি কপি?"],
    a: [["No, it is a fact of its own", "না, এটি আলাদা একটি তথ্য"], ["Yes, the product has a price", "হ্যাঁ, পণ্যের তো দাম আছেই"], ["Yes, prices never change", "হ্যাঁ, দাম কখনো বদলায় না"]],
    why: ["It says what was paid on that day. Otherwise a new price would change old bills.", "এটি বলে সেদিন কত দেওয়া হয়েছিল। নইলে নতুন দামে পুরোনো বিলও বদলে যেত।"],
  },
  "referential-integrity": {
    q: ["A member has loans, and you delete the member. What happens by default?", "একজন সদস্যের ধারের হিসাব আছে, আর আপনি সদস্যকে মুছতে চান। সাধারণভাবে কী হবে?"],
    a: [["PostgreSQL refuses", "PostgreSQL মুছতে দেবে না"], ["The loans are deleted too", "ধারের হিসাবও মুছে যাবে"], ["The loans keep an id that no longer exists", "হিসাবে এমন id থেকে যাবে, যা আর নেই"]],
    why: ["Only `ON DELETE CASCADE` would delete the loans as well.", "শুধু `ON DELETE CASCADE` থাকলে হিসাবও মুছে যেত।"],
  },
  joins: {
    q: ["You want every member, also those who never borrowed a book. Which join fits?", "সব সদস্যকে চান, যাঁরা কখনো বই নেননি তাঁদেরও। কোন Join মানায়?"],
    a: ["`members LEFT JOIN loans`", "`members JOIN loans`", "`members CROSS JOIN loans`"],
    why: ["`LEFT JOIN` keeps every row of the left table, even without a partner.", "`LEFT JOIN` বাঁ দিকের টেবিলের সব সারি রাখে, জোড়া না থাকলেও।"],
  },
  "group-by-having": {
    q: ["You want categories with more than two books. Where does the condition go?", "দুইয়ের বেশি বই আছে এমন বিভাগ চান। শর্তটি কোথায় লিখবেন?"],
    a: ["`HAVING count(*) > 2`", "`WHERE count(*) > 2`", "`ORDER BY count(*) > 2`"],
    why: ["`WHERE` filters rows before counting. `HAVING` filters the groups after it.", "`WHERE` গোনার আগে সারি বাছে। `HAVING` গোনার পরে দল বাছে।"],
  },
  "dates-and-times": {
    q: ["Which type fits the exact moment of a payment?", "টাকা দেওয়ার ঠিক মুহূর্তটি রাখতে কোন Type মানায়?"],
    a: ["`timestamptz`", "`date`", "`text`"],
    why: ["It stores one exact moment and shows it in the time zone of your connection.", "এটি নির্দিষ্ট মুহূর্তটি রাখে, আর আপনার সংযোগের Time Zone অনুযায়ী দেখায়।"],
  },
  "subqueries-and-ctes": {
    q: ["A subquery after `=` gives two rows. What happens?", "`=`-এর পরের Subquery থেকে দুটি সারি এল। কী হবে?"],
    a: [["An error", "ত্রুটি"], ["The first row is used", "প্রথম সারিটি ব্যবহার হবে"], ["Both rows are compared", "দুটির সঙ্গেই তুলনা হবে"]],
    why: ["`=` needs one value. Use `IN` when there can be more.", "`=`-এর জন্য একটি মান দরকার। বেশি আসতে পারলে `IN` ব্যবহার করুন।"],
  },
  "transactions-and-locks": {
    q: ["The connection is lost between `BEGIN` and `COMMIT`. What happens to the changes?", "`BEGIN` ও `COMMIT`-এর মাঝখানে সংযোগ কেটে গেল। পরিবর্তনগুলোর কী হবে?"],
    a: [["They are undone", "বাতিল হয়ে যাবে"], ["They are saved", "জমা হবে"], ["Half of them are saved", "অর্ধেক জমা হবে"]],
    why: ["Nothing is final until `COMMIT`. That is the A in ACID: all or nothing.", "`COMMIT`-এর আগে কিছুই চূড়ান্ত নয়। এটিই ACID-এর A: হয় সব, নয় কিছুই না।"],
  },
  views: {
    q: ["What does an ordinary view store?", "সাধারণ View কী জমা রাখে?"],
    a: [["Only the query", "শুধু Query-টি"], ["A copy of the rows", "সারিগুলোর একটি কপি"], ["An index", "একটি Index"]],
    why: ["PostgreSQL runs the query each time. A materialized view stores the result.", "PostgreSQL প্রতিবার Query-টি চালায়। ফল জমা রাখে Materialized View।"],
  },
  "functions-and-procedures": {
    q: ["How do you run a procedure?", "Procedure কীভাবে চালাবেন?"],
    a: ["`CALL close_for_holiday(…)`", "`SELECT close_for_holiday(…)`", "`RUN close_for_holiday(…)`"],
    why: ["A procedure does a job on its own. A function gives a value inside a query.", "Procedure আলাদাভাবে একটি কাজ করে। Function একটি Query-র ভেতরে মান দেয়।"],
  },
  triggers: {
    q: ["A trigger should change a new row before it is saved. When does it run?", "জমা হওয়ার আগে নতুন সারি বদলাতে চান। Trigger কখন চলবে?"],
    a: ["`BEFORE INSERT`", "`AFTER INSERT`", "`BEFORE DELETE`"],
    why: ["`BEFORE` can still change `NEW`. `AFTER` is for work in other tables.", "`BEFORE` হলে `NEW` বদলানো যায়। `AFTER` হলো অন্য টেবিলে কাজের জন্য।"],
  },
  "indexes-and-explain": {
    q: ["Which column usually needs an index that you add yourself?", "সাধারণত কোন কলামে নিজে থেকে Index দিতে হয়?"],
    a: [["A foreign key", "Foreign Key"], ["The primary key", "Primary Key"], ["A `UNIQUE` column", "`UNIQUE` কলাম"]],
    why: ["PostgreSQL makes one for the other two, but not for foreign keys.", "বাকি দুটির জন্য PostgreSQL নিজেই বানায়, কিন্তু Foreign Key-র জন্য নয়।"],
  },
  "alter-table": {
    q: ["You add a column with `ALTER TABLE`. What happens to the rows?", "`ALTER TABLE` দিয়ে একটি কলাম যোগ করলেন। সারিগুলোর কী হবে?"],
    a: [["They stay", "থেকে যাবে"], ["They are deleted", "মুছে যাবে"], ["They move to a new table", "নতুন টেবিলে চলে যাবে"]],
    why: ["`ALTER TABLE` changes the table and keeps its data. Write the change in a migration.", "`ALTER TABLE` টেবিল বদলায়, তথ্য রেখে দেয়। পরিবর্তনটি Migration-এ লিখে রাখুন।"],
  },
  "roles-and-privileges": {
    q: ["Which role should your program use?", "আপনার প্রোগ্রাম কোন Role ব্যবহার করবে?"],
    a: [["One with only the rights it needs", "যার শুধু দরকারি অধিকারগুলো আছে"], ["`postgres`, the superuser", "`postgres`, অর্থাৎ Superuser"], ["Any role, if the password is long", "পাসওয়ার্ড লম্বা হলে যেকোনোটি"]],
    why: ["One leaked password then does much less damage.", "তাহলে একটি পাসওয়ার্ড ফাঁস হলেও ক্ষতি অনেক কম হয়।"],
  },
  "pools-and-safe-queries": {
    q: ["How do you safely search for a name that a visitor typed?", "দর্শকের লেখা নাম নিরাপদে খুঁজবেন কীভাবে?"],
    a: ["`query(\"… WHERE name = $1\", [name])`", "`query(\"… WHERE name = '\" + name + \"'\")`", "`` query(`… WHERE name = '${name}'`) ``"],
    why: ["With `$1`, the value travels separately and can never become a command.", "`$1` লিখলে মানটি আলাদাভাবে যায়, তাই কখনো কমান্ড হয়ে উঠতে পারে না।"],
  },
};
