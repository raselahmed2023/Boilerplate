# MongoDB

[English](README.md) | [বাংলা](README.bn.md)

The data layer of a small online shop: a product catalogue, orders and sales reports. It uses [Mongoose](https://mongoosejs.com/) to add schemas to MongoDB. An order takes the stock and saves itself in one transaction, so the shop can't sell more than it has.

**Step 3 of the [learning path](../LEARNING-PATH.md#step-3-databases).** Read first: [async/await with fetch](../03-javascript/CONCEPTS.md#asyncawait-with-fetch) and [try/catch Error Handling](../03-javascript/CONCEPTS.md#trycatch-error-handling).

## How to run

You need [Node.js](https://nodejs.org/) 22 or newer. You don't have to install MongoDB, because `npm run db` starts a practice server for you.

```bash
cd 09-mongodb
npm install
cp .env.example .env
npm run db
```

The first time, this downloads MongoDB: about 630 MB on Windows and 70 to 90 MB on macOS and Linux. Wait for the word `Ready` and leave the window open. Then run the program in a second window:

```bash
cd 09-mongodb
npm start
```

It lists products, places an order, refuses an order that is too large, prints reports and cancels the first order. The practice data disappears when you stop the server.

## Use your own database

Put its address in `.env` as `MONGODB_URI`. Transactions need a replica set. [MongoDB Atlas](https://www.mongodb.com/atlas) has a free plan and always is one. For your own server, turn it on as described in [MongoDB's guide](https://www.mongodb.com/docs/manual/tutorial/convert-standalone-to-replica-set/).

`npm start` adds sample products and one cancelled order, so don't run it on a real shop's database.

## Commands

| Command | What it does |
|---|---|
| `npm run db` | Starts the practice server |
| `npm start` | Runs the example |
| `npm run seed` | Adds the sample products that are missing |
| `npm run bson` | Shows how BSON and JSON differ |
| `npm test` | Runs the tests on their own temporary servers |

## Read the code in this order

1. [`src/models/product.js`](src/models/product.js), [`src/models/order.js`](src/models/order.js): what a product and an order contain, and the rules for them.
2. [`src/services/products.js`](src/services/products.js): simple queries, to find, add, change and delete.
3. [`src/services/orders.js`](src/services/orders.js): takes the stock and saves the order in one transaction.
4. [`src/services/reports.js`](src/services/reports.js): works out the best sellers and the sales of each day.
5. [`src/main.js`](src/main.js): calls all of them. Compare it with what `npm start` prints.

## Files

| File | What it contains |
|---|---|
| `src/models/product.js` | Fields, rules and indexes of a product |
| `src/models/order.js` | An order with its customer and items inside |
| `src/services/products.js` | Create, read, update, delete, filters and pages |
| `src/services/orders.js` | Placing and cancelling orders in a transaction |
| `src/services/reports.js` | Best sellers and sales by day |
| `src/connection.js` | Connects and disconnects |
| `src/seed.js` | The sample products |
| `src/main.js` | The example program |
| `src/practice-db.js` | Starts the practice server |
| `advanced/` | The code of the advanced lessons: compound indexes, a sales report, change streams, write and read concern, shard keys |
| `tests/` | 21 tests |
| `CONCEPTS.md` | Every MongoDB concept used here, explained |

## Try it

1. In `src/main.js`, order 30 bags. Only 24 are in stock, so the order is refused.
2. In `src/services/orders.js`, remove `session` from the `findOneAndUpdate` in `takeStock`, then run `npm test`. A test shows stock that disappeared without an order.
3. In `src/models/product.js`, add `productSchema.index({ name: 1 })` and run `npm start` again. The search by name now uses the index.

## Use it in your project

Copy `src/connection.js`, `src/config.js`, `src/errors.js`, `src/models/` and `src/services/`. Then change the fields in `models/` to fit your data. An API, such as the one in [Node.js + Express](../06-node-express/README.md), can call the functions in `services/`.

---

**Next:** [Express API with login](../15-express-auth-api/README.md), or go back to the [learning path](../LEARNING-PATH.md).
