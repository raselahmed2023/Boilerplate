# REST or GraphQL: the same screen from both
<!-- date: 2026-12-26; tutorials: express, graphql -->

Load one screen from a REST API and from a GraphQL API. Compare requests, bytes and waiting time, and learn when each is the better choice.

## The screen

A shop has a page called "My orders". It shows the customer's name and her last three orders. For each order it shows the number, the status, the total and the names of the products.

The data comes from an **API**, the part of a server that other programs talk to. Both APIs below ran on the same small server with the same data.

## REST: one address for each thing

In a [REST API](../../06-node-express/CONCEPTS.md#rest-basics), every kind of thing has its own address. The page collects what it needs:

```js
const [customer, orders] = await Promise.all([
  get("/api/customers/7"),
  get("/api/customers/7/orders?limit=3"),
]);

// The products are known only after the orders have arrived.
const ids = new Set(orders.flatMap((order) => order.items.map((item) => item.productId)));
const products = await Promise.all([...ids].map((id) => get(`/api/products/${id}`)));
```

`get` is a small helper that calls `fetch` and reads the JSON. This takes six requests in two rounds. The answers also contain things that the page never shows, such as the customer's address and long product descriptions. This is called **overfetching**.

A good REST API can do better. The server adds the product names to the orders when the page asks for them:

```js
get("/api/customers/7/orders?limit=3&include=products");
```

Now two requests are enough, and they run at the same time.

## GraphQL: one question for everything

A GraphQL server has one address and a **schema**, a list of all types and their fields:

```graphql
type Customer { id: ID!, name: String!, orders(last: Int = 10): [Order!]! }
type Order { id: ID!, status: String!, total: Int!, items: [OrderItem!]! }
type OrderItem { quantity: Int!, product: Product! }
type Product { id: ID!, name: String!, price: Int! }
type Query { customer(id: ID!): Customer }
```

The page sends a query that has the shape of the screen:

```graphql
query MyOrders($id: ID!) {
  customer(id: $id) {
    name
    orders(last: 3) {
      id
      status
      total
      items {
        quantity
        product { name }
      }
    }
  }
}
```

The answer has the same shape, and nothing else is in it. If the page needs the price tomorrow, you write `price` after `name`. The server doesn't change.

## The numbers

Each answer was held back for 200 ms, to imitate a slow connection. The time is the middle of ten runs:

| Way | Requests | Bytes in the answers | Time |
|---|---|---|---|
| REST, one address for each thing | 6 | 1,569 | about 500 ms |
| REST with `include=products` | 2 | 997 | about 240 ms |
| GraphQL | 1 | 530 | about 250 ms |

The number of requests isn't what costs the time. The number of **rounds** is: the first way has to wait twice. The second REST way is as fast as GraphQL. So compare GraphQL with a REST API that somebody has thought about, not with the worst one.

GraphQL sent the smallest answer. But the question has a size too: this one had 235 bytes, while a REST question is only an address.

## What GraphQL costs you

- **Caching is more work.** A REST address can be [cached by the browser](../../06-node-express/CONCEPTS.md#http-caching). When the test asked for the same product a second time, the server answered `304`, "not changed", with an empty body. A GraphQL query is usually sent with `POST`, and browsers don't store those answers for you. A client library has to do it.
- **The database can get too many questions.** Six order lines asked for their product, so the server looked for a product six times, although there were only four different ones. With a hundred orders, it gets much worse. This is the [N+1 problem](../../24-graphql/CONCEPTS.md#the-n1-problem-and-dataloader). A tool like [DataLoader](https://github.com/graphql/dataloader) collects the ids and asks once.
- **Errors look different.** A query with the wrong field `adress` got the status `200` from the test server, with this text inside: `Cannot query field "adress" on type "Customer".` The message is good, but `response.ok` was `true`. Your page has to look at [`errors`](../../24-graphql/CONCEPTS.md#errors) too, and not only at the [status code](../../06-node-express/CONCEPTS.md#http-status-codes).
- **Anybody can ask a huge question.** Clients write their own queries, so the server needs [limits](https://graphql.org/learn/security/) for their depth and size. With REST, you decide what each address returns, and [pagination](../../06-node-express/CONCEPTS.md#pagination) keeps the lists short.

## Which one for your project?

| Your situation | Better choice | Why |
|---|---|---|
| One website with its own server, one small team | REST | Fewer parts, and you can add what a screen needs |
| Public data, files, the same request many times | REST | Plain addresses and caches |
| A website and phone apps that show different parts of the same data | GraphQL | Each one asks for its own fields |
| Many connected things, and screens that change every week | GraphQL | A new screen often needs no change on the server |
| Your first API | REST | Methods, status codes and caching are useful everywhere |

You don't have to choose forever. A GraphQL server can stand in front of an existing REST API, and some products offer both, for example [GitHub](https://docs.github.com/en/rest/about-the-rest-api/comparing-githubs-rest-api-and-graphql-api).

To practice, start the [Express project](../../06-node-express/README.md) and count the requests that a page with one order and its products would need. Then open the [GraphQL tutorial](../../24-graphql/README.md), write the same page as one query, and leave out every field that the page doesn't show.
