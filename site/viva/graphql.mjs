// Oral exam questions for each lesson, with an answer to say aloud.
export default {
  "what-graphql-is": [
    {
      q: ["What is GraphQL, and how does it differ from REST?", "GraphQL কী, আর REST থেকে এটি কোথায় আলাদা?"],
      a: ["GraphQL is a language for asking an API for data. In REST, every address has a fixed answer. In GraphQL there is usually one address, and I send a query with the fields I want. The answer has the same shape. So a page gets a book, its author and its reviews with one request.", "GraphQL হলো API-এর কাছে তথ্য চাওয়ার একটি ভাষা। REST-এ প্রতিটি ঠিকানার উত্তর আগে থেকে ঠিক করা থাকে। GraphQL-এ সাধারণত ঠিকানা একটিই, আর কোন কোন Field চাই তা আমি Query-তে লিখে পাঠাই। উত্তরও আসে সেই গঠনে। তাই একটি অনুরোধেই একটি বই, তার লেখক ও রিভিউ পেয়ে যাই।"],
    },
    {
      q: ["When would you not use GraphQL?", "কখন GraphQL ব্যবহার করবেন না?"],
      a: ["I wouldn't use it for a small API with one client, or for uploading and downloading files. GraphQL needs a schema, resolvers and limits for large queries, and that is extra work. It is worth it when several clients, such as a website and a phone app, need different parts of the same data.", "API ছোট হলে আর Client একটি হলে GraphQL ব্যবহার করব না। ফাইল আপলোড বা ডাউনলোডের কাজেও না। কারণ এতে Schema ও Resolver লিখতে হয়, বড় Query-র সীমাও ঠিক করতে হয়, অর্থাৎ বাড়তি কাজ আছে। ওয়েবসাইট ও ফোনের অ্যাপের মতো কয়েকটি Client একই তথ্যের আলাদা অংশ চাইলে তখন এই খাটুনি কাজে লাগে।"],
    },
  ],
  "schema-and-types": [
    {
      q: ["What is a GraphQL schema?", "GraphQL Schema কী?"],
      a: ["The schema is the full description of what clients can ask for. It lists the types, their fields and the arguments, for example that a book has a title of type `String!`. The server checks every query against it, and tools read it to complete names and show documentation. So it is a contract between server and client.", "একটি Client কী কী চাইতে পারে, তার পুরো বর্ণনা হলো Schema। এতে Type, তাদের Field ও Argument লেখা থাকে, যেমন বইয়ের `title`-এর Type `String!`। সার্ভার প্রতিটি Query এর সঙ্গে মিলিয়ে দেখে। টুলগুলোও এটি পড়ে নাম পূরণ করে দেয় ও বর্ণনা দেখায়। তাই একে সার্ভার ও Client-এর মধ্যে একটি চুক্তি বলা যায়।"],
    },
    {
      q: ["Which scalar types does GraphQL have, and what do you do with a date?", "GraphQL-এ কোন কোন Scalar আছে, আর তারিখের বেলায় কী করেন?"],
      a: ["There are five: `Int`, `Float`, `String`, `Boolean` and `ID`. An `ID` always travels as text. There is no type for dates, so I add my own scalar, for example `DateTime`. In its code I say how a date is written into the answer and how it is read from a request, and wrong values are refused.", "মোট পাঁচটি: `Int`, `Float`, `String`, `Boolean` ও `ID`। `ID` সব সময় লেখা হিসেবে যায়। তারিখের জন্য কোনো Type নেই, তাই `DateTime`-এর মতো নিজের একটি Scalar যোগ করি। উত্তরে তারিখ কীভাবে লেখা হবে আর অনুরোধ থেকে কীভাবে পড়া হবে, তা এর কোডে বলে দিই। ভুল মান এলে সেখানেই ফেরত যায়।"],
    },
  ],
  queries: [
    {
      q: ["What is a selection set?", "Selection Set কী?"],
      a: ["It is the list of fields in curly brackets that I want from an object. If a field gives back another object, it needs its own selection set, for example `author { name }`. This goes on until all branches end at simple values such as text or numbers. The answer then has exactly the same shape.", "একটি Object থেকে যেসব Field চাই, দ্বিতীয় বন্ধনীর ভেতরে লেখা তার তালিকাই Selection Set। কোনো Field থেকে আরেকটি Object এলে তারও আলাদা বাছাই লাগে, যেমন `author { name }`। প্রতিটি শাখা লেখা বা সংখ্যার মতো সরল মানে গিয়ে শেষ হওয়া পর্যন্ত এভাবে চলে। উত্তরও ঠিক একই গঠনে আসে।"],
    },
    {
      q: ["What happens on the server before a query runs?", "Query চালানোর আগে সার্ভারে কী হয়?"],
      a: ["First the server reads the text and checks that it is written correctly. Then it validates it: do all fields exist, are the arguments right, and does every object have a selection of fields? If something is wrong, I get only `errors`, and no resolver runs. So a spelling mistake never causes work in the database.", "প্রথমে সার্ভার লেখাটি পড়ে দেখে তা ঠিকভাবে লেখা হয়েছে কি না। এরপর Schema-র সঙ্গে মেলায়: সব Field আছে কি না, Argument ঠিক আছে কি না, প্রতিটি Object থেকে Field বাছা হয়েছে কি না। ভুল থাকলে শুধু `errors` আসে, কোনো Resolver চলে না। তাই বানান ভুলের জন্য ডেটাবেসে কোনো কাজ হয় না।"],
    },
  ],
  "arguments-and-variables": [
    {
      q: ["Why do you use variables instead of building the query text?", "Query-র লেখা জোড়া না দিয়ে Variable ব্যবহার করেন কেন?"],
      a: ["If I put a value into the text, a quotation mark in it can break the query or add other fields. That is an injection. A variable travels separately as JSON and is only ever a value. The server also checks its type, and because the query text stays the same, the server can keep it in its cache.", "মান সরাসরি লেখার ভেতরে বসালে তার একটি উদ্ধৃতি চিহ্নেই Query ভেঙে যেতে পারে, আবার নতুন Field-ও ঢুকে যেতে পারে। একে বলে Injection। Variable আলাদাভাবে JSON হিসেবে যায় এবং সব সময় শুধু মান হিসেবেই থাকে। সার্ভার তার Type-ও যাচাই করে। Query-র লেখা একই থাকে বলে সার্ভার সেটি Cache-এ রাখতে পারে।"],
    },
    {
      q: ["How do you declare a variable, and when may it be left out?", "Variable কীভাবে জানাতে হয়, আর কখন তা না পাঠালেও চলে?"],
      a: ["I write it after the name of the query, with a dollar sign and its type: `query BookPage($id: ID!, $count: Int = 3)`. Then I use it in the query as `book(id: $id)`. Here `$id` must be sent because of the `!`. `$count` has a default value, so it may be left out and is then 3.", "Query-র নামের পরে ডলার চিহ্ন ও Type দিয়ে লিখি: `query BookPage($id: ID!, $count: Int = 3)`। এরপর ভেতরে ব্যবহার করি এভাবে: `book(id: $id)`। এখানে `!` থাকায় `$id` পাঠাতেই হবে। `$count`-এর Default Value আছে, তাই না পাঠালেও চলে, তখন এর মান হয় ৩।"],
    },
  ],
  "aliases-and-fragments": [
    {
      q: ["What is an alias, and when do you need one?", "Alias কী, আর কখন এটি লাগে?"],
      a: ["An alias gives a field another name in the answer. I need it when I ask for the same field twice with different arguments, for example two books. Without aliases, both would want the key `book`, and the server refuses the query. I write `left: book(…)` and `right: book(…)`, and the answer has both keys.", "Alias দিয়ে উত্তরে একটি Field-এর অন্য নাম দেওয়া হয়। একই Field আলাদা Argument দিয়ে দুবার চাইলে এটি লাগে, যেমন দুটি বইয়ের তুলনায়। Alias না থাকলে দুটিই `book` Key চায়, আর সার্ভার Query-টি ফিরিয়ে দেয়। তাই লিখি `left: book(…)` ও `right: book(…)`, তখন উত্তরে দুটি আলাদা Key থাকে।"],
    },
    {
      q: ["What is a fragment, and what makes a good one?", "Fragment কী, আর ভালো Fragment কেমন হয়?"],
      a: ["A fragment is a named group of fields for one type. I write it once and put it into queries with three dots, such as `...BookCard`. A good fragment is small and belongs to one part of the page, for example the card that shows the book. A huge fragment for everything loads data that most pages don't need.", "Fragment হলো একটি Type-এর কয়েকটি Field-এর দল, যার একটি নাম আছে। একবার লিখে তিনটি বিন্দু দিয়ে Query-তে বসাই, যেমন `...BookCard`। ভালো Fragment ছোট হয় এবং পৃষ্ঠার একটি অংশের জন্য লেখা হয়, যেমন বইয়ের কার্ড। সবকিছুর জন্য একটি বিশাল Fragment রাখলে এমন তথ্যও লোড হয়, যা বেশির ভাগ পৃষ্ঠায় লাগে না।"],
    },
  ],
  resolvers: [
    {
      q: ["What is a resolver, and which arguments does it get?", "Resolver কী, আর এটি কোন কোন Argument পায়?"],
      a: ["A resolver is a function that gives the value for one field. It gets four arguments: `parent`, the result of the field above, `args`, the arguments of this field, `context`, which is shared by the whole request, and `info` about the query. For the books of an author, `parent` is the author, and I look up the books by `parent.id`.", "একটি Field-এর মান যে Function এনে দেয়, সেটিই Resolver। এটি চারটি Argument পায়। `parent` হলো ওপরের Field-এর ফলাফল, `args`-এ এই Field-এর Argument, `context` পুরো অনুরোধের জন্য একই, আর `info`-তে Query সম্পর্কে তথ্য থাকে। যেমন লেখকের বইয়ের বেলায় `parent` হলেন লেখক, তাই `parent.id` দিয়ে তাঁর বই খুঁজি।"],
    },
    {
      q: ["In which order do resolvers run, and do you write one for every field?", "Resolver কোন ক্রমে চলে, আর প্রতিটি Field-এর জন্যই কি লিখতে হয়?"],
      a: ["GraphQL starts at the fields of `Query`, waits for the result, and then goes to the fields inside it, until it has simple values. Only the fields in the query run. I don't write a resolver for each field. Without one, GraphQL takes the property with the same name, so `title` comes from `book.title`.", "GraphQL শুরু করে `Query`-র Field থেকে। ফলাফল পেলে তার ভেতরের Field-গুলোতে যায়, এভাবে সরল মান পাওয়া পর্যন্ত চলে। শুধু Query-তে লেখা Field-গুলোই চলে। সব Field-এর জন্য Resolver লিখতে হয় না। না থাকলে GraphQL একই নামের Property নেয়, যেমন `title` আসে `book.title` থেকে।"],
    },
  ],
  mutations: [
    {
      q: ["What is the difference between a query and a mutation?", "Query ও Mutation-এর পার্থক্য কী?"],
      a: ["A query reads data, and a mutation changes it. They look almost the same, and both give back data. But the fields of a query may run at the same time, while the top fields of a mutation run one after the other. Also, a query may be repeated or cached, so it must never change anything.", "Query তথ্য পড়ে, আর Mutation তথ্য বদলায়। দেখতে দুটি প্রায় একই, আর দুটিই তথ্য ফেরত দেয়। তবে Query-র Field-গুলো একই সময়ে চলতে পারে, কিন্তু Mutation-এর ওপরের Field-গুলো চলে একটির পর একটি। তা ছাড়া Query আবার পাঠানো বা Cache-এ রাখা হতে পারে, তাই Query দিয়ে কখনো কিছু বদলানো যাবে না।"],
    },
    {
      q: ["How do you design a good mutation?", "ভালো Mutation কীভাবে সাজান?"],
      a: ["I name it after what the person does, for example `placeOrder`. It gets one argument called `input` with all values, so I can add optional values later. It gives back the things that changed, and then the page can show the new state without a second request. Things that must happen together go into one mutation.", "ব্যবহারকারী যা করছেন সেই অনুযায়ী নাম দিই, যেমন `placeOrder`। `input` নামে একটিই Argument রাখি, যার ভেতরে সব মান থাকে। তাহলে পরে ঐচ্ছিক মান যোগ করা যায়। যা বদলেছে তা ফেরত দিই, যাতে আরেকটি অনুরোধ ছাড়াই পৃষ্ঠায় নতুন অবস্থা দেখানো যায়। যেসব কাজ একসঙ্গে হতেই হবে, সেগুলো একটি Mutation-এ রাখি।"],
    },
  ],
  "lists-and-null": [
    {
      q: ["What is the difference between `[Book]`, `[Book!]` and `[Book!]!`?", "`[Book]`, `[Book!]` ও `[Book!]!`-এর পার্থক্য কী?"],
      a: ["In `[Book]`, the list can be null, and it can also contain null. In `[Book!]`, the list can be null, but every item in it is a book. In `[Book!]!`, neither is possible. I normally use the last one. If there are no books, the list is empty, and the client doesn't have to check for null.", "`[Book]` হলে তালিকাটি null হতে পারে, ভেতরের মানও null হতে পারে। `[Book!]` হলে তালিকা null হতে পারে, তবে ভেতরে যা থাকবে সবই বই। `[Book!]!` হলে কোনোটিই null হতে পারে না। সাধারণত শেষেরটিই ব্যবহার করি। বই না থাকলে তালিকা ফাঁকা হয়, তাই Client-কে null আছে কি না দেখতে হয় না।"],
    },
    {
      q: ["What happens when a field with `!` fails, and what do you learn from it?", "`!` দেওয়া একটি Field ব্যর্থ হলে কী হয়, আর তা থেকে কী শিখলেন?"],
      a: ["Null isn't allowed there, so GraphQL makes the field above null. If that one also has a `!`, it goes further up, in the worst case to the whole `data`. So I use `!` for what is always there, such as an id or a title. A field that can fail alone or needs special rights stays without it.", "সেখানে null পাঠানো নিষেধ, তাই GraphQL ওপরের Field-টিকে null করে দেয়। সেটিতেও `!` থাকলে আরও ওপরে যায়, এমনকি পুরো `data`-ও null হতে পারে। তাই id বা নামের মতো যা সব সময় থাকে, শুধু সেখানে `!` দিই। যে Field আলাদাভাবে ব্যর্থ হতে পারে বা দেখতে বিশেষ অনুমতি লাগে, সেখানে দিই না।"],
    },
  ],
  "input-types-and-enums": [
    {
      q: ["Why does GraphQL have separate input types?", "GraphQL-এ আলাদা Input Type কেন রাখা হয়েছে?"],
      a: ["An object type describes answers. Its fields can have resolvers and arguments, and they can lead back to each other, such as book, author and book again. For values that a client sends, this makes no sense. An `input` contains only simple values, enums, lists and other inputs. To say which book I mean, I send its id.", "Object Type উত্তরের বর্ণনা দেয়। তার Field-এ Resolver ও Argument থাকতে পারে, আবার বই থেকে লেখক, লেখক থেকে বইয়েও ফেরা যায়। Client যে মান পাঠায়, তার জন্য এসব খাটে না। `input`-এ থাকে শুধু সরল মান, Enum, তালিকা ও অন্য Input। কোন বইয়ের কথা বলছি তা বোঝাতে তার id পাঠাই।"],
    },
    {
      q: ["Does the schema check everything that a client sends?", "Client যা পাঠায়, Schema কি তার সবকিছু যাচাই করে?"],
      a: ["It checks the types. A text for an `Int!`, a missing required field or an unknown enum value is refused before my code runs. But it doesn't know the meaning. Six stars or minus three copies are correct whole numbers. Such rules I check in my own code, and I answer with a clear error and a code.", "Schema শুধু Type যাচাই করে। `Int!`-এর জায়গায় লেখা এলে, দরকারি Field না থাকলে বা অচেনা Enum এলে আমার কোড চলার আগেই তা ফেরত যায়। কিন্তু অর্থ সে বোঝে না। ৬ তারকা বা মাইনাস ৩ কপি, দুটিই সঠিক পূর্ণসংখ্যা। এমন নিয়ম নিজের কোডে যাচাই করি, আর ভুল হলে `code`-সহ স্পষ্ট একটি ত্রুটি দিই।"],
    },
  ],
  "interfaces-and-unions": [
    {
      q: ["When do you use an interface, and when a union?", "কখন Interface আর কখন Union ব্যবহার করেন?"],
      a: ["I use an interface when several types share fields. Printed books and audio books both have a title and a price, so both implement `Book`, and clients can ask for these fields directly. A union is for types that have nothing in common but can appear in the same place, such as books and authors in search results.", "কয়েকটি Type-এ একই Field থাকলে Interface ব্যবহার করি। যেমন ছাপা বই ও অডিও বই দুটিরই নাম ও দাম আছে, তাই দুটিই `Book` মেনে চলে, আর Client এই Field-গুলো সরাসরি চাইতে পারে। যেসব Type-এর মধ্যে মিল নেই কিন্তু একই জায়গায় আসতে পারে, তাদের জন্য Union। যেমন খোঁজার ফলাফলে বই ও লেখক।"],
    },
    {
      q: ["How does a client handle a field that can give back different types?", "যে Field থেকে আলাদা আলাদা Type আসতে পারে, Client তা কীভাবে সামলায়?"],
      a: ["It asks for `__typename` and gets the name of the type with each result. For fields that only one type has, it writes an inline fragment, such as `... on PrintedBook { pages }`. The page then looks at `__typename` and picks the right card. It should also have an answer for types that it doesn't know yet.", "Client `__typename` চেয়ে নেয়, তাতে প্রতিটি ফলাফলের সঙ্গে Type-এর নাম আসে। যে Field শুধু একটি Type-এ আছে, তার জন্য Inline Fragment লেখে, যেমন `... on PrintedBook { pages }`। এরপর `__typename` দেখে পৃষ্ঠায় ঠিক কার্ডটি দেখায়। পরে নতুন Type যোগ হতে পারে, তাই অচেনা Type এলে কী দেখাবে তা-ও ঠিক করে রাখা উচিত।"],
    },
  ],
  errors: [
    {
      q: ["Why can a GraphQL answer have status 200 although something went wrong?", "কিছু ভুল হলেও GraphQL-এর উত্তরে Status 200 আসতে পারে কেন?"],
      a: ["One request can ask for many fields, and perhaps only one of them fails. Then the answer contains the other data, null at the failed place, and an entry in `errors` with the path. The request as a whole worked, so the status is 200. That is why the client must always look at `errors`, not only at the status.", "একটি অনুরোধে অনেক Field চাওয়া যায়, তার মধ্যে হয়তো একটিই ব্যর্থ হলো। তখন উত্তরে বাকি তথ্য থাকে, ব্যর্থ জায়গায় null থাকে, আর `errors`-এ `path`-সহ তার বিবরণ থাকে। পুরো অনুরোধটি সফল বলে Status হয় 200। তাই Client-কে শুধু Status দেখলে চলবে না, সব সময় `errors`-ও দেখতে হবে।"],
    },
    {
      q: ["Which problems go into `errors`, and which into the schema?", "কোন সমস্যা `errors`-এ যাবে, আর কোনটি Schema-তে থাকবে?"],
      a: ["If the client did something wrong, has no rights, or the server failed, I use `errors` with a code. If it is a normal result that the page must show, such as “sold out”, I put it into the schema. `placeOrder` gives back a union of `Order` and `OutOfStock`. So every developer sees this case and gets useful fields with it.", "Client ভুল করলে, অনুমতি না থাকলে বা সার্ভার ব্যর্থ হলে `code`-সহ `errors` ব্যবহার করি। আর “বই শেষ”-এর মতো স্বাভাবিক ফলাফল, যা পৃষ্ঠায় দেখাতে হবে, তা Schema-তে রাখি। যেমন `placeOrder` ফেরত দেয় `Order` ও `OutOfStock`-এর একটি Union। তাতে সব ডেভেলপার ব্যাপারটি জানতে পারেন, সঙ্গে কাজের কিছু Field-ও পান।"],
    },
  ],
  pagination: [
    {
      q: ["What is a cursor, and why is it better than a page number?", "Cursor কী, আর পৃষ্ঠার নম্বরের চেয়ে এটি ভালো কেন?"],
      a: ["A cursor marks a place in a list, like a bookmark. The client says: give me ten items after this one. With page numbers, a new order moves everything by one place, so one item appears twice, or one is missed after a deletion. A cursor avoids that, and it stays fast on later pages. But I can't jump to page seven.", "Cursor তালিকার একটি জায়গা চিহ্নিত করে, বইয়ের পাতায় রাখা চিহ্নের মতো। Client বলে, এটির পরের দশটি দাও। পৃষ্ঠার নম্বর দিলে নতুন একটি অর্ডার এলেই সব এক ঘর সরে যায়, তখন একটি জিনিস দুবার আসে। কিছু মুছলে আবার একটি বাদ পড়ে। Cursor-এ তা হয় না, দূরের পৃষ্ঠাও দ্রুত আসে। তবে সরাসরি সাত নম্বর পৃষ্ঠায় যাওয়া যায় না।"],
    },
    {
      q: ["What does a connection contain?", "Connection-এর ভেতরে কী কী থাকে?"],
      a: ["A connection has `edges` and `pageInfo`. Each edge contains the `node`, which is the item itself, and its `cursor`. `pageInfo` says with `hasNextPage` whether there is more, and `endCursor` says where to go on. For the next page I send that cursor as `after`. Many client libraries know this form and join the pages by themselves.", "Connection-এ থাকে `edges` ও `pageInfo`। প্রতিটি Edge-এ থাকে `node`, অর্থাৎ আসল জিনিসটি, আর তার `cursor`। আরও আছে কি না তা জানায় `pageInfo`-র `hasNextPage`, আর কোথা থেকে শুরু করতে হবে তা জানায় `endCursor`। পরের পৃষ্ঠার জন্য সেই Cursor `after`-এ পাঠাই। অনেক Client Library এই গঠন চেনে, তাই পৃষ্ঠাগুলো নিজেরাই জোড়া দেয়।"],
    },
  ],
  "context-and-authorization": [
    {
      q: ["What is the context, and what do you put into it?", "Context কী, আর এতে কী রাখেন?"],
      a: ["The context is an object that every resolver of a request gets as its third argument. The server creates a new one for each request. I put in who is asking, the services and the loaders. The key or the token is checked once, when the context is created. After that, no resolver has to read headers.", "Context এমন একটি Object, যা একটি অনুরোধের প্রতিটি Resolver তৃতীয় Argument হিসেবে পায়। প্রতিটি অনুরোধের জন্য সার্ভার নতুন করে এটি তৈরি করে। এতে রাখি কে অনুরোধ করছেন, Service-গুলো আর Loader-গুলো। Key বা Token যাচাই হয় একবারই, Context তৈরির সময়। এরপর কোনো Resolver-কে আর Header পড়তে হয় না।"],
    },
    {
      q: ["Where do you check rights in GraphQL, and why there?", "GraphQL-এ অনুমতি কোথায় যাচাই করেন, আর সেখানেই কেন?"],
      a: ["I check at the field or in the service that gives out the data, not only at the entrance. In a graph, many ways lead to the same thing. If I protect only `Query.orders`, somebody can go from a review to its writer and read the orders there. The person's id always comes from the context, never from an argument.", "যে Field বা Service তথ্যটি দেয় সেখানেই যাচাই করি, শুধু ঢোকার দরজায় নয়। কারণ Graph-এ একই জিনিসে পৌঁছানোর অনেক পথ থাকে। শুধু `Query.orders` আটকালে কেউ রিভিউ থেকে রিভিউদাতার কাছে গিয়ে তাঁর অর্ডার পড়ে ফেলতে পারে। আর ব্যবহারকারীর id সব সময় Context থেকে নিই, কখনো Argument থেকে নয়।"],
    },
  ],
  "calling-from-the-browser": [
    {
      q: ["How do you call a GraphQL API without a library?", "Library ছাড়া GraphQL API কীভাবে ব্যবহার করেন?"],
      a: ["I send a `POST` request with `fetch`. The body is JSON with `query` and `variables`, and the header `Content-Type` is `application/json`. Then I read the answer and look at both `errors` and `data`. If a single field failed, I still show the rest. Only if there is no data at all, I treat it as a failure.", "`fetch` দিয়ে একটি `POST` অনুরোধ পাঠাই। Body-তে থাকে `query` ও `variables`-সহ JSON, আর `Content-Type` Header হয় `application/json`। এরপর উত্তরের `errors` ও `data` দুটিই দেখি। শুধু একটি Field ব্যর্থ হলে বাকিটা তবু দেখাই। কোনো তথ্যই না এলে তবেই পুরো অনুরোধটিকে ব্যর্থ ধরি।"],
    },
    {
      q: ["What does a client library such as Apollo Client add?", "Apollo Client-এর মতো Library থেকে বাড়তি কী পাওয়া যায়?"],
      a: ["Its most important part is the cache. It stores each object once, by its type name and id. When a mutation brings a new price, all places on the page show it. It also connects queries with components, shows loading and errors, and joins pages of a list. For a small page, `fetch` is enough.", "এর সবচেয়ে দরকারি অংশ হলো Cache। Type-এর নাম ও id দিয়ে প্রতিটি Object একবারই জমা থাকে। তাই কোনো Mutation থেকে নতুন দাম এলে পৃষ্ঠার সব জায়গায় সেটি দেখা যায়। এ ছাড়া Library-টি Query-কে Component-এর সঙ্গে যুক্ত করে, অপেক্ষা ও ত্রুটির অবস্থা জানায়, তালিকার পৃষ্ঠাও জোড়া দেয়। ছোট পৃষ্ঠার জন্য অবশ্য `fetch`-ই যথেষ্ট।"],
    },
  ],
  "n-plus-one-and-dataloader": [
    {
      q: ["What is the N+1 problem?", "N+1 সমস্যা কী?"],
      a: ["I load a list with one lookup, and then each item causes another one. For 50 books with their authors, that is 1 plus 50 lookups. In GraphQL this happens easily, because the author resolver runs for each book and sees only that book. With little data nobody notices it, but with a real database the page becomes slow.", "একবার খুঁজে একটি তালিকা আনলাম, তারপর তালিকার প্রতিটি জিনিসের জন্য আবার খুঁজতে হলো। ৫০টি বই ও তাদের লেখকের জন্য তাই লাগে ১ যোগ ৫০ বার। GraphQL-এ এটি সহজেই হয়, কারণ লেখকের Resolver প্রতিটি বইয়ের জন্য আলাদা করে চলে, অন্য বইয়ের কথা জানে না। তথ্য কম থাকলে টের পাওয়া যায় না, কিন্তু আসল ডেটাবেসে পৃষ্ঠা ধীর হয়ে যায়।"],
    },
    {
      q: ["How does DataLoader solve it, and what must you watch out for?", "DataLoader কীভাবে এর সমাধান করে, আর কোন দিকে খেয়াল রাখতে হয়?"],
      a: ["DataLoader collects all ids that the resolvers ask for at the same moment, and calls my function once with the whole list. My function must give back one result for each id, in the same order, and null for a missing one. A loader also remembers its results, so I create new loaders for each request.", "একই মুহূর্তে Resolver-গুলো যত id চায়, DataLoader সব জড়ো করে আমার Function একবারই চালায়, পুরো তালিকা দিয়ে। Function-টিকে প্রতিটি id-র জন্য একটি করে ফলাফল দিতে হয়, একই ক্রমে, আর না পেলে null দিতে হয়। Loader ফলাফল মনেও রাখে। তাই প্রতিটি অনুরোধের জন্য নতুন Loader তৈরি করি, যাতে কেউ পুরোনো বা অন্যের তথ্য না দেখেন।"],
    },
  ],
  subscriptions: [
    {
      q: ["How does a subscription work on the server?", "সার্ভারে Subscription কীভাবে কাজ করে?"],
      a: ["The field has two functions. `subscribe` runs once and gives back a stream of events, and `resolve` turns each event into an answer. A PubSub sits between the parts: the mutation publishes that the stock has changed, and the stream receives it. The connection stays open. In Yoga, the answers travel as Server-Sent Events, and other servers use WebSockets.", "Field-টির দুটি Function থাকে। `subscribe` একবার চলে এবং Event-এর একটি ধারা দেয়, আর `resolve` প্রতিটি Event-কে উত্তরে রূপ দেয়। মাঝখানে থাকে PubSub: Mutation জানিয়ে দেয় যে মজুত বদলেছে, আর ধারাটি সেই খবর পায়। সংযোগ খোলাই থাকে। Yoga উত্তর পাঠায় Server-Sent Events দিয়ে, অন্য সার্ভার WebSocket ব্যবহার করে।"],
    },
    {
      q: ["When do you choose a subscription, and what makes it hard to run?", "কখন Subscription বেছে নেন, আর এটি চালানো কঠিন কেন?"],
      a: ["I choose it when small changes come often and people wait for them, such as a chat or the place of a delivery. If data may be a minute old, asking again every minute is much easier. Subscriptions keep many connections open, several servers need a shared PubSub, and rights can change while a connection is still open.", "ছোট ছোট পরিবর্তন ঘন ঘন এলে আর মানুষ তার জন্য অপেক্ষা করলে এটি বেছে নিই, যেমন চ্যাট বা ডেলিভারির অবস্থান। এক মিনিট পুরোনো তথ্যে চললে প্রতি মিনিটে আবার চাওয়া অনেক সহজ। Subscription-এ অনেক সংযোগ খোলা রাখতে হয়, একাধিক সার্ভার হলে সবার জন্য একটি PubSub লাগে, আর সংযোগ খোলা থাকতেই কারও অনুমতি বদলে যেতে পারে।"],
    },
  ],
  "limits-and-safety": [
    {
      q: ["Why does a GraphQL API need special limits?", "GraphQL API-তে আলাদা সীমা লাগে কেন?"],
      a: ["The client writes the query, so one small request can cause a huge amount of work. It can go from books to authors and back many times, or repeat a field a thousand times with aliases. Counting requests alone isn't enough. So I limit the size of the request, the depth, the cost, the page size and the time in the database.", "Query লেখে Client, তাই ছোট একটি অনুরোধেই সার্ভারের বিশাল কাজ তৈরি হতে পারে। যেমন বই থেকে লেখক, আবার লেখক থেকে বইয়ে বহুবার যাওয়া যায়, আবার Alias দিয়ে একটি Field হাজারবার লেখা যায়। শুধু অনুরোধ গুনলে চলে না। তাই অনুরোধের আকার, গভীরতা, খরচ, পৃষ্ঠার আকার আর ডেটাবেসের সময়, সবকিছুর সীমা ঠিক করি।"],
    },
    {
      q: ["Is it enough to turn off introspection and GraphiQL in production?", "আসল ব্যবহারে Introspection ও GraphiQL বন্ধ রাখলেই কি যথেষ্ট?"],
      a: ["No. It only hides the schema. Field names can still be guessed, and they are in the code of the website anyway. Real protection comes from checking rights at each private field and from limits. If only my own website uses the API, trusted documents are the strongest way: the server accepts only the queries that were stored when the website was built.", "না। এতে Schema শুধু আড়ালে যায়। Field-এর নাম তবু আন্দাজ করা যায়, আর ওয়েবসাইটের কোডেও সেগুলো থাকে। আসল সুরক্ষা আসে প্রতিটি গোপন Field-এ অনুমতি যাচাই করলে আর সীমা ঠিক করলে। API শুধু আমার ওয়েবসাইট ব্যবহার করলে সবচেয়ে শক্ত উপায় Trusted Document: ওয়েবসাইট তৈরির সময় জমা রাখা Query ছাড়া সার্ভার কিছুই নেয় না।"],
    },
  ],
  "schema-evolution": [
    {
      q: ["How do you rename a field without breaking clients?", "Client অচল না করে একটি Field-এর নাম কীভাবে বদলান?"],
      a: ["I add the new field next to the old one, so both work. Then I mark the old one with `@deprecated` and say what to use instead. On the server I count who still asks for it, because each query names its fields. Only when nobody uses it any more, I remove it. With phone apps, this can take many months.", "পুরোনো Field-এর পাশে নতুনটি যোগ করি, তাই দুটিই কাজ করে। এরপর পুরোনোটিতে `@deprecated` লিখে জানাই বদলে কী ব্যবহার করতে হবে। Query-তে প্রতিটি Field-এর নাম থাকে, তাই কে এখনো সেটি চাইছে সার্ভারে তা গুনতে পারি। কেউ আর ব্যবহার না করলে তবেই মুছে ফেলি। ফোনের অ্যাপ থাকলে এতে অনেক মাস লাগতে পারে।"],
    },
    {
      q: ["Which schema changes are safe, and which ones break clients?", "Schema-র কোন পরিবর্তন নিরাপদ, আর কোনটিতে Client অচল হয়?"],
      a: ["New types, new fields and optional arguments are safe, because old queries don't mention them. Removing or renaming a field breaks clients, and so does a new required argument. Taking the `!` away from an answer is also dangerous, because clients don't expect null. A new enum value is a risk, since old clients don't know it. A tool compares both schemas before each release.", "নতুন Type, নতুন Field ও ঐচ্ছিক Argument নিরাপদ, কারণ পুরোনো Query-তে এগুলোর নাম নেই। Field মুছলে, নাম বদলালে বা নতুন বাধ্যতামূলক Argument যোগ করলে Client অচল হয়। উত্তর থেকে `!` তুলে নিলেও বিপদ, কারণ Client তখন null-এর জন্য তৈরি থাকে না। Enum-এ নতুন মান দিলে ঝুঁকি থাকে, পুরোনো Client সেটি চেনে না। তাই প্রতিবার প্রকাশের আগে একটি টুল দুটি Schema মিলিয়ে দেখে।"],
    },
  ],
  testing: [
    {
      q: ["How do you test a GraphQL API?", "GraphQL API কীভাবে পরীক্ষা করেন?"],
      a: ["I send real queries to the API in memory, without a port, and compare the answers. So schema, resolvers, context and services are tested together, and I can rewrite the code behind them without changing the tests. Each test gets fresh data. For rules such as prices, I also write small tests of the service without GraphQL.", "Port ছাড়াই মেমোরিতে থাকা API-তে সত্যিকারের Query পাঠাই এবং উত্তর মিলিয়ে দেখি। এতে Schema, Resolver, Context ও Service একসঙ্গে পরীক্ষা হয়, আর ভেতরের কোড নতুন করে লিখলেও পরীক্ষা বদলাতে হয় না। প্রতিটি পরীক্ষা নতুন তথ্য নিয়ে শুরু করে। দামের মতো নিয়মের জন্য GraphQL ছাড়াই Service-এর ছোট ছোট পরীক্ষাও লিখি।"],
    },
    {
      q: ["Which things do you test that the schema doesn't guarantee?", "Schema যার নিশ্চয়তা দেয় না, এমন কী কী পরীক্ষা করেন?"],
      a: ["First the rights: I ask for private fields as a stranger, a customer and a member of staff, also on indirect ways. Then errors, where I compare the code and not the message. I count the lookups for a list, so that the N+1 problem can't come back. And I send a query that is too deep and expect a refusal.", "সবার আগে অনুমতি: অচেনা মানুষ, ক্রেতা ও কর্মী হিসেবে গোপন Field চেয়ে দেখি, ঘুরপথেও। এরপর ত্রুটি, সেখানে বার্তা নয়, `code` মেলাই। তালিকার জন্য কতবার খোঁজা হলো তা গুনি, যাতে N+1 সমস্যা ফিরে আসতে না পারে। আর অতিরিক্ত গভীর একটি Query পাঠিয়ে দেখি সেটি ফেরত যায় কি না।"],
    },
  ],
};
