export default {
  "sql-first": {
    q: ["How do you safely put a value into your own SQL?", "নিজের লেখা SQL-এ নিরাপদে মান বসাবেন কীভাবে?"],
    a: ["`` sql`… WHERE slug = ${slug}` ``", "`sql.raw(\"… WHERE slug = '\" + slug + \"'\")`", ["Both ways are safe", "দুটিই নিরাপদ"]],
    why: ["In the `sql` template, Drizzle sends the value separately. `sql.raw` pastes it into the command.", "`sql` Template-এ Drizzle মানটি আলাদা পাঠায়। `sql.raw` সেটি সরাসরি কমান্ডে বসিয়ে দেয়।"],
  },
  "drizzle-vs-prisma": {
    q: ["Where does Drizzle keep the schema?", "Drizzle-এর Schema কোথায় থাকে?"],
    a: [["In TypeScript", "TypeScript-এ"], ["In `schema.prisma`", "`schema.prisma`-তে"], ["Only in the database", "শুধু ডেটাবেসে"]],
    why: ["That is why Drizzle needs no extra step to create a client.", "তাই Drizzle-এ Client তৈরির আলাদা কোনো ধাপ লাগে না।"],
  },
  "schema-definition": {
    q: ["You forget `.notNull()` on a text column. What is its type?", "একটি Text কলামে `.notNull()` দিতে ভুলে গেলেন। তার Type কী হবে?"],
    a: ["`string | null`", "`string`", "`any`"],
    why: ["Columns accept `null` unless you say otherwise.", "আলাদা করে না বললে কলামে `null` থাকতে পারে।"],
  },
  migrations: {
    q: ["Which command leaves no file behind and doesn't suit a real database?", "কোন কমান্ড কোনো ফাইল রেখে যায় না, তাই আসল ডেটাবেসের জন্য মানায় না?"],
    a: ["`drizzle-kit push`", "`drizzle-kit generate`", "`drizzle-kit migrate`"],
    why: ["`push` changes the tables directly, so nobody can see later what happened.", "`push` সরাসরি টেবিল বদলায়, তাই পরে কেউ দেখতে পায় না কী হয়েছিল।"],
  },
  "type-safe-queries": {
    q: ["What does `db.delete(courses)` without `where` do?", "`where` ছাড়া `db.delete(courses)` কী করে?"],
    a: [["Deletes every course", "সব কোর্স মুছে ফেলে"], ["Shows an error", "ত্রুটি দেখায়"], ["Deletes the first course", "প্রথম কোর্সটি মোছে"]],
    why: ["It does the same as in SQL. Write the `where` first.", "SQL-এ যা হতো, এখানেও তাই হয়। আগে `where` লিখুন।"],
  },
  "defining-relations": {
    q: ["You define `relations()` but no `.references()`. What protects the data?", "`relations()` লিখেছেন, কিন্তু `.references()` লেখেননি। তথ্যকে কে রক্ষা করবে?"],
    a: [["Nothing", "কেউ না"], ["The relation", "Relation"], ["TypeScript", "TypeScript"]],
    why: ["`relations()` only helps `db.query`. The foreign key comes from `.references()`.", "`relations()` শুধু `db.query`-কে সাহায্য করে। Foreign Key তৈরি হয় `.references()` থেকে।"],
  },
  "joins-aggregations": {
    q: ["What does `sum()` return in Drizzle?", "Drizzle-এ `sum()` কী ফেরত দেয়?"],
    a: [["A string or `null`", "string অথবা `null`"], ["Always a number", "সব সময় সংখ্যা"], ["An array", "একটি Array"]],
    why: ["A sum can be larger than JavaScript can count exactly. Use `.mapWith(Number)` when it is small enough.", "যোগফল এত বড় হতে পারে যে JavaScript নির্ভুল রাখতে পারে না। ছোট হলে `.mapWith(Number)` লিখুন।"],
  },
  "relational-queries": {
    q: ["You load ten courses, and then the lessons of each in a loop. How many queries is that?", "দশটি কোর্স আনলেন, তারপর লুপে প্রতিটির পাঠ আনলেন। মোট কয়টি Query হলো?"],
    a: ["11", "1", "10"],
    why: ["This is the N+1 problem. With `with`, one query is enough.", "একেই N+1 সমস্যা বলে। `with` ব্যবহার করলে একটি Query-ই যথেষ্ট।"],
  },
  "prepared-statements": {
    q: ["When do you call `prepare`?", "`prepare` কখন ডাকবেন?"],
    a: [["Once, outside the request", "একবার, অনুরোধের বাইরে"], ["In every request", "প্রতিটি অনুরোধে"], ["After every query", "প্রতিটি Query-র পরে"]],
    why: ["If you prepare it each time, you do the same work again and gain nothing.", "প্রতিবার Prepare করলে একই কাজ বারবার হয়, কোনো লাভ হয় না।"],
  },
  transactions: {
    q: ["Inside `db.transaction(async (tx) => …)`, which one runs the queries?", "`db.transaction(async (tx) => …)`-এর ভেতরে Query চালাবেন কোনটি দিয়ে?"],
    a: ["`tx`", "`db`", ["Either one", "যেকোনোটি"]],
    why: ["A query on `db` runs outside the transaction and isn't undone with the rest.", "`db` দিয়ে চালানো Query থাকে Transaction-এর বাইরে, তাই বাকিগুলোর সঙ্গে বাতিল হয় না।"],
  },
};
