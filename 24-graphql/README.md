# GraphQL

[English](README.md) | [বাংলা](README.bn.md)

The API of a bookshop in Dhaka, with one address for everything. Clients ask for exactly the fields they need: books, authors and reviews. With a key, customers place orders and staff look after them. A small web page shows how a browser uses the API and how the stock changes live.

**Step 2 of the [learning path](../LEARNING-PATH.md#step-2-typescript-and-apis).** Read first: [REST Basics](../06-node-express/CONCEPTS.md#rest-basics), [async/await with fetch](../03-javascript/CONCEPTS.md#asyncawait-with-fetch) and [Destructuring](../03-javascript/CONCEPTS.md#destructuring).

## How to run

You need [Node.js](https://nodejs.org/) 22.15 or newer.

```bash
cd 24-graphql
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:4000/graphql` in your browser. You see **GraphiQL**, a page for trying queries. Press the button with the triangle, and the names of three authors appear. GraphiQL loads its own program from the internet, so it needs a connection.

The web page of the shop is at `http://localhost:4000`.

The data is kept in memory, so it starts fresh each time the server restarts.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Starts the server and restarts it when you save a `.js` file. After a change in `schema.graphql`, stop it with Ctrl+C and start it again |
| `npm start` | Starts the server |
| `npm test` | Runs the tests |
| `npm run check:schema` | Compares the schema with your last commit and names changes that break clients |

## What you can ask for

| Field | Who | What it does |
|---|---|---|
| `authors`, `book(id)`, `books(filter, first, after)` | Everyone | Shows authors and books |
| `search(text)` | Everyone | Finds books and authors |
| `me` | Everyone | Shows who you are, or null without a key |
| `orders(status, first, after)` | Staff | Lists all orders, newest first |
| `addReview`, `placeOrder` | With a key | Adds a review, places an order |
| `changeOrderStatus` | Staff | Moves an order to its next status |
| `stockChanged(bookId)` | Everyone | Sends the new stock of a book, live |

To order as the customer Nusrat, open the field "Headers" at the bottom of GraphiQL and write her key from `.env`:

```json Headers
{ "Authorization": "Bearer nusrat-change-this-to-a-long-random-value" }
```

Then send this:

```graphql GraphiQL
mutation {
  placeOrder(input: { area: INSIDE_DHAKA, items: [{ bookId: "ferry", quantity: 2 }] }) {
    ... on Order { id status total }
    ... on OutOfStock { message }
  }
}
```

The order costs ৳960: two books at ৳450 and ৳60 for the delivery. For staff, use the other key.

## Read the code in this order

Follow the query `{ authors { name books { title } } }` through the code:

1. [`src/schema.graphql`](src/schema.graphql): everything that a client can ask for.
2. [`src/app.js`](src/app.js): connects the schema with the code, and creates the context for each request.
3. [`src/limits.js`](src/limits.js): refuses a query that asks for too much.
4. [`src/resolvers/query.js`](src/resolvers/query.js): the first resolver, `authors`, gets the list.
5. [`src/resolvers/types.js`](src/resolvers/types.js): `Author.books` runs for each author.
6. [`src/loaders.js`](src/loaders.js): collects the ids of all authors and asks for their books once.
7. [`src/services/catalog.js`](src/services/catalog.js): finds the books.

## Files

| File | What it contains |
|---|---|
| `src/schema.graphql` | The schema: all types and fields |
| `src/app.js` | Puts all the parts together |
| `src/server.js` | Starts and stops the server |
| `src/config/env.js` | Reads and checks the settings |
| `src/resolvers/` | Queries, mutations, subscriptions and the fields of the types |
| `src/services/` | The shop's rules for books and orders |
| `src/auth.js` | Who is asking, and what this person may do |
| `src/loaders.js` | One lookup for many ids, with DataLoader |
| `src/pagination.js` | Pages with cursors |
| `src/limits.js` | Limits for the depth and the cost of a query |
| `src/errors.js` | Errors that the client may see |
| `src/data/` | Invented authors, books, reviews and people |
| `web/` | The web page, without a framework |
| `tools/check-schema.js` | Finds changes that break clients |
| `tests/` | Tests that send real queries |
| `CONCEPTS.md` | Every GraphQL concept used here, explained |

## Try it

1. Write `titel` instead of `title` in a query. GraphiQL marks the mistake before you send it, and the server suggests the right name.
2. Ask for all books with author and rating, and look at the terminal. There is one line `lookup:` for each kind of data, not one for each book.
3. Open the shop in two windows, choose "The Ferry to Barishal" in both and order it in one, with Nusrat's key. The stock changes in both windows.
4. Ask for `{ me { name } orders { totalCount } }` without a key. One field fails, and the other one still gives an answer.
5. In `src/schema.graphql`, delete the line `narrator: String!` from `AudioBook`, and run `npm run check:schema`. The schema must be in a Git commit for this.

## Use it in your project

1. Copy this folder. Begin with `src/schema.graphql` and describe your own data there, then write the resolvers.
2. Replace the lists in `src/services/` with a database. Each `find…` method already takes many ids at once, which fits `WHERE id = ANY(…)` in SQL.
3. Before real customers use it, give everybody a real login instead of a fixed key, add HTTPS, and limit how many requests one visitor can send. The [Express API with login](../15-express-auth-api/README.md) shows how a login works. If yours uses cookies, also protect the API against [CSRF](../15-express-auth-api/CONCEPTS.md#csrf-and-xss), because Yoga accepts requests from plain HTML forms too.
4. Set `NODE_ENV=production` on the server. GraphiQL is then switched off.

---

**Next:** [PostgreSQL](../14-postgresql/README.md), or go back to the [learning path](../LEARNING-PATH.md).
