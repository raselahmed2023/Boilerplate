# Node.js + Express

[English](README.md) | [বাংলা](README.bn.md)

A REST API for a small shop. Customers can see products and place orders. Staff can list orders and move them from "pending" to "delivered". The code is split into routes, controllers, services and middlewares.

**Step 2 of the [learning path](../LEARNING-PATH.md#step-2-typescript-and-apis).** Read first: [ES Modules](../03-javascript/CONCEPTS.md#es-modules), [async/await with fetch](../03-javascript/CONCEPTS.md#asyncawait-with-fetch) and [try/catch Error Handling](../03-javascript/CONCEPTS.md#trycatch-error-handling).

## How to run

You need [Node.js](https://nodejs.org/) 22 or newer.

```bash
cd 06-node-express
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:4000/api/products` in your browser. You will see six products as JSON.

The data is kept in memory, so it starts fresh each time the server restarts.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Starts the server and restarts it when you save a file |
| `npm start` | Starts the server |
| `npm test` | Runs the tests |

## Addresses

| Request | Who | What it does |
|---|---|---|
| `GET /health` | Everyone | Tells you that the server is running |
| `GET /api/products?search=rug&inStock=true` | Everyone | Lists products |
| `GET /api/products/:id` | Everyone | Shows one product |
| `POST /api/orders` | Everyone | Places an order |
| `GET /api/orders?status=pending&page=1&limit=10` | Staff | Lists orders, newest first |
| `GET /api/orders/:id` | Staff | Shows one order |
| `PATCH /api/orders/:id/status` | Staff | Changes the status |

An order goes from `pending` to `packed`, `shipped` and `delivered`. Before it is shipped, it can become `cancelled`, and its products return to the stock.

Place an order, then list the orders as staff. On Windows, write `curl.exe` instead of `curl`.

```bash
curl -X POST http://localhost:4000/api/orders -H "Content-Type: application/json" -d "@sample-order.json"
curl http://localhost:4000/api/orders -H "Authorization: Bearer change-this-to-a-long-random-value"
```

Every error has the same shape:

```json
{ "error": { "code": "conflict", "message": "Only 3 of \"Floor rug\" left in stock.", "details": [] } }
```

## Read the code in this order

Follow one new order, `POST /api/orders`, through the code:

1. [`src/app.js`](src/app.js): every request passes through this list from top to bottom.
2. [`src/routes/order-routes.js`](src/routes/order-routes.js): finds the code that belongs to the address.
3. [`src/middlewares/validate.js`](src/middlewares/validate.js), [`src/utils/validators.js`](src/utils/validators.js): refuse the order if a value is wrong.
4. [`src/controllers/order-controller.js`](src/controllers/order-controller.js): reads the request and sends the answer.
5. [`src/services/order-service.js`](src/services/order-service.js): works out the price, takes the stock and saves the order.
6. [`src/middlewares/error-handler.js`](src/middlewares/error-handler.js): every error ends up here and gets the same shape.

## Files

| File | What it contains |
|---|---|
| `src/app.js` | Puts all the parts together |
| `src/server.js` | Starts and stops the server |
| `src/config/env.js` | Reads and checks the settings |
| `src/routes/` | Connects addresses to controllers |
| `src/controllers/` | Reads requests and sends answers |
| `src/services/` | The shop's rules |
| `src/middlewares/` | Logging, API key, validation and errors |
| `src/utils/` | Error types, validators and the async wrapper |
| `src/data/products.js` | The products |
| `advanced/` | One small, working example for each advanced topic. The API itself doesn't use them |
| `tests/` | Tests that send real requests |
| `CONCEPTS.md` | Every Express concept used here, explained |

## Try it

1. In `sample-order.json`, change a quantity to `0` and send the order again. The answer names the wrong field.
2. Order four floor rugs. Only three are in stock, so you get a `409`.
3. Remove `API_KEY` from `.env` and start the server. It tells you what is missing.

## Use it in your project

1. Copy this folder and replace the products in `src/data/products.js`.
2. Set a long random `API_KEY` and your website's address in `.env`.
3. Before real customers use it, add a database, HTTPS and a limit on how many requests one visitor can send. Give each staff member their own login instead of one shared key. The [Express API with login](../15-express-auth-api/README.md) shows how.

The [FastAPI example](../07-python-fastapi/README.md) offers the same API in Python, so you can compare the two.

---

**Next:** [PostgreSQL](../14-postgresql/README.md), or go back to the [learning path](../LEARNING-PATH.md).
