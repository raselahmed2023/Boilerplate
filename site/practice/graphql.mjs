export default {
  "what-graphql-is": [
    {
      q: ["A page shows a book, its author and its reviews. How many GraphQL requests does it need?", "একটি পৃষ্ঠায় একটি বই, তার লেখক ও রিভিউ দেখানো হয়। কয়টি GraphQL অনুরোধ লাগবে?"],
      a: [["One", "একটি"], ["Three, one for each type", "তিনটি, প্রতিটি Type-এর জন্য একটি"], ["One for each field", "প্রতিটি Field-এর জন্য একটি"]],
      why: ["One query can go from the book to its author and its reviews, and one answer brings everything.", "একটি Query-ই বই থেকে লেখক ও রিভিউয়ের কাছে যেতে পারে, আর একটি উত্তরেই সব চলে আসে।"],
    },
    {
      q: ["A client sends `{ book(id: \"ferry\") { title } }`. The book also has a price. What does the answer contain?", "একটি Client পাঠাল `{ book(id: \"ferry\") { title } }`। বইটির দামও আছে। উত্তরে কী থাকবে?"],
      a: [["Only the title", "শুধু নাম"], ["The title and the price", "নাম ও দাম"], ["All fields of the book", "বইটির সব Field"]],
      why: ["The answer has the same shape as the query. Nobody asked for the price, so it isn't sent.", "উত্তরের গঠন হয় Query-র মতোই। দাম কেউ চায়নি, তাই পাঠানো হয় না।"],
    },
    {
      q: ["What is GraphQL?", "GraphQL আসলে কী?"],
      a: [["A language for asking an API for data", "API-এর কাছে তথ্য চাওয়ার ভাষা"], ["A database that stores data as a graph", "Graph আকারে তথ্য রাখার ডেটাবেস"], ["A JavaScript library that draws graphs", "গ্রাফ আঁকার JavaScript Library"]],
      why: ["The data can lie in any database. GraphQL describes how clients ask for it, and servers exist in many languages.", "তথ্য যেকোনো ডেটাবেসে থাকতে পারে। Client কীভাবে তা চাইবে, GraphQL সেটাই ঠিক করে। অনেক ভাষাতেই এর সার্ভার আছে।"],
    },
  ],
  "schema-and-types": [
    {
      q: ["The schema says `city: String` and `name: String!`. What does the `!` mean?", "Schema-তে আছে `city: String` ও `name: String!`। এখানে `!` মানে কী?"],
      a: [["`name` is never null", "`name` কখনো null হয় না"], ["`name` must be unique", "`name` একবারই থাকতে পারে"], ["`name` can't be changed", "`name` বদলানো যায় না"]],
      why: ["Without `!`, a field may be null. So the shop can have authors whose city it doesn't know.", "`!` না থাকলে Field null হতে পারে। তাই যে লেখকের শহর জানা নেই, তাঁকেও দোকানে রাখা যায়।"],
    },
    {
      q: ["Where does every request start?", "প্রতিটি অনুরোধ কোথা থেকে শুরু হয়?"],
      a: [["At `Query`, `Mutation` or `Subscription`", "`Query`, `Mutation` বা `Subscription` থেকে"], ["At the type that comes first in the schema file", "Schema ফাইলে যে Type সবার আগে লেখা তা থেকে"], ["At any type that has an `id` field", "`id` আছে এমন যেকোনো Type থেকে"]],
      why: ["These three types are the entrances to the graph. All other types are reached through their fields.", "এই তিনটি Type হলো Graph-এ ঢোকার দরজা। অন্য Type-গুলোতে যেতে হয় এদের Field ধরে।"],
    },
    {
      q: ["The table `books` has a column `author_id`. What belongs in the type `Book`?", "`books` টেবিলে `author_id` নামের কলাম আছে। `Book` Type-এ কী থাকা উচিত?"],
      a: ["`author: Author!`", "`author_id: Int!`", "`authorTable: String!`"],
      why: ["Clients want the author, and with a link between the types they get it in the same query.", "Client আসলে লেখককে চায়। দুটি Type-এর মধ্যে সংযোগ থাকলে একই Query-তে তাঁকে পাওয়া যায়।"],
    },
  ],
  queries: [
    {
      q: ["Why does the server refuse `{ book(id: \"ferry\") { author } }`, if `author` is an object?", "`author` একটি Object হলে সার্ভার `{ book(id: \"ferry\") { author } }` ফিরিয়ে দেয় কেন?"],
      a: [["The fields of the author are missing", "লেখকের কোন Field চাই তা বলা নেই"], ["The query needs a name before it can run", "Query চালাতে একটি নাম লাগে, তা দেওয়া হয়নি"], ["Only one level is allowed", "শুধু এক ধাপ পর্যন্ত যাওয়া যায়"]],
      why: ["The choice must go on until every branch ends at simple values, for example `author { name }`.", "প্রতিটি শাখা সরল মানে গিয়ে শেষ হওয়া পর্যন্ত বাছাই চালিয়ে যেতে হয়, যেমন `author { name }`।"],
    },
    {
      q: ["A query asks for `titel` instead of `title`. What happens?", "Query-তে `title`-এর বদলে `titel` লেখা হয়েছে। কী হবে?"],
      a: [["An error, and nothing is loaded", "ত্রুটি আসে, কিছুই লোড হয় না"], ["The field `titel` comes back as null", "`titel` Field-টি null হয়ে আসে"], ["The server picks the closest name", "সার্ভার কাছাকাছি নামটি বেছে নেয়"]],
      why: ["The server compares the whole query with the schema first. No resolver runs until everything fits.", "সার্ভার আগে পুরো Query-টি Schema-র সঙ্গে মিলিয়ে দেখে। সব না মিললে কোনো Resolver চলে না।"],
    },
    {
      q: ["Why does GraphQL have no `SELECT *`?", "GraphQL-এ `SELECT *`-এর মতো কিছু নেই কেন?"],
      a: [["Clients should name what they use", "Client যা ব্যবহার করে তার নাম বলুক, তাই"], ["The server doesn't know its own fields", "সার্ভার নিজের Field-গুলোর নাম জানে না, তাই"], ["An answer can hold only a few fields", "উত্তরে অল্প কয়টি Field ধরে, তাই"]],
      why: ["Old answers then stay small when new fields arrive, and the server can see which fields are really used.", "এতে নতুন Field এলেও পুরোনো উত্তর বড় হয় না, আর কোন Field সত্যিই ব্যবহৃত হচ্ছে সার্ভার তা দেখতে পায়।"],
    },
  ],
  "arguments-and-variables": [
    {
      q: ["The query begins with `query BookPage($id: ID!, $count: Int = 3)`. What must the client send?", "Query শুরু হয়েছে `query BookPage($id: ID!, $count: Int = 3)` দিয়ে। Client-কে কী পাঠাতেই হবে?"],
      a: [["Only `id`", "শুধু `id`"], ["Only `count`", "শুধু `count`"], ["Both values", "দুটি মানই"]],
      why: ["`$id` has a `!` and no default value. Without `count`, the server uses 3.", "`$id`-তে `!` আছে, কিন্তু Default Value নেই। `count` না পাঠালে সার্ভার ৩ ধরে নেয়।"],
    },
    {
      q: ["Why is `` `{ book(id: \"${id}\") { title } }` `` dangerous?", "`` `{ book(id: \"${id}\") { title } }` `` লেখা বিপজ্জনক কেন?"],
      a: [["A visitor can change the query", "ব্যবহারকারী Query বদলে দিতে পারেন"], ["An `ID` can't contain letters", "`ID`-র ভেতরে অক্ষর রাখা যায় না"], ["The query can be sent only once", "Query-টি একবারই পাঠানো যায়"]],
      why: ["With a quotation mark in `id`, the text can end the argument and add other fields. A variable always stays a value.", "`id`-তে উদ্ধৃতি চিহ্ন থাকলে Argument সেখানেই শেষ হয়ে নতুন Field ঢুকে যেতে পারে। Variable সব সময় শুধু মান হিসেবেই থাকে।"],
    },
    {
      q: ["Where do the values of variables travel?", "Variable-এর মানগুলো কোথায় যায়?"],
      a: [["As JSON next to the query", "Query-র পাশে JSON হিসেবে"], ["As text inside the query", "Query-র ভেতরে লেখা হিসেবে"], ["As headers of the request", "অনুরোধের Header হিসেবে"]],
      why: ["The request has the keys `query` and `variables`. So the query text is the same for all books.", "অনুরোধে `query` ও `variables` নামে দুটি Key থাকে। তাই সব বইয়ের জন্য Query-র লেখা একই থাকে।"],
    },
  ],
  "aliases-and-fragments": [
    {
      q: ["You want two books with different ids in one query. What do you need?", "একটি Query-তে আলাদা id-র দুটি বই চান। কী লাগবে?"],
      a: [["An alias for each book", "প্রতিটি বইয়ের জন্য একটি Alias"], ["A second `query` block below the first", "প্রথমটির নিচে আরেকটি `query` ব্লক"], ["A new type in the schema", "Schema-তে নতুন একটি Type"]],
      why: ["Both would use the key `book` in the answer. `left: book(…)` and `right: book(…)` give them their own keys.", "নইলে উত্তরে দুটিই `book` Key চাইত। `left: book(…)` ও `right: book(…)` লিখলে দুটির আলাদা Key হয়।"],
    },
    {
      q: ["What does `...BookCard` do in a query?", "Query-তে `...BookCard` লিখলে কী হয়?"],
      a: [["It puts in the fields of a fragment", "একটি Fragment-এর Field-গুলো বসে যায়"], ["It asks for all fields of the type `BookCard`", "`BookCard` Type-এর সব Field চলে আসে"], ["It loads the rest of a long list", "লম্বা তালিকার বাকি অংশ লোড হয়"]],
      why: ["The fragment `BookCard` is a named group of fields. When a card needs one more field, you change one place.", "`BookCard` হলো নাম দেওয়া একদল Field। কার্ডে আরও একটি Field লাগলে এক জায়গায় বদলালেই চলে।"],
    },
    {
      q: ["The query contains `reviews @include(if: $long) { text }`, and `$long` is false. What is in the answer?", "Query-তে আছে `reviews @include(if: $long) { text }`, আর `$long`-এর মান false। উত্তরে কী থাকবে?"],
      a: [["No key `reviews`", "`reviews` Key-টিই থাকবে না"], ["`reviews` with null", "`reviews`, মান null"], ["`reviews` with an empty list", "`reviews`, ভেতরে ফাঁকা তালিকা"]],
      why: ["The field is treated as if it weren't in the query, so its resolver doesn't run either.", "Field-টি যেন Query-তে লেখাই হয়নি, এমনভাবে ধরা হয়। তাই এর Resolver-ও চলে না।"],
    },
  ],
  resolvers: [
    {
      q: ["`Author.books` has a resolver. Which argument contains the author?", "`Author.books`-এর একটি Resolver আছে। কোন Argument-এ লেখককে পাওয়া যায়?"],
      a: [["The first, `parent`", "প্রথমটি, `parent`"], ["The second, `args`", "দ্বিতীয়টি, `args`"], ["The third, `context`", "তৃতীয়টি, `context`"]],
      why: ["`parent` is the result of the field above. `args` has only the arguments of this field.", "ওপরের Field-এর ফলাফলই `parent`। `args`-এ থাকে শুধু এই Field-এর Argument।"],
    },
    {
      q: ["The type `Book` has a field `title`, but there is no resolver for it. What happens?", "`Book` Type-এ `title` Field আছে, কিন্তু তার কোনো Resolver নেই। কী হবে?"],
      a: [["GraphQL takes `book.title`", "GraphQL `book.title` নেয়"], ["The field is always null", "Field-টি সব সময় null হয়"], ["The server doesn't start", "সার্ভার চালুই হয় না"]],
      why: ["Without a resolver, GraphQL reads the property with the same name. You write one only where a value must be found or worked out.", "Resolver না থাকলে GraphQL একই নামের Property পড়ে। মান খুঁজতে বা হিসাব করতে হলেই শুধু Resolver লিখতে হয়।"],
    },
    {
      q: ["A client asks for `{ authors { name } }`. Does the resolver of `Author.books` run?", "Client চেয়েছে `{ authors { name } }`। `Author.books`-এর Resolver কি চলবে?"],
      a: [["No, nobody asked for it", "না, কেউ তা চায়নি"], ["Yes, once for each author", "হ্যাঁ, প্রত্যেক লেখকের জন্য একবার"], ["Yes, once for the whole list", "হ্যাঁ, পুরো তালিকার জন্য একবার"]],
      why: ["Only the resolvers of the chosen fields run. That is why each resolver should load only its own data.", "শুধু চাওয়া Field-গুলোর Resolver চলে। এ কারণেই প্রতিটি Resolver-এর শুধু নিজের তথ্য লোড করা উচিত।"],
    },
  ],
  mutations: [
    {
      q: ["Which name fits a mutation best?", "Mutation-এর জন্য কোন নামটি সবচেয়ে মানায়?"],
      a: ["`placeOrder`", "`ordersTable`", "`getNewOrder`"],
      why: ["The name says what the person does. A mutation isn't a table, and it isn't for reading.", "নামটি বলে ব্যবহারকারী কী করছেন। Mutation কোনো টেবিল নয়, তথ্য পড়ার জন্যও নয়।"],
    },
    {
      q: ["A request contains `addReview` and then `placeOrder`. In the schema, both types have no `!`. The first one fails. What happens to the second?", "একটি অনুরোধে আগে `addReview`, পরে `placeOrder` আছে। Schema-তে দুটির Type-এই `!` নেই। প্রথমটি ব্যর্থ হলো। দ্বিতীয়টির কী হবে?"],
      a: [["It still runs", "সেটি তবু চলে"], ["It is skipped", "সেটি বাদ পড়ে"], ["It runs first next time", "পরের বার সেটি আগে চলে"]],
      why: ["The fields run one after the other, but they aren't a transaction. Things that belong together go into one mutation.", "Field-গুলো একটির পর একটি চলে, কিন্তু এগুলো Transaction নয়। যেসব কাজ একসঙ্গে হওয়া দরকার, সেগুলো একটি Mutation-এ রাখুন।"],
    },
    {
      q: ["After `addReview`, the page should show the new average rating. What is the easiest way?", "`addReview`-এর পরে পৃষ্ঠায় নতুন গড় রেটিং দেখাতে হবে। সবচেয়ে সহজ উপায় কোনটি?"],
      a: [["Ask for it in the mutation", "Mutation-এই সেটি চেয়ে নেওয়া"], ["Load the whole page again", "পুরো পৃষ্ঠা আবার লোড করা"], ["Work it out in the browser", "ব্রাউজারে হিসাব করে নেওয়া"]],
      why: ["A mutation gives back data like a query. `addReview(…) { book { rating } }` brings the new value with the answer.", "Mutation-ও Query-র মতো তথ্য ফেরত দেয়। `addReview(…) { book { rating } }` লিখলে উত্তরেই নতুন মান আসে।"],
    },
  ],
  "lists-and-null": [
    {
      q: ["The type of `books` is `[Book!]!`. Nothing was found. What comes back?", "`books`-এর Type হলো `[Book!]!`। কিছুই পাওয়া যায়নি। কী ফেরত আসবে?"],
      a: ["`[]`", "`null`", "`[null]`"],
      why: ["The outer `!` forbids null for the list, and the inner one forbids null in it. An empty list is allowed.", "বাইরের `!` থাকায় তালিকাটি null হতে পারে না, আর ভেতরের `!` থাকায় তালিকার কোনো মানও না। ফাঁকা তালিকায় বাধা নেই।"],
    },
    {
      q: ["`author: Author!` fails for one book, and the field `book: Book` allows null. What does the client see?", "একটি বইয়ের `author: Author!` ব্যর্থ হলো, আর `book: Book` null হতে পারে। Client কী দেখবে?"],
      a: [["`book` is null", "`book` হয় null"], ["`author` is null", "`author` হয় null"], ["`author` is an empty object", "`author` হয় ফাঁকা Object"]],
      why: ["Null isn't allowed at `author`, so it moves up to the next field that may be null. An error with the path comes too.", "`author`-এ null দেওয়া নিষেধ, তাই তা ওপরে উঠে এমন Field-এ যায় যেটি null হতে পারে। সঙ্গে `path`-সহ একটি ত্রুটিও আসে।"],
    },
    {
      q: ["Only staff may see `Query.orders`. Why is there no `!` behind its type?", "`Query.orders` শুধু কর্মীরা দেখতে পারেন। এর Type-এর পরে `!` নেই কেন?"],
      a: [["Other fields then still arrive", "তাতে অন্য Field-গুলো তবু আসে"], ["Customers then see the orders", "তাতে ক্রেতারাও অর্ডার দেখেন"], ["The list may then be longer", "তাতে তালিকা আরও লম্বা হতে পারে"]],
      why: ["For everybody else the field fails. With a `!`, the null would move up and take the whole answer with it.", "অন্যদের বেলায় Field-টি ব্যর্থ হয়। `!` থাকলে null ওপরে উঠে পুরো উত্তরটিই নষ্ট করত।"],
    },
  ],
  "input-types-and-enums": [
    {
      q: ["The schema has `input AddReviewInput { stars: Int! }`. A client sends 6 stars. Who notices?", "Schema-তে আছে `input AddReviewInput { stars: Int! }`। Client ৬ তারকা পাঠাল। ভুলটি কে ধরবে?"],
      a: [["Only your own code", "শুধু আপনার নিজের কোড"], ["The type `Int!`", "`Int!` Type-টি"], ["GraphiQL, before sending", "GraphiQL, পাঠানোর আগেই"]],
      why: ["6 is a correct `Int`. The schema knows types, but it doesn't know that stars go from 1 to 5.", "৬ একটি সঠিক `Int`। Schema শুধু Type চেনে, তারকা যে ১ থেকে ৫ পর্যন্ত হয় তা জানে না।"],
    },
    {
      q: ["`Genre` is an enum with `NOVEL` and `COOKING`. How do you write it in the query text?", "`Genre` একটি Enum, মান `NOVEL` ও `COOKING`। Query-র লেখায় এটি কীভাবে লিখবেন?"],
      a: ["`books(filter: { genre: NOVEL })`", "`books(filter: { genre: \"NOVEL\" })`", "`books(filter: { genre: Genre.NOVEL })`"],
      why: ["In a query, enum values have no quotation marks. In the JSON of the variables, they do.", "Query-তে Enum-এর মান উদ্ধৃতি চিহ্ন ছাড়া লিখতে হয়। তবে Variable-এর JSON-এ উদ্ধৃতি চিহ্ন লাগে।"],
    },
    {
      q: ["The filter `{ \"genre\": null }` arrives. What should the code expect?", "`{ \"genre\": null }` ফিল্টারটি এল। কোডকে কীসের জন্য তৈরি থাকতে হবে?"],
      a: [["That a field can be missing or null", "Field না-ও থাকতে পারে, null-ও হতে পারে"], ["That null always becomes the first value, `NOVEL`", "null সব সময় প্রথম মান `NOVEL` হয়ে যায়"], ["That the server refuses every null", "সার্ভার সব null ফিরিয়ে দেয়"]],
      why: ["Both are allowed for an optional field, and they aren't the same. The check `== null` catches both.", "ঐচ্ছিক Field-এ দুটিই চলে, তবে দুটি এক কথা নয়। `== null` শর্ত দিয়ে দুটিই ধরা যায়।"],
    },
  ],
  "interfaces-and-unions": [
    {
      q: ["`book` gives back the interface `Book`. How do you ask for `pages`, which only `PrintedBook` has?", "`book` থেকে `Book` Interface আসে। `pages` আছে শুধু `PrintedBook`-এ। সেটি কীভাবে চাইবেন?"],
      a: ["`... on PrintedBook { pages }`", "`PrintedBook { pages }`", "`pages(type: \"PrintedBook\")`"],
      why: ["This inline fragment applies only to printed books. For an audio book, the key is missing in the answer.", "এই Inline Fragment শুধু ছাপা বইয়ের বেলায় কাজ করে। অডিও বইয়ের উত্তরে Key-টি থাকে না।"],
    },
    {
      q: ["Suppose books and authors share no fields. One search should find both. What fits?", "ধরুন, বই ও লেখকের কোনো Field এক নয়। খোঁজার ফলাফলে দুটিই থাকবে। কোনটি মানায়?"],
      a: [["A union", "Union"], ["An interface", "Interface"], ["An enum", "Enum"]],
      why: ["A union joins types that have nothing in common. An interface needs shared fields.", "যেসব Type-এর মধ্যে মিল নেই, Union তাদের এক করে। Interface-এর জন্য একই Field থাকতে হয়।"],
    },
    {
      q: ["How does a website know which card to show for a search result?", "খোঁজার একটি ফলাফলের জন্য কোন কার্ড দেখাতে হবে, ওয়েবসাইট তা কীভাবে জানবে?"],
      a: [["It asks for `__typename`", "`__typename` চেয়ে নেয়"], ["It counts the fields", "Field-গুলো গুনে দেখে"], ["It reads the order of the list", "তালিকার ক্রম দেখে"]],
      why: ["Every type has this field. It contains the name of the type, such as `Author`.", "এই Field সব Type-এই আছে। এতে Type-এর নাম থাকে, যেমন `Author`।"],
    },
  ],
  errors: [
    {
      q: ["The answer has status 200, `data` and also `errors`. What does this mean?", "উত্তরের Status 200, সঙ্গে `data` ও `errors` দুটিই আছে। এর মানে কী?"],
      a: [["A part of the query failed", "Query-র একটি অংশ ব্যর্থ হয়েছে"], ["The query has a typing mistake", "Query-তে বানান ভুল আছে"], ["The data comes from an old cache", "তথ্য এসেছে পুরোনো Cache থেকে"]],
      why: ["Each error has a `path` to the field that failed. The other data is correct and can be shown.", "প্রতিটি ত্রুটির `path` বলে দেয় কোন Field ব্যর্থ হয়েছে। বাকি তথ্য ঠিক আছে, তা দেখানো যায়।"],
    },
    {
      q: ["“Sold out” is a normal result of `placeOrder`. Where does it belong?", "`placeOrder`-এর একটি স্বাভাবিক ফলাফল হলো “বই শেষ”। এটি কোথায় থাকা উচিত?"],
      a: [["In the schema, as a type", "Schema-তে, একটি Type হিসেবে"], ["In the server's log only", "শুধু সার্ভারের নিজের Log-এ"], ["In the answer's HTTP status, as 500", "উত্তরের HTTP Status-এ, 500 হিসেবে"]],
      why: ["With `union PlaceOrderResult = Order | OutOfStock`, every client can see that this can happen and how many copies are left.", "`union PlaceOrderResult = Order | OutOfStock` থাকলে সব Client দেখতে পায় যে এমনটি হতে পারে, আর কয়টি কপি আছে তা-ও জানতে পারে।"],
    },
    {
      q: ["The database password appears in the message of an unexpected error. What does the client get from Yoga?", "একটি অপ্রত্যাশিত ত্রুটির বার্তায় ডেটাবেসের পাসওয়ার্ড আছে। Yoga থেকে Client কী পায়?"],
      a: ["`Unexpected error.`", ["The full message", "পুরো বার্তাটি"], ["An empty answer", "একটি ফাঁকা উত্তর"]],
      why: ["Yoga hides unexpected errors and writes them into its own log. Only a `GraphQLError` reaches the client as it is.", "Yoga অপ্রত্যাশিত ত্রুটি আড়াল করে নিজের Log-এ লিখে রাখে। শুধু `GraphQLError` অবিকল Client-এর কাছে যায়।"],
    },
  ],
  pagination: [
    {
      q: ["Somebody reads page 1 of the newest orders. A new order arrives. What happens on page 2 with page numbers?", "কেউ নতুন অর্ডারের ১ নম্বর পৃষ্ঠা পড়ছেন, এমন সময় আরেকটি অর্ডার এল। পৃষ্ঠার নম্বর ব্যবহার করলে ২ নম্বর পৃষ্ঠায় কী হবে?"],
      a: [["One order appears again", "একটি অর্ডার আবার দেখা যাবে"], ["The page is empty", "পৃষ্ঠাটি ফাঁকা থাকবে"], ["The new order appears twice", "নতুন অর্ডারটি দুবার থাকবে"]],
      why: ["Everything moved down by one place. A cursor means “after this one”, so nothing is repeated.", "সবকিছু এক ঘর নিচে নেমে গেছে। Cursor মানে “এটির পর থেকে”, তাই কিছুই আবার আসে না।"],
    },
    {
      q: ["How does a client get the next page of a connection?", "Connection-এর পরের পৃষ্ঠা Client কীভাবে পায়?"],
      a: [["It sends `endCursor` as `after`", "`endCursor`-এর মান `after`-এ পাঠিয়ে"], ["It adds 1 to `totalCount`", "`totalCount`-এ ১ যোগ করে"], ["It sends `hasNextPage` as `first`", "`hasNextPage`-এর মান `first`-এ পাঠিয়ে"]],
      why: ["`pageInfo` contains `hasNextPage` and `endCursor`. The client sends the cursor back without reading it.", "`pageInfo`-তে `hasNextPage` ও `endCursor` থাকে। Client Cursor-টি না পড়েই ফেরত পাঠায়।"],
    },
    {
      q: ["A client asks for `books(first: 100000)`. What should the server do?", "Client চেয়েছে `books(first: 100000)`। সার্ভারের কী করা উচিত?"],
      a: [["Allow only a fixed maximum", "নির্দিষ্ট একটি সীমার বেশি না দেওয়া"], ["Send all books that it has", "যত বই আছে সব পাঠানো"], ["Send one book for each request", "প্রতি অনুরোধে একটি করে বই পাঠানো"]],
      why: ["The client chooses the number, so the server needs a largest page size. In this project it is 50.", "সংখ্যাটি ঠিক করে Client। তাই পৃষ্ঠার সর্বোচ্চ আকার সার্ভারকে ঠিক করে দিতে হয়। এই প্রকল্পে তা ৫০।"],
    },
  ],
  "context-and-authorization": [
    {
      q: ["The schema has `placeOrder(customerId: ID!, …)`. What is wrong with it?", "Schema-তে আছে `placeOrder(customerId: ID!, …)`। এতে সমস্যা কোথায়?"],
      a: [["Anyone can order as somebody else", "যে কেউ অন্যের নামে অর্ডার দিতে পারে"], ["An id can't be an argument", "id-কে Argument করা যায় না"], ["Mutations can't have arguments", "Mutation-এ Argument দেওয়া যায় না"]],
      why: ["The client can send any id. The server must take the person from the context, where the key was checked.", "Client যেকোনো id পাঠাতে পারে। তাই ব্যবহারকারী কে, সার্ভারকে তা নিতে হবে Context থেকে, যেখানে Key যাচাই হয়েছে।"],
    },
    {
      q: ["`Query.orders` checks the rights, but a review leads to the reviewer and then to `Person.orders`. What do you do?", "`Query.orders`-এ অনুমতি যাচাই হয়, কিন্তু রিভিউ থেকে রিভিউদাতা হয়ে `Person.orders`-এ যাওয়া যায়। কী করবেন?"],
      a: [["Check at `Person.orders` too", "`Person.orders`-এও যাচাই করব"], ["Limit all queries to two levels", "সব Query দুই ধাপে সীমিত রাখব"], ["Hide the field in GraphiQL", "GraphiQL-এ Field-টি লুকিয়ে রাখব"]],
      why: ["Many ways lead to the same data. The check belongs at the field or in the service that gives out the orders.", "একই তথ্যে পৌঁছানোর অনেক পথ থাকে। তাই যাচাই থাকতে হবে Field-এ, অথবা যে Service অর্ডার দেয় সেখানে।"],
    },
    {
      q: ["How often is the context created?", "Context কতবার তৈরি হয়?"],
      a: [["Once for each request", "প্রতিটি অনুরোধে একবার"], ["Once when the server starts", "সার্ভার চালুর সময় একবার"], ["Once for each resolver", "প্রতিটি Resolver-এর জন্য একবার"]],
      why: ["It contains who is asking, so two requests may never share it. All resolvers of one request get the same context.", "এতে লেখা থাকে কে অনুরোধ করছেন, তাই দুটি অনুরোধ এটি ভাগ করতে পারে না। একই অনুরোধের সব Resolver একই Context পায়।"],
    },
  ],
  "calling-from-the-browser": [
    {
      q: ["What does `fetch` need to send a query?", "`fetch` দিয়ে Query পাঠাতে কী লাগে?"],
      a: [["`POST` and JSON with `query`", "`POST` ও `query`-সহ JSON"], ["A client library such as Apollo", "Apollo-র মতো একটি Client Library"], ["A separate address for each query", "প্রতিটি Query-র আলাদা ঠিকানা"]],
      why: ["GraphQL travels over normal HTTP. Libraries add a cache and more comfort, but nothing depends on them.", "GraphQL সাধারণ HTTP দিয়েই চলে। Library থেকে Cache ও আরও কিছু সুবিধা মেলে, তবে সেগুলো ছাড়াও কাজ হয়।"],
    },
    {
      q: ["The code is `if (response.ok) show(data.orders.edges)`. The person isn't staff. What happens?", "কোডটি হলো `if (response.ok) show(data.orders.edges)`। ব্যবহারকারী কর্মী নন। কী হবে?"],
      a: [["It crashes, `orders` is null", "প্রোগ্রাম থেমে যায়, `orders` হলো null"], ["Nothing happens, `response.ok` is false", "কিছুই হয় না, কারণ `response.ok` হলো false"], ["It shows an empty list of orders", "অর্ডারের ফাঁকা তালিকা দেখায়"]],
      why: ["The request itself worked, so the status is 200. The problem is in `errors`, and the code must look there too.", "অনুরোধটি নিজে সফল, তাই Status 200। সমস্যার কথা আছে `errors`-এ, কোডকে সেখানেও দেখতে হবে।"],
    },
    {
      q: ["A client library stores each object by `__typename` and `id`. What is the gain?", "একটি Client Library প্রতিটি Object `__typename` ও `id` দিয়ে জমা রাখে। লাভ কী?"],
      a: [["A new price appears everywhere", "নতুন দাম সব জায়গায় দেখা যায়"], ["The server works without a schema", "সার্ভার Schema ছাড়াই কাজ করতে পারে"], ["Private fields become visible", "গোপন Field দেখা যায়"]],
      why: ["All parts of the page read the same stored book. When one answer changes it, all parts show the new value.", "পৃষ্ঠার সব অংশ জমা রাখা একই বই থেকে পড়ে। কোনো উত্তরে সেটি বদলালে সবখানেই নতুন মান দেখা যায়।"],
    },
  ],
  "n-plus-one-and-dataloader": [
    {
      q: ["50 books are loaded, and the author of each one is looked up separately. How many lookups are there?", "৫০টি বই লোড হলো, তারপর প্রতিটির লেখককে আলাদা করে খোঁজা হলো। মোট কতবার খোঁজা হলো?"],
      a: [["51", "৫১ বার"], ["50", "৫০ বার"], ["2", "২ বার"]],
      why: ["One for the list and one for each book. That is the N+1 problem. With DataLoader there are 2.", "তালিকার জন্য একবার, আর প্রতিটি বইয়ের জন্য একবার করে। এটিই N+1 সমস্যা। DataLoader থাকলে লাগে ২ বার।"],
    },
    {
      q: ["The function of a loader gets the ids `[3, 1, 2]`. The database gives back the rows 1 and 3. What must the function return?", "Loader-এর Function পেল `[3, 1, 2]` id। ডেটাবেস দিল ১ ও ৩ নম্বর সারি। Function-টিকে কী ফেরত দিতে হবে?"],
      a: ["`[row3, row1, null]`", "`[row1, row3]`", "`[row1, null, row3]`"],
      why: ["The result needs the same length and the same order as the ids. A missing row becomes null.", "ফলাফলের দৈর্ঘ্য ও ক্রম id-গুলোর মতোই হতে হবে। যে সারি পাওয়া যায়নি, তার জায়গায় null বসে।"],
    },
    {
      q: ["A loader is created once at the top of a file. What goes wrong?", "ফাইলের শুরুতে একবারই একটি Loader তৈরি করা হলো। সমস্যা কী?"],
      a: [["People see old data", "মানুষ পুরোনো তথ্য দেখেন"], ["Nothing is ever loaded", "কখনো কিছুই লোড হয় না"], ["Each id is loaded twice", "প্রতিটি id দুবার লোড হয়"]],
      why: ["A loader remembers everything and never forgets. Create new ones for each request, where the context is made.", "Loader সব মনে রাখে, কিছুই ভোলে না। তাই Context তৈরির জায়গায় প্রতিটি অনুরোধের জন্য নতুন Loader বানান।"],
    },
  ],
  subscriptions: [
    {
      q: ["Which task fits a subscription best?", "Subscription সবচেয়ে মানায় কোন কাজে?"],
      a: [["Showing where a rider is now", "ডেলিভারির লোক এখন কোথায় তা দেখানো"], ["Loading the list of all books", "সব বইয়ের তালিকা লোড করা"], ["Sending the owner a report once a month", "মালিককে মাসে একবার বিক্রির প্রতিবেদন পাঠানো"]],
      why: ["Small changes come often, and somebody is waiting for them. For the rest, a query or a scheduled task is enough.", "এখানে ছোট ছোট পরিবর্তন ঘন ঘন আসে, আর কেউ তার জন্য অপেক্ষা করেন। বাকিগুলোর জন্য Query বা নির্ধারিত সময়ের কাজই যথেষ্ট।"],
    },
    {
      q: ["The shop runs on two servers with a PubSub in memory. A customer is connected to server A, and an order arrives at server B. What happens?", "দোকানের দুটি সার্ভার, PubSub আছে মেমোরিতে। ক্রেতা যুক্ত A সার্ভারে, আর অর্ডার এল B সার্ভারে। কী হবে?"],
      a: [["The customer sees no change", "ক্রেতা কোনো পরিবর্তন দেখবেন না"], ["The customer moves to server B", "ক্রেতা B সার্ভারে চলে যাবেন"], ["The order is refused", "অর্ডারটি ফেরত যাবে"]],
      why: ["Each process knows only its own events. Several servers need a shared PubSub, for example with Redis.", "প্রতিটি Process শুধু নিজের Event-এর খবর জানে। একাধিক সার্ভারের জন্য সবার একটি PubSub লাগে, যেমন Redis দিয়ে।"],
    },
    {
      q: ["What is the difference between `subscribe` and `resolve`?", "`subscribe` ও `resolve`-এর পার্থক্য কী?"],
      a: [["`subscribe` runs once, `resolve` for each event", "`subscribe` চলে একবার, `resolve` প্রতিটি Event-এ"], ["`subscribe` runs for each event, `resolve` once", "`subscribe` চলে প্রতিটি Event-এ, `resolve` একবার"], ["`subscribe` is for people, `resolve` for programs", "`subscribe` মানুষের জন্য, `resolve` প্রোগ্রামের জন্য"]],
      why: ["`subscribe` opens the stream of events. `resolve` then turns each event into an answer.", "`subscribe` Event-এর ধারাটি খোলে। এরপর `resolve` প্রতিটি Event-কে উত্তরে রূপ দেয়।"],
    },
  ],
  "limits-and-safety": [
    {
      q: ["Why isn't it enough to count the requests of each visitor?", "প্রত্যেক ব্যবহারকারীর অনুরোধ গোনাই যথেষ্ট নয় কেন?"],
      a: [["One query can be very heavy", "একটি Query-ই খুব ভারী হতে পারে"], ["A server can't count requests", "সার্ভার অনুরোধের সংখ্যা গুনতে পারে না"], ["GraphQL sends no requests", "GraphQL-এ অনুরোধ যায় না"]],
      why: ["A short query can go from books to authors and back many times. So the server measures depth and cost.", "ছোট একটি Query-ও বই থেকে লেখক, আবার লেখক থেকে বইয়ে বহুবার যেতে পারে। তাই সার্ভার গভীরতা ও খরচ মেপে দেখে।"],
    },
    {
      q: ["A query contains the same expensive field 1,000 times, each with an alias. Which limit stops it?", "একটি Query-তে একই ভারী Field ১,০০০ বার আছে, প্রতিবার আলাদা Alias দিয়ে। কোন সীমা এটি আটকাবে?"],
      a: [["The limit for the cost", "খরচের সীমা"], ["The limit for the depth", "গভীরতার সীমা"], ["The limit for the page size", "পৃষ্ঠার আকারের সীমা"]],
      why: ["The query is wide, not deep. The cost adds up all fields, so 1,000 aliases are expensive.", "Query-টি গভীর নয়, চওড়া। খরচে সব Field যোগ হয়, তাই ১,০০০ Alias-এর খরচ অনেক বেশি।"],
    },
    {
      q: ["Only your own website uses the API. What protects it best from foreign queries?", "API শুধু আপনার নিজের ওয়েবসাইট ব্যবহার করে। অচেনা Query ঠেকাতে সবচেয়ে ভালো উপায় কোনটি?"],
      a: [["Accepting only stored queries", "শুধু জমা রাখা Query নেওয়া"], ["Turning off the GraphiQL page", "GraphiQL-এর পৃষ্ঠা বন্ধ করে দেওয়া"], ["Using a longer address", "ঠিকানা আরও লম্বা করা"]],
      why: ["With trusted documents, the server knows the queries of the website and refuses all others. A hidden page or address protects nothing.", "Trusted Document ব্যবহার করলে সার্ভার ওয়েবসাইটের Query-গুলো চেনে, বাকি সব ফিরিয়ে দেয়। পৃষ্ঠা বা ঠিকানা লুকিয়ে সুরক্ষা মেলে না।"],
    },
  ],
  "schema-evolution": [
    {
      q: ["Which change is safe for all old clients?", "কোন পরিবর্তনে পুরোনো কোনো Client-এর সমস্যা হয় না?"],
      a: [["Adding the field `stock`", "`stock` Field যোগ করা"], ["Renaming `price` to `cost`", "`price`-এর নাম বদলে `cost` করা"], ["Adding a required argument", "বাধ্যতামূলক একটি Argument যোগ করা"]],
      why: ["Clients get only what they name, so nobody notices a new field. The other two break queries that worked before.", "Client শুধু যার নাম লেখে তা-ই পায়, তাই নতুন Field কেউ টেরও পায় না। বাকি দুটিতে আগের চলা Query অচল হয়ে যায়।"],
    },
    {
      q: ["What does `isAvailable: Boolean! @deprecated(reason: \"Use stock.\")` do?", "`isAvailable: Boolean! @deprecated(reason: \"Use stock.\")` লিখলে কী হয়?"],
      a: [["The field works, but tools warn", "Field কাজ করে, তবে টুল সতর্ক করে"], ["The field gives back only null", "Field থেকে শুধু null আসে"], ["The server refuses the field", "সার্ভার Field-টি ফিরিয়ে দেয়"]],
      why: ["It is a sign for developers. The field is removed later, when nobody asks for it any more.", "এটি ডেভেলপারদের জন্য একটি সংকেত। পরে কেউ আর না চাইলে Field-টি মুছে ফেলা হয়।"],
    },
    {
      q: ["Your website no longer uses `rating`. May you delete it now?", "আপনার ওয়েবসাইট আর `rating` ব্যবহার করে না। এখনই কি মুছে ফেলা যাবে?"],
      a: [["Only if no other client asks for it", "অন্য কোনো Client না চাইলে তবেই"], ["Yes, because your website was changed", "হ্যাঁ, ওয়েবসাইট তো বদলানো হয়েছে"], ["No, fields can never be deleted", "না, Field কখনোই মোছা যায় না"]],
      why: ["Old versions of a phone app can still send the old query. Count on the server who uses the field.", "ফোনের পুরোনো অ্যাপ এখনো আগের Query পাঠাতে পারে। কে Field-টি ব্যবহার করছে, সার্ভারে তা গুনে দেখুন।"],
    },
  ],
  testing: [
    {
      q: ["Why send a real query in a test instead of calling the resolver directly?", "পরীক্ষায় সরাসরি Resolver না ডেকে সত্যিকারের Query পাঠানো ভালো কেন?"],
      a: [["Schema and context are tested too", "Schema ও Context-ও পরীক্ষা হয়"], ["Resolvers can't be called directly", "Resolver সরাসরি ডাকা যায় না"], ["The test then needs no data", "তখন পরীক্ষায় কোনো তথ্য লাগে না"]],
      why: ["The query goes the same way as in real use. The test also stays the same when you rewrite the code behind it.", "আসল ব্যবহারে Query যে পথে যায়, এখানেও সে পথেই যায়। ভেতরের কোড নতুন করে লিখলেও পরীক্ষা একই থাকে।"],
    },
    {
      q: ["A test asks for `{ me { name } orders { totalCount } }` and checks only `data.me.name`. What can it miss?", "একটি পরীক্ষা `{ me { name } orders { totalCount } }` চায়, কিন্তু মেলায় শুধু `data.me.name`। কী চোখ এড়িয়ে যেতে পারে?"],
      a: [["That `orders` failed", "`orders` ব্যর্থ হয়েছে"], ["That the name is wrong", "ভুল নাম এসেছে"], ["That the server is down", "সার্ভার বন্ধ হয়ে আছে"]],
      why: ["Data and errors can come together. Where all should be fine, check that `errors` is `undefined`.", "তথ্য ও ত্রুটি একসঙ্গে আসতে পারে। যেখানে সব ঠিক থাকার কথা, সেখানে দেখুন `errors` যেন `undefined` হয়।"],
    },
    {
      q: ["Which test notices that somebody forgot the loader for authors?", "কেউ লেখকের জন্য Loader ব্যবহার করতে ভুলে গেছেন। কোন পরীক্ষায় তা ধরা পড়বে?"],
      a: [["One that counts the lookups", "যেটি কতবার খোঁজা হলো তা গোনে"], ["One that compares the names", "যেটি নামগুলো মিলিয়ে দেখে"], ["One that sends a wrong key", "যেটি ভুল Key পাঠায়"]],
      why: ["The answer is the same with and without a loader. Only the number of lookups shows the difference.", "Loader থাকুক বা না থাকুক, উত্তর একই আসে। পার্থক্য বোঝা যায় শুধু কতবার খোঁজা হলো তা দেখে।"],
    },
  ],
};
