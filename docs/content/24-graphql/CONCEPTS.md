# GraphQL concepts

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

GraphQL is a language for asking an API for data. The client writes down which fields it needs, and the answer has exactly that shape. These concepts come from the API of a bookshop in Dhaka, with books, reviews and orders.

<!-- contents -->
**Beginner:** [What GraphQL Is](#what-graphql-is) · [Schema and Types](#schema-and-types) · [Queries](#queries) · [Arguments and Variables](#arguments-and-variables) · [Aliases and Fragments](#aliases-and-fragments) · [Resolvers](#resolvers) · [Mutations](#mutations)

**Intermediate:** [Lists and Null](#lists-and-null) · [Input Types and Enums](#input-types-and-enums) · [Interfaces and Unions](#interfaces-and-unions) · [Errors](#errors) · [Pagination](#pagination) · [Context and Authorization](#context-and-authorization) · [Calling It from the Browser](#calling-it-from-the-browser)

**Advanced:** [The N+1 Problem and DataLoader](#the-n1-problem-and-dataloader) · [Subscriptions](#subscriptions) · [Limits and Safety](#limits-and-safety) · [Schema Evolution](#schema-evolution) · [Testing](#testing)
<!-- /contents -->

## What GraphQL Is
<!-- id: what-graphql-is; level: beginner -->

In a REST API, each address gives a fixed answer. A page that shows a book, its author and three reviews may need three requests, and each answer also carries fields that nobody shows. These problems have names: **under-fetching** and **over-fetching**.

**GraphQL** is a language for such requests. The client sends a **query** that names the fields it needs. The server answers with JSON of the same shape. There is usually one address, `/graphql`, and the query travels there as text in a `POST` request.

| | REST | GraphQL |
|---|---|---|
| Addresses | One for each thing | One for everything |
| Who chooses the fields | The server | The client |
| Description of the API | Written separately | Built in, the **schema** |

GraphQL is not a database and not a library. It is a specification, and there are servers for it in many languages. This project uses JavaScript with GraphQL Yoga.

<!-- example -->
### Real-world example: a book with its author and one review

```graphql GraphiQL
{
  book(id: "ferry") {
    title
    author { name }
    reviews(first: 1) { stars text }
  }
}
```

```json Answer
{
  "data": {
    "book": {
      "title": "The Ferry to Barishal",
      "author": { "name": "Farhana Kabir" },
      "reviews": [{ "stars": 4, "text": "A slow start and a wonderful end." }]
    }
  }
}
```

One request brings data about three things. The price isn't in the answer, because nobody asked for it.

<!-- mistake -->
### Common mistake: replacing every REST API with GraphQL

GraphQL needs a schema, resolvers and limits for large queries. For a small API with one client, or for file downloads, REST is often less work. GraphQL pays off when several clients, such as a website and a phone app, need different parts of connected data.

## Schema and Types
<!-- id: schema-and-types; level: beginner -->

The **schema** lists everything that a client can ask for. It is written in the **Schema Definition Language**, short SDL, which looks the same for every programming language.

An **object type**, such as `Author`, has **fields**, and each field has a type. In the end, every query arrives at simple values, the **scalars**:

| Scalar | Value |
|---|---|
| `Int`, `Float` | A whole number, a number with decimals |
| `String`, `Boolean` | A text, true or false |
| `ID` | A text or number that identifies something, always sent as text |

You can add scalars of your own. This project has `DateTime`, because GraphQL has no type for dates.

`!` means that the value is never null, and `[Book!]!` is a list of books. Three types are special: `Query`, `Mutation` and `Subscription` are the places where a request starts. A text in quotes above a field is its description, and tools such as GraphiQL show it.

<!-- example -->
### Real-world example: an author and the books

```graphql src/schema.graphql
type Author {
  id: ID!
  name: String!
  "Where the author lives, if we know it"
  city: String
  books: [Book!]!
}
```

The field `books` leads to another type, and `Book` has a field `author` that leads back. These connections form the **graph** in the name GraphQL. `city` has no `!`, because the shop doesn't know it for every author.

<!-- mistake -->
### Common mistake: copying the database tables

A column such as `author_id` helps the database, but the client wants the author. Write `author: Author!` instead of `authorId: ID!`. Design the schema for the people who use the API, and leave out what they must not see.

## Queries
<!-- id: queries; level: beginner -->

A **query** reads data. You start at a field of the type `Query`, and in curly brackets you choose fields of what comes back. This choice is called a **selection set**. It goes on until every branch ends at simple values. You can't write `author` alone, because an author is an object. Say which fields you want: `author { name }`.

A query can have a name: `query BookPage { … }`. The name appears in logs and error reports, so give one to every query in a real program. A simple query without a name may also leave out the word `query`.

The answer has the key `data`. If something went wrong, it also has `errors`. The server checks the query against the schema before it does any work. A field that doesn't exist is therefore an error, not an empty value, and then there is no `data` at all.

**GraphiQL** is a page for trying queries. Here it opens at `http://localhost:4000/graphql`. It completes names while you type and shows the whole schema.

<!-- example -->
### Real-world example: all authors with their books

```graphql GraphiQL
query AuthorList {
  authors {
    name
    city
    books {
      title
      price
    }
  }
}
```

Each author arrives with a list of books. For an author without a known city, `city` is `null`. In REST, this page could need one request for the authors and another one for each author's books.

<!-- mistake -->
### Common mistake: looking for "give me all fields"

SQL has `SELECT *`, but GraphQL has nothing like it. That is on purpose: the server can see which fields are really used, and new fields never make old answers larger. Ask only for what the page shows, even if GraphiQL makes it easy to add more.

## Arguments and Variables
<!-- id: arguments-and-variables; level: beginner -->

A field can take **arguments** in round brackets, like a function: `book(id: "ferry")`. Every field can have them, also deep inside a query, such as `reviews(first: 3)`. The schema says which arguments exist, which type they have, and what happens without them: `first: Int! = 5` has the **default value** 5.

In a program, the values change with each request. For this there are **variables**. The query stays the same text, and the values travel next to it as JSON. It takes three steps:

1. Declare the variable with its type after the name of the query: `query BookPage($id: ID!)`.
2. Use it in the query: `book(id: $id)`.
3. Send the values: `{ "id": "ferry" }`.

The server checks the values against the declared types. `$id: ID!` must be sent. `$count: Int = 3` may be left out, and then it is 3.

<!-- example -->
### Real-world example: one query for every book page

```graphql GraphiQL
query BookPage($id: ID!, $count: Int! = 3) {
  book(id: $id) {
    title
    reviews(first: $count) {
      stars
      text
    }
  }
}
```

```json Variables
{ "id": "ferry" }
```

The website uses this query for all books and changes only the variables. In GraphiQL, you write them in the field "Variables" below the query.

<!-- mistake -->
### Common mistake: putting values into the query text

`` `{ book(id: "${id}") { title } }` `` works until somebody types a quotation mark. Then the query breaks, or a visitor adds fields of their own. That is an **injection**, as in SQL. A variable is only ever a value. The query text also stays the same, so the server can keep it in its cache.

## Aliases and Fragments
<!-- id: aliases-and-fragments; level: beginner -->

The names of the fields become the keys of the answer. If you ask for `book` twice with different ids, both want the same key, and the server refuses the query. An **alias** gives a field another name in the answer: `left: book(id: "ferry")`.

A **fragment** is a named group of fields that you can use in several places. It belongs to one type, written after `on`, and three dots insert it: `...BookCard`. If the card needs one more field, you change it in one place. Many teams keep each fragment next to the component that shows its data.

Two **directives** turn fields on and off with a variable: `reviews @include(if: $withReviews)` and `reviews @skip(if: $short)`. The query text stays the same.

<!-- example -->
### Real-world example: comparing two books

```graphql GraphiQL
query Compare($left: ID!, $right: ID!) {
  left: book(id: $left) { ...BookCard }
  right: book(id: $right) { ...BookCard }
}

fragment BookCard on Book {
  title
  price
  author { name }
}
```

```json Variables
{ "left": "ferry", "right": "letters" }
```

The answer has the keys `left` and `right`, and both have the same fields. Without the fragment, the list of fields would stand there twice, and sooner or later the two would differ.

<!-- mistake -->
### Common mistake: one giant fragment for everything

A fragment `AllBookFields` that every page uses brings back over-fetching. The list of books then loads all reviews, although it shows only titles. Write small fragments that match one part of the page.

## Resolvers
<!-- id: resolvers; level: beginner -->

The schema says what exists. A **resolver** is the function that gets the value of one field. GraphQL starts at `Query`, calls the resolver, and continues with the fields inside the result until it reaches simple values.

Every resolver receives four arguments:

| Argument | Contains |
|---|---|
| `parent` | The result of the field above, such as the book |
| `args` | The arguments of this field |
| `context` | Things for the whole request, such as the person who asks |
| `info` | Details about the query, rarely needed |

You don't write a resolver for every field. Without one, GraphQL takes the property with the same name: for `title`, it takes `book.title`. You write one when the value has to be found or calculated. A resolver may return a promise, and GraphQL waits for it. Resolvers run only for fields that the query asks for.

<!-- example -->
### Real-world example: from the author to the books

```js src/resolvers/query.js
authors: (parent, args, { catalog }) => catalog.listAuthors(),

book: (parent, { id }, { load }) => load.book.load(id),
```

```js src/resolvers/types.js
Author: {
  books: (author, args, { load }) => load.booksByAuthor.load(author.id),
},
```

For `{ authors { name books { title } } }`, the resolver `authors` runs once. Then `books` runs for each author, with that author as `parent`. `name` and `title` need no code.

<!-- mistake -->
### Common mistake: loading everything in the first resolver

If `authors` also loads all books, it does this work even when the client only wants names. Load in each resolver only what its own field needs. The next resolver does the rest, if anybody asks for it.

## Mutations
<!-- id: mutations; level: beginner -->

A **mutation** changes data: it places an order or adds a review. It looks like a query, but starts with the word `mutation`, and its fields come from the type `Mutation`. Name each one after what the person does, such as `placeOrder`, not `updateOrdersTable`.

A mutation also returns data. Ask for the fields that have changed, and the page can show the new state without a second request.

There is one difference in how they run. The fields of a query may run at the same time. The fields directly under `mutation` run **one after the other**, in the order in which you wrote them. If the first one fails, the second one still runs, unless the type of the first one ends with `!`. They are not a transaction.

Many mutations take one argument called `input`, which holds all values. Then the variable in the client is one object, and a new optional value needs no new argument.

<!-- example -->
### Real-world example: adding a review

```graphql GraphiQL
mutation Review($input: AddReviewInput!) {
  addReview(input: $input) {
    stars
    book { rating }
  }
}
```

```json Variables
{ "input": { "bookId": "ferry", "stars": 5, "text": "Read it on a boat." } }
```

The answer already contains the new average of the book. This mutation needs a key. In GraphiQL, write `{ "Authorization": "Bearer nusrat-change-this-to-a-long-random-value" }` in the field "Headers".

<!-- mistake -->
### Common mistake: changing data in a query

A field such as `Query.markAsRead` works in a test, but browsers and caches may repeat or skip queries, and Yoga accepts them with `GET` as well. Everything that changes data belongs under `Mutation`.

## Lists and Null
<!-- id: lists-and-null; level: intermediate -->

In GraphQL, a field may be null unless you add `!`. For lists, there are two places for it:

| Type | The list may be null | A value in it may be null |
|---|---|---|
| `[Book]` | yes | yes |
| `[Book!]` | yes | no |
| `[Book!]!` | no | no |

`[Book!]!` is the usual choice. If there are no books, the list is empty, not null.

What happens if a resolver fails or returns null for a field with `!`? GraphQL must not send null there, so it makes the field above null. If that one also has `!`, it goes up again, in the worst case to `data`. In this way, one broken field can remove the whole answer.

A `!` is therefore a promise. Use it for values that always exist, such as an id or a title. Leave it out where something can fail on its own or where not everybody may look, such as `orders`. For arguments, `!` means something else: the client must send a value, unless the schema has a default for it.

<!-- example -->
### Real-world example: which fields may be null

```graphql src/schema.graphql
  "One book, or null if no book has this id"
  book(id: ID!): Book
  "Books in alphabetical order, one page at a time"
  books(filter: BookFilter, first: Int! = 10, after: String): BookConnection!
```

If a visitor asks for `me`, `orders` and a book together, `orders` is null with an error, and the book still arrives. With `orders: OrderConnection!`, the visitor would get no data at all.

<!-- mistake -->
### Common mistake: `!` everywhere, because it looks safe

It is easy to add `!` to an output field later, because clients that expect null keep working. Removing it breaks clients that rely on the value. If you aren't sure, start without it.

## Input Types and Enums
<!-- id: input-types-and-enums; level: intermediate -->

An argument can be a whole object. Its type is written with `input` instead of `type`. The two are separate on purpose: an **input type** has no resolvers and can't contain normal object types. For a book, the client sends `bookId`, not a `Book`.

A field with `!` in an input must be sent. A default value such as `quantity: Int! = 1` makes it optional. For an optional field, "left out" and "null" are two different things: `{}` says nothing about the genre, and `{ "genre": null }` says explicitly that there is none. Your code should handle both.

An **enum** is a fixed list of names, such as `NOVEL` or `COOKING`. The server refuses everything else before your code runs, and GraphiQL suggests the names. In a query you write them without quotation marks, in the JSON of the variables with them.

If exactly one of several fields must be sent, add `@oneOf` to the input: `input BookBy @oneOf { id: ID, title: String }`.

<!-- example -->
### Real-world example: a filter for the book list

```graphql src/schema.graphql
"Conditions for the list of books. A book must meet all of them."
input BookFilter {
  genre: Genre
  maxPrice: Int
  titleContains: String
}
```

```js src/services/catalog.js
return this.#books.filter((book) =>
  (genre == null || book.genre === genre) &&
  (maxPrice == null || book.price <= maxPrice) &&
  contains(book.title, titleContains ?? ""));
```

`== null` is true for both `null` and `undefined`, so a condition that is missing or null doesn't filter anything.

<!-- mistake -->
### Common mistake: trusting the type to check the value

`stars: Int!` accepts 6, and also -1000. The schema checks the type, not the meaning. Rules such as "1 to 5 stars" or "at most 10 copies" still belong in your code, as in `addReview`.

## Interfaces and Unions
<!-- id: interfaces-and-unions; level: intermediate -->

Some fields can return different kinds of things. The shop sells printed books and audio books. Both have a title and a price, but only one has pages, and only the other has a narrator.

An **interface** describes the fields that several types share. Each type says `implements Book` and repeats these fields. A client can ask for them directly, without knowing the kind.

A **union** joins types that may have nothing in common: `union SearchResult = PrintedBook | AudioBook | Author`.

For fields that only one type has, the client uses an **inline fragment**: `... on PrintedBook { pages }`. The field `__typename` exists on every type and gives its name, so the website knows which card to show.

The server has to find out the type of each object. In this project, a function called `__resolveType` does that.

<!-- example -->
### Real-world example: a search that finds books and authors

```graphql GraphiQL
{
  search(text: "ferry") {
    __typename
    ... on Book { title price }
    ... on PrintedBook { pages }
    ... on AudioBook { minutes narrator }
    ... on Author { name }
  }
}
```

```js src/resolvers/types.js
const bookType = ({ format }) => (format === "audio" ? "AudioBook" : "PrintedBook");
```

`... on Book` works for both kinds at once, because both implement the interface. After `on`, you can write an object type, an interface or a union.

<!-- mistake -->
### Common mistake: one type with many empty fields

A single type `Book` with `pages`, `minutes` and `narrator`, where half of them are always null, seems easier. But then nobody can see which fields belong together, and each client has to guess. Two types say it clearly.

## Errors
<!-- id: errors; level: intermediate -->

There are three kinds of problems, and each needs its own way:

| Problem | Example | Answer |
|---|---|---|
| The request is wrong | A misspelled field | Only `errors`, no `data` |
| A field fails | No right to see `orders` | `data` with null there, plus `errors` |
| A normal result | The book is sold out | `data`, described in the schema |

Each error has a `message`, a `path` to the field and `extensions`, where servers put a `code` for programs. An answer can contain data and errors at the same time, and its HTTP status still says success, with Yoga 200. A client must therefore look at `errors`, not only at the status.

"Sold out" is not a failure. If it is only an error text, nobody finds it in the schema. A union as the result makes it visible: the client asks `... on OutOfStock` and shows how many copies are left.

An unexpected error could reveal secrets. Yoga replaces it with "Unexpected error." and writes the details to its log. With `NODE_ENV=development`, it also sends them to the client, so never use that setting on a public server. Only a `GraphQLError` reaches the client unchanged.

<!-- example -->
### Real-world example: an order that can't be filled

```graphql src/schema.graphql
union PlaceOrderResult = Order | OutOfStock
```

```js src/resolvers/mutation.js
if (missing) {
  return { __typename: "OutOfStock", message: `Only ${missing.stock} of "${missing.title}" left.`, book: missing };
}
return { __typename: "Order", ...order };
```

For a missing key or an unknown book, the code throws `problem("NOT_FOUND", …)` from `src/errors.js`. That creates a `GraphQLError` with a code.

<!-- mistake -->
### Common mistake: throwing away the data because of one error

A client that stops at the first entry in `errors` shows an empty page, although only the reviews are missing. Show the data that arrived, and use `path` to find the part that is missing.

## Pagination
<!-- id: pagination; level: intermediate -->

A list that can grow needs pages. With page numbers, the server skips a number of items. If a new order arrives while somebody reads, everything moves by one, and the next page repeats an order.

With a **cursor**, the client says "10 items after this one". A cursor is a bookmark: the position of an item, packed into a text. Clients should pass it on without reading it.

Many GraphQL APIs use the same form, the **connection**, which comes from Facebook's client Relay:

- `edges` is the list. Each edge has a `node`, the item itself, and its `cursor`.
- `pageInfo` says whether there is more (`hasNextPage`) and where to go on (`endCursor`).
- `first` and `after` are the arguments.

Client libraries know this form and can join the pages by themselves. The disadvantage of cursors: you can't jump to page 7.

<!-- example -->
### Real-world example: one page of books

```js src/pagination.js
const last = after == null ? null : fromCursor(after);
const rest = last === null ? items : items.filter((item) => positionOf(item) > last);
const edges = rest.slice(0, first).map((node) => ({ node, cursor: toCursor(positionOf(node)) }));
```

To get the next page, send `endCursor` as `after`. The cursor holds the position, not the number of the row. So it still works if the last order has left the list in the meantime. In SQL, the same idea is `WHERE (title, id) > (…) ORDER BY title, id LIMIT 10`.

<!-- mistake -->
### Common mistake: a list without a limit

`orders: [Order!]!` is fine in the first week. After a year, one query loads everything, and a change of the type breaks all clients. Give every list that can grow a connection from the start, and a largest page size. Here it is 50.

## Context and Authorization
<!-- id: context-and-authorization; level: intermediate -->

The **context** is an object that every resolver gets as its third argument. The server creates it anew for each request. It holds the person who is asking, the services and the loaders.

**Authentication** finds out who is asking. It happens once, when the context is created: the key in the header `Authorization` belongs to somebody, or the request is refused. Without a key, you are a visitor.

**Authorization** decides what this person may do. In a graph, that needs care, because there are many ways to the same data. You may protect `Query.orders`, but a review leads to its reviewer, and a reviewer has orders. So the check belongs to the field or to the service that hands out the data, not to the entrance.

Decide also what the client sees. `FORBIDDEN` says that something exists. For secret things, answer as if they didn't exist.

This project uses one key for each person. [Express API with login](../15-express-auth-api/README.md) shows a real login.

<!-- example -->
### Real-world example: orders are private on every way

```js src/resolvers/types.js
Person: {
  // Reviews lead to people as well, so the check belongs here and not only at `me`.
  async orders(person, page, { viewer, orders }) {
    if (requireViewer(viewer).id !== person.id) requireStaff(viewer);
    return paginate(await orders.list({ customerId: person.id }), newestFirst, page);
  },
},
```

`{ me { orders { totalCount } } }` works for Nusrat. If she asks for the orders of another reviewer, this field is null with the code `FORBIDDEN`. Staff may see both.

<!-- mistake -->
### Common mistake: taking the person's id from the arguments

`placeOrder(customerId: "nusrat")` lets anybody order in Nusrat's name. The client can send whatever it likes. Take the id from the context, because the server has checked it there.

## Calling It from the Browser
<!-- id: calling-from-the-browser; level: intermediate -->

You need no library to call a GraphQL API. It is a `POST` request with JSON that contains `query` and `variables`, so `fetch` is enough.

The header `Accept: application/graphql-response+json` asks for the newer form of the answer. With it, a query that the server can't run gets an error status, with Yoga 400. With plain `application/json`, the same answer may come with status 200.

If the page and the API have different addresses, the API must allow the page with [CORS](../06-node-express/CONCEPTS.md#cors).

In larger projects, a **client library** such as Apollo Client, urql or Relay does more:

- It keeps the answers in a cache. Apollo Client stores each object once, by `__typename` and `id`, so a new price appears everywhere on the page.
- It connects queries to components and shows loading and errors.
- It joins pages of a connection.

Tools such as GraphQL Code Generator read the schema and create TypeScript types for your queries.

<!-- example -->
### Real-world example: a small function for all queries

```js web/ask.js
  const { data, errors = [] } = await response.json();
  for (const { message, path } of errors) console.warn(path?.join(".") ?? "query", message);
  if (!data) throw new Error(errors[0]?.message ?? "The shop doesn't answer.");
  return data;
```

```js web/shop.js
const { books } = await ask(BOOKS, { after });
```

The function warns about errors in single fields and still returns the data. It throws only if there is no data at all. Open `http://localhost:4000` to see the page that uses it.

<!-- mistake -->
### Common mistake: checking only `response.ok`

With REST, a status of 200 means success. With GraphQL, the request can succeed while a field inside fails. `if (response.ok) show(data.orders.edges)` then crashes, because `orders` is null. Always look at `errors` too.

## The N+1 Problem and DataLoader
<!-- id: n-plus-one-and-dataloader; level: advanced -->

For `{ books { edges { node { author { name } } } } }`, the resolver `author` runs for every book. If each run asks the database, 50 books need 51 questions: 1 for the list and N for the authors. This is the **N+1 problem**. In GraphQL it appears quickly, because each resolver knows only its own book.

**DataLoader** solves it with two ideas:

- **Batching**: `load(id)` doesn't ask at once. It collects all ids that resolvers request at the same moment and calls your function once, with the whole list.
- **Caching**: a second `load` with the same id gets the same promise.

Your function gets a list of ids and must return a list of equal length, in the same order. A database promises neither, so you have to sort the rows yourself and put null where one is missing.

The cache has no time limit. Create new loaders for each request, or people see old data, or data that is meant for others.

<!-- example -->
### Real-world example: a loader for one item per id

```js src/loaders.js
const one = (find) => new DataLoader(async (ids) => {
  const found = new Map((await find(ids)).map((item) => [item.id, item]));
  return ids.map((id) => found.get(id) ?? null);
});
```

The server prints each lookup in the terminal. A query for all books with rating, author and reviews gives three lines: `a list of books`, `reviews of books` and `authors`. The number stays the same with 7 books or with 50.

<!-- mistake -->
### Common mistake: one loader for the whole server

If you create the loader at the top of a file, it never forgets. A price that changed an hour ago still appears with its old value, and the memory fills up. Create loaders where the context is created. After a change in the same request, call `clear(id)`, as `addReview` does here.

## Subscriptions
<!-- id: subscriptions; level: advanced -->

A **subscription** is a request whose answer goes on. The client asks once, and the server sends a new result each time something happens. The result has the shape of the query, as always.

On the server, a subscription field has two functions. `subscribe` runs once and gives back a stream of events, an **async iterator**. `resolve` runs for each event and turns it into the answer.

Between the mutation and the stream there is a **PubSub**: one side publishes to a topic, and the other side listens. The PubSub in this project lives in the memory of one process. With several servers, you need a shared one, for example with Redis.

The GraphQL specification doesn't say how the events travel. Yoga uses **Server-Sent Events**, one HTTP answer that stays open. Others use WebSockets.

Use subscriptions for small, frequent changes that people wait for. If "a minute old" is good enough, ask again every minute. That is much easier to run.

<!-- example -->
### Real-world example: the stock of one book, live

```js src/resolvers/subscription.js
    // Runs once and gives back the stream of events for this book.
    async subscribe(parent, { bookId }, { load, pubSub }) {
      const book = await load.book.load(bookId);
      if (book?.format !== "print") throw problem("NOT_FOUND", `There is no printed book "${bookId}".`);
      return pubSub.subscribe("stockChanged", bookId);
    },

    // Runs for each event. New loaders, because the old ones remember the old stock.
    resolve(bookId, args, context) {
      context.load = createLoaders(context.catalog);
      return context.load.book.load(bookId);
    },
```

In the browser, `new EventSource(url)` is enough to listen, as `web/ask.js` shows. Open the shop in two windows and order a book in one. The stock changes in both.

<!-- mistake -->
### Common mistake: checking the rights only at the start

A subscription can stay open for hours. In that time, somebody may lose their job or their access. For private data, check in `resolve` as well, for every event, and close connections whose login has expired.

## Limits and Safety
<!-- id: limits-and-safety; level: advanced -->

In GraphQL, the client writes the query, so it can also write a terrible one. Books have authors, authors have books, and so on, 20 levels deep. One short text can keep the server busy for minutes. Counting requests isn't enough here, because one request can be as heavy as a thousand.

Several limits work together. This project has the first four:

- **Size**: a body of at most 20 KB.
- **Depth**: at most 10 levels.
- **Cost**: at most 2,000 points. Each field counts as one point, multiplied by the estimated size of the lists around it. A field that is repeated with aliases counts each time.
- **Page size**: at most 50 items.
- **Time and requests**: stop slow database queries after a few seconds, and limit how many requests each visitor can send.

If only your own website uses the API, there is a stronger way: **trusted documents**. While you build the website, you store its queries on the server. In production, it accepts only these.

Switching off GraphiQL and introspection only hides the schema. It doesn't replace limits and authorization.

<!-- example -->
### Real-world example: a rule that runs before all resolvers

```js src/limits.js
OperationDefinition(operation) {
  const { depth, cost } = measure(operation.selectionSet, schema.getRootType(operation.operation));
  const refuse = (message) => context.reportError(new GraphQLError(message, { nodes: operation, extensions: { code: "QUERY_TOO_LARGE" } }));
  if (depth > maxDepth) refuse(`This query is ${depth} levels deep. The limit is ${maxDepth}.`);
  if (cost > maxCost) refuse(`This query costs ${cost} points. The limit is ${maxCost}.`);
},
```

It is a rule for GraphQL's own validation, like the one that finds misspelled fields. So a query that is too large is refused before a single book is loaded.

<!-- mistake -->
### Common mistake: counting only requests at the login

A limit of five login attempts per minute counts requests. With aliases, one request can try 1,000 passwords: `a1: login(…) a2: login(…)`. Count the attempts inside the resolver, not the requests in front of it.

## Schema Evolution
<!-- id: schema-evolution; level: advanced -->

REST APIs often get a new version, `/v2`. A GraphQL API usually keeps one schema and lets it grow. That works because clients get only what they name: a new field disturbs nobody.

| Change | Effect on clients |
|---|---|
| New type, field or optional argument | Safe |
| New value in an enum or a union | Risky: old clients don't know it |
| Field removed or renamed | Breaks |
| New required argument, `!` removed from an output field | Breaks |

To replace a field, go slowly:

1. Add the new field next to the old one.
2. Mark the old one with `@deprecated(reason: "…")` and name the replacement. Editors then cross it out, but it still works.
3. Watch who still uses it. The queries name every field, so the server can count.
4. Remove it when nobody asks for it any more.

A program should check this before every release, because people overlook such changes.

<!-- example -->
### Real-world example: comparing the schema with the last commit

```graphql src/schema.graphql
isAvailable: Boolean! @deprecated(reason: "Use `stock`. It also says how many are left.")
```

```js tools/check-schema.js
const changes = findSchemaChanges(buildSchema(before), buildSchema(after));
return {
  breaking: changes.filter(({ type }) => Object.hasOwn(BreakingChangeType, type)).map(({ description }) => description),
  other: changes.filter(({ type }) => !Object.hasOwn(BreakingChangeType, type)).map(({ description }) => description),
};
```

Delete a field from `schema.graphql` and run `npm run check:schema`. It prints `BREAKS CLIENTS: Field … was removed.` and ends with an error, so an automatic check on GitHub would stop there.

<!-- mistake -->
### Common mistake: forgetting the phone apps

You can update your website in a minute. An app stays on some phones for years, with its old queries inside. Before you remove a field, look at the real usage, not only at your own code.

## Testing
<!-- id: testing; level: advanced -->

The best place for most tests is the API itself: send a query and compare the answer. Such a test covers the schema, the resolvers, the context and the services together, and it still works after you rewrite the code behind them.

You need no server and no port. Yoga has a method `fetch` that takes a request and returns the response, all in memory. Each test creates its own shop, so no test can disturb another.

Test above all what the schema can't promise:

- **Rights**: ask for private fields as a visitor, a customer and staff, also on detours through the graph.
- **Errors**: a wrong value, a missing book, a field that fails while others arrive.
- **Number of lookups**: count them for a list, so that an N+1 problem can't return unnoticed.
- **Limits**: a query that is too deep must be refused.

The rules of a service, such as prices, can have small tests of their own, without GraphQL.

<!-- example -->
### Real-world example: counting the lookups

```js tests/server.test.js
test("many books need one lookup for each kind of data", async () => {
  const { ask, lookups } = openShop();
  const { data } = await ask("{ books { edges { node { title rating author { name } reviews { text } } } } }");

  assert.equal(data.books.edges.length, 7);
  assert.deepEqual(lookups, ["a list of books", "reviews of books", "authors"]);
});
```

`openShop` in `tests/helpers.js` creates a new shop and writes down each lookup. If somebody loads the author without the loader, `lookups` gets longer and the test fails.

<!-- mistake -->
### Common mistake: testing only `data`

A test that compares `data.book.title` also passes if the answer contains three errors. In tests of successful cases, check that `errors` is `undefined`. In tests of failures, compare the `code`, not the whole message, because texts change more often.
