# MongoDB concepts

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

MongoDB is a database that stores data as documents, which look a lot like JavaScript objects. These concepts come from the data layer of a small shop: its product catalogue, its orders and its sales reports. The code uses Mongoose, a library that adds schemas to MongoDB.

<!-- contents -->
**Beginner:** [NoSQL and the Document Model](#nosql-and-the-document-model) · [BSON vs JSON](#bson-vs-json) · [Collections and CRUD](#collections-and-crud) · [Connection Handling](#connection-handling) · [Pagination and Filtering](#pagination-and-filtering)

**Intermediate:** [Embedding vs Referencing](#embedding-vs-referencing) · [Schema Validation](#schema-validation) · [Indexing and Query Performance](#indexing-and-query-performance) · [Aggregation Pipeline](#aggregation-pipeline) · [Transactions](#transactions)
<!-- /contents -->

## NoSQL and the Document Model
<!-- id: nosql-document-model; level: beginner -->

A SQL database keeps data in tables with fixed columns. **NoSQL** is a name for databases that work in other ways. MongoDB is a **document** database: each record is a document with named fields, and a field can hold a list or another document.

| SQL | MongoDB |
|---|---|
| Table | Collection |
| Row | Document |
| Column | Field |
| `JOIN` | Embedded data, or `$lookup` |

Data that belongs together can stay together, so one read is often enough. If your data has many links in all directions, a SQL database is usually a better choice.

<!-- example -->
### Real-world example: products with different details

```js src/seed.js
  { slug: "tote-bag", name: "Jute Tote Bag", category: "bags", price: 850, stock: 24, details: { size: "38 × 40 cm" } },
  { slug: "storage-basket", name: "Storage Basket", category: "home", price: 650, stock: 15, details: { height: "30 cm" } },
  { slug: "coasters", name: "Coasters, Set of 6", category: "kitchen", price: 320, stock: 40, details: { shape: "round" } },
```

A bag has a size and coasters have a shape. Neither needs an empty column for the other's detail.

<!-- mistake -->
### Common mistake: thinking that "flexible" means "no design"

MongoDB accepts almost any document. If one part of your app saves `price` and another saves `Price`, both are stored and half of your searches miss them. Decide on the fields first, and enforce them with a schema.

## BSON vs JSON
<!-- id: bson-vs-json; level: beginner -->

You write documents that look like JSON, but MongoDB stores them as **BSON**, a binary format with more types.

| Value | JSON | BSON |
|---|---|---|
| Date | Only as text | `Date` |
| Unique id | Only as text | `ObjectId` |
| Exact decimal | No | `Decimal128` |
| Whole number | Just "number" | `Int32`, `Long` |

Every document has an `_id`. If you don't give one, an `ObjectId` is created for you.

<!-- example -->
### Real-world example: a date that survives, and one that doesn't

```js src/bson-demo.js
// BSON is what MongoDB stores. The types survive the trip.
const fromBson = BSON.deserialize(BSON.serialize(order));
console.log("BSON:", fromBson.placedAt instanceof Date, fromBson._id instanceof BSON.ObjectId);

// JSON has no dates, so the date comes back as text.
const fromJson = JSON.parse(JSON.stringify(order));
console.log("JSON:", fromJson.placedAt instanceof Date, typeof fromJson.placedAt);
```

Run it with `npm run bson`. The first line prints `true true`, and the second prints `false string`.

<!-- mistake -->
### Common mistake: storing dates as text

Text such as `"22/12/2026"` sorts by its first digits, not by time. Store a real `Date`, and turn it into text only when you show it.

## Collections and CRUD
<!-- id: collections-crud; level: beginner -->

A **collection** holds documents of one kind, such as `products`. **CRUD** stands for the four basic jobs: create, read, update and delete.

| Job | Mongoose |
|---|---|
| Create | `Product.create({…})` |
| Read | `Product.find({…})`, `Product.findOne({…})` |
| Update | `Product.updateOne(filter, change)` |
| Delete | `Product.deleteOne(filter)` |

The filter says which documents you mean. The change uses operators: `$set` replaces a value, and `$inc` adds to a number.

<!-- example -->
### Real-world example: changing a price

```js src/services/products.js
  const product = await Product.findOneAndUpdate(
    { slug: String(slug) },
    { $set: { price } },
    { returnDocument: "after", runValidators: true },
  ).lean();
```

`returnDocument: "after"` gives back the changed product. Without it, you get the old one. `lean()` returns a plain object, which is faster when you only want to read.

<!-- mistake -->
### Common mistake: reading a number, changing it and saving it back

If two customers do this at the same time, one change overwrites the other. Let the database do the sum with `$inc: { stock: -1 }`, which is always one step.

## Connection Handling
<!-- id: connection-handling; level: beginner -->

Opening a connection takes time, so an app connects once, when it starts. Mongoose then keeps a **pool** of open connections and lends them to your queries.

The address of the database can contain a password. Keep it in `.env`, never in the code.

<!-- example -->
### Real-world example: connect once and fail early

```js src/connection.js
  await mongoose.connect(uri, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
  });

  // Wait until the indexes exist, so that unique slugs are enforced from the start.
  await Promise.all([Product.init(), Order.init()]);
```

If the database can't be reached, you get an error after five seconds instead of the usual thirty.

<!-- mistake -->
### Common mistake: connecting inside every request

This makes each request slow and can use up all the connections that the server allows. Connect at the start, and disconnect only when the app stops.

## Pagination and Filtering
<!-- id: pagination-filtering; level: beginner -->

A shop with 5,000 products shouldn't send them all at once. A **filter** picks the matching ones, and **pagination** sends them one page at a time.

- Operators such as `$lte` (at most) and `$gt` (more than) compare values.
- `sort` decides the order, `skip` jumps over earlier pages, and `limit` sets the page size.
- For very long lists, `skip` gets slow. Then ask for "documents after the last one I saw" instead.

<!-- example -->
### Real-world example: one page of products

```js src/services/products.js
    Product.find(filter)
      .sort({ price: 1, _id: 1 })
      .skip((current - 1) * size)
      .limit(size)
      .select("slug name category price stock")
      .lean(),
    Product.countDocuments(filter),
```

Two products can have the same price, so `_id` settles the order. Without it, a product may appear on two pages or on none.

<!-- mistake -->
### Common mistake: putting user input straight into a filter

A visitor can send `{"$ne": null}` instead of a category, and the filter then matches every product. Turn the input into the type that you expect first, for example with `String(category)`.

## Embedding vs Referencing
<!-- id: embedding-vs-referencing; level: intermediate -->

There are two ways to connect data. **Embedding** puts one document inside another. **Referencing** stores only the `_id` of a document that lives elsewhere.

| Embed when | Reference when |
|---|---|
| You always read both together | You often need one without the other |
| The list stays short | The list can grow without end |
| It belongs to one parent only | Many documents share it |

A document can't be larger than 16 MB, which is one more reason not to embed endless lists.

<!-- example -->
### Real-world example: an order line that does both

```js src/models/order.js
    // Reference: the product has its own document and keeps changing.
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    // Copies: the order must keep the name and price from the day it was placed.
    name: { type: String, required: true },
    price: { type: Number, required: true, min: 1 },
```

`populate("items.product")` follows the reference and adds today's product. The copied price doesn't change when the shop raises its prices.

<!-- mistake -->
### Common mistake: saving only the reference in an order

If an order has only the product's `_id`, its total seems to change whenever the product's price does. Copy the values that must stay as they were.

## Schema Validation
<!-- id: schema-validation; level: intermediate -->

A **schema** lists the fields of a document, their types and their rules. Mongoose checks these rules in your app before it saves anything.

- `required`, `min`, `max`, `enum` and `match` cover most needs.
- `validate` takes your own function.
- MongoDB can also check documents itself with a `$jsonSchema` rule on the collection. That helps when several programs write to the same database.

<!-- example -->
### Real-world example: rules for a product

```js src/models/product.js
    name: { type: String, required: true, trim: true, maxlength: 100 },
    category: { type: String, required: true, enum: CATEGORIES },
    price: { type: Number, required: true, min: 1, validate: wholeNumber },
    stock: { type: Number, default: 0, min: 0, validate: wholeNumber },
```

A price of `-5`, or a category called "toys", is refused with a `ValidationError`.

<!-- mistake -->
### Common mistake: expecting updates to be checked too

`create` and `save` check the rules, but `updateOne` and `findOneAndUpdate` skip them unless you add `runValidators: true`. Even then, they check only the values that you set. They don't check the result of `$inc`.

## Indexing and Query Performance
<!-- id: indexing-performance; level: intermediate -->

Without help, MongoDB reads every document to answer a query. An **index** is a sorted list of values that points to the documents, like the index at the back of a book.

- `unique: true` creates an index that also refuses duplicates.
- A **compound** index covers several fields. `{ category: 1, price: 1 }` helps with a category alone, or a category and a price, but not with a price alone.
- `explain()` shows what happened: `IXSCAN` used an index, and `COLLSCAN` read everything.

Every index takes space and slows down writes a little, so add them only for searches that you really run.

<!-- example -->
### Real-world example: checking that a search uses the index

```js src/services/products.js
  const plan = await Product.find(filter).explain("executionStats");
  const text = JSON.stringify(plan.queryPlanner.winningPlan);
  return {
    usesIndex: text.includes("IXSCAN"),
    documentsRead: plan.executionStats.totalDocsExamined,
    documentsFound: plan.executionStats.nReturned,
  };
```

A search by category reads one document to find one. A search by name reads all six, because no index covers names.

<!-- mistake -->
### Common mistake: treating `unique` as a validation rule

`unique` creates an index, so the database does the checking, not Mongoose. The error has the code `11000` and isn't a `ValidationError`. Handle it separately, and create the index before you save any data.

## Aggregation Pipeline
<!-- id: aggregation-pipeline; level: intermediate -->

An **aggregation** turns many documents into an answer, such as "which products sell best?". It is a list of stages, and each one passes its result to the next.

| Stage | What it does |
|---|---|
| `$match` | Keeps only some documents |
| `$unwind` | Makes one document for each item in a list |
| `$group` | Collects documents and adds up values |
| `$sort`, `$limit` | Orders the results and keeps the first few |
| `$project` | Chooses the fields to show |

Put `$match` first. The later stages then have less to do, and `$match` can use an index.

<!-- example -->
### Real-world example: best-selling products

```js src/services/reports.js
    { $match: { status: { $ne: "cancelled" } } },
    { $unwind: "$items" },
    {
      $group: {
        _id: "$items.product",
        name: { $last: "$items.name" },
        sold: { $sum: "$items.quantity" },
        revenue: { $sum: { $multiply: ["$items.price", "$items.quantity"] } },
      },
    },
    { $sort: { revenue: -1, _id: 1 } },
```

`"$items.price"` with a dollar sign means "the value of this field".

<!-- mistake -->
### Common mistake: comparing an id with text in `$match`

In `find`, Mongoose turns the text of an id into an `ObjectId` for you. In `aggregate` it doesn't, so the pipeline finds nothing and gives no error. Write `new mongoose.Types.ObjectId(id)` yourself.

## Transactions
<!-- id: transactions; level: intermediate -->

A change to one document either happens completely or not at all. An order, however, changes several: it reduces the stock of each product and adds the order. A **transaction** makes all of these succeed or fail together.

Transactions need a **replica set**, which is a group of servers with the same data. MongoDB Atlas always is one. A single server can be one too, and `npm run db` starts it that way.

<!-- example -->
### Real-world example: placing an order

```js src/services/orders.js
  return mongoose.connection.transaction(async (session) => {
    const lines = [];
    // One at a time: a transaction can't run queries in parallel.
    for (const item of items) {
      lines.push(await takeStock(item, session));
    }
    const total = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
    const [order] = await Order.create([{ customer, items: lines, total }], { session });
    return order.toObject();
  });
```

If the second product is sold out, the stock of the first goes back to what it was. When two orders collide, MongoDB may run the function again, so don't send emails from inside it.

<!-- mistake -->
### Common mistake: forgetting `session` in one query

A query without `{ session }` runs outside the transaction, so it stays saved even when everything else is undone. Pass `session` to every query inside.
