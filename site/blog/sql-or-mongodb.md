# SQL or MongoDB: how to choose a database for your project
<!-- date: 2026-12-26; tutorials: postgresql, mongodb -->

See the same small shop in PostgreSQL and in MongoDB, ask both the same questions, and choose with reasons instead of habit.

## The same order, stored in two ways

A SQL database such as PostgreSQL keeps data in tables, and every row of a table has the same columns. An order is spread over three of them:

```sql
CREATE TABLE products (
  id      text PRIMARY KEY,
  name    text NOT NULL,
  price   integer NOT NULL CHECK (price > 0),
  details jsonb NOT NULL DEFAULT '{}'
);
CREATE TABLE orders (
  id       integer PRIMARY KEY,
  customer text NOT NULL
);
CREATE TABLE order_items (
  order_id   integer REFERENCES orders,
  product_id text REFERENCES products,
  quantity   integer NOT NULL CHECK (quantity > 0),
  price      integer NOT NULL,
  PRIMARY KEY (order_id, product_id)
);
```

MongoDB keeps **documents**. They look like objects in JavaScript, and one document can hold the whole order:

```js
await orders.insertOne({
  _id: 1,
  customer: "Nusrat Jahan",
  items: [
    { productId: "tote-bag", name: "Jute tote bag", quantity: 2, price: 850 },
    { productId: "coasters", name: "Set of six coasters", quantity: 1, price: 320 },
  ],
});
```

To show this order, MongoDB reads one document: `await orders.findOne({ _id: 1 })`. PostgreSQL has to put the pieces together with a [join](../../14-postgresql/CONCEPTS.md#joins):

```sql
SELECT o.customer, p.name, i.quantity, i.price
FROM orders AS o
JOIN order_items AS i ON i.order_id = o.id
JOIN products AS p ON p.id = i.product_id
WHERE o.id = 1;
```

For this question, MongoDB is more comfortable. Its own guide gives the rule: data that is used together [should be stored together](https://www.mongodb.com/docs/manual/data-modeling/).

## A question about all orders

Now the owner asks which product earns the most. In SQL, you describe the result:

```sql
SELECT p.name, SUM(i.quantity) AS sold, SUM(i.quantity * i.price) AS revenue
FROM order_items AS i
JOIN products AS p ON p.id = i.product_id
GROUP BY p.id
ORDER BY revenue DESC;
```

In MongoDB, you list the steps in an [aggregation pipeline](../../09-mongodb/CONCEPTS.md#aggregation-pipeline):

```js
await orders.aggregate([
  { $unwind: "$items" },
  { $group: {
    _id: "$items.productId",
    sold: { $sum: "$items.quantity" },
    revenue: { $sum: { $multiply: ["$items.quantity", "$items.price"] } },
  } },
  { $sort: { revenue: -1 } },
]).toArray();
```

With three test orders, both gave the same answer: 2,550 taka for the bag, 2,400 for the rug and 1,600 for the coasters. So both can do it. But a shop gets new questions every month, and tables can be joined in any direction, also in ways that nobody planned. A document is quick to read in the one direction it was made for.

## What happens when the program has a mistake

This is the larger difference. The same three mistakes were tried in both databases:

| Mistake | PostgreSQL | MongoDB without extra rules |
|---|---|---|
| Order the product `tote-bgg`, which doesn't exist | Refused by the foreign key | Saved |
| Save a product with `prise` instead of `price` | Refused, there is no such column | Saved, and a search by price misses it |
| Delete a product that is part of an order | Refused by the foreign key | Deleted |

You can add rules to MongoDB. After [schema validation](../../09-mongodb/CONCEPTS.md#schema-validation) was turned on, it refused the second mistake with "Document failed validation". But it has no [foreign keys](../../14-postgresql/CONCEPTS.md#primary-candidate-and-foreign-keys), so your own code has to prevent the first and the third.

## Four reasons that aren't reasons

- **"My products have different details, so I need MongoDB."** A `jsonb` column can hold them too. `SELECT name FROM products WHERE details->>'shape' = 'round';` finds the round coasters. See [JSONB](../../14-postgresql/CONCEPTS.md#jsonb).
- **"MongoDB is faster."** That depends on the question, on your indexes and on how you store the data. Measure your own queries before you believe a number from somebody else.
- **"MongoDB has no transactions."** It has them, if it runs as a [replica set or a sharded cluster](https://www.mongodb.com/docs/manual/core/transactions/), and one server is enough for a replica set on your computer. A change to one document is always complete or not made at all.
- **"MongoDB needs no planning."** You still decide what goes into which document. With [embedding and referencing](../../09-mongodb/CONCEPTS.md#embedding-vs-referencing), you even decide it earlier, because the shape depends on how you will read the data.

## Four questions that decide

1. Do many things refer to each other, such as customers, orders, products and payments? Take SQL.
2. Would a wrong value cost money or trust? Take SQL, because its rules can make the database refuse it.
3. Do you nearly always read and write one thing as a whole, and does each have its own shape? Take MongoDB.
4. Are both possible? Take the one that your team knows.

| Project | Choice | Reason |
|---|---|---|
| Web shop, school results, clinic appointments | SQL | Many links and strict rules |
| Form builder, where each customer writes other questions | MongoDB | Every form has its own shape and is read as a whole |
| Product catalog with very different details | Both work | Documents, or a `jsonb` column |

If you still aren't sure, start with PostgreSQL. A rule that is too strict is easy to remove later. A year of wrong data is hard to repair.

For the shop in this article, the choice is PostgreSQL. Money and stock depend on it, and the owner's next question is unknown.

To feel the difference yourself, place an order in the [MongoDB project](../../09-mongodb/README.md). Then open the [PostgreSQL project](../../14-postgresql/README.md), which works without installing a database, and try to lend a copy that doesn't exist:

```sql
INSERT INTO loans (copy_id, member_id) VALUES (999, 1);
```

The answer names the rule that stopped you.
