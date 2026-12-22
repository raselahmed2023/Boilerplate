# Node.js + Express concepts

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

Node.js runs JavaScript on a server, and Express makes it easy to answer web requests there. These concepts come from an API that shows a shop's products, accepts orders and lets staff manage them.

<!-- contents -->
**Beginner:** [REST Basics](#rest-basics) · [Express App and Router](#express-app-and-router) · [Route Params, Query and Body](#route-params-query-and-body) · [HTTP Status Codes](#http-status-codes) · [Environment Variables](#environment-variables)

**Intermediate:** [Custom Middleware](#custom-middleware) · [Service Layer](#service-layer) · [Centralized Error-Handling Middleware](#centralized-error-handling-middleware) · [Async Error Wrapper](#async-error-wrapper) · [Input Validation](#input-validation) · [CORS](#cors) · [Pagination](#pagination) · [API Testing](#api-testing)
<!-- /contents -->

## REST Basics
<!-- id: rest-basics; level: beginner -->

An **API** lets programs talk to each other. A website asks "which products do you have?", and the API answers with data. **REST** is a common style for such APIs: an address names a thing, and the HTTP method says what to do with it.

| Request | Meaning |
|---|---|
| `GET /api/products` | Show the products |
| `POST /api/orders` | Place a new order |
| `GET /api/orders/42` | Show one order |
| `PATCH /api/orders/42/status` | Change part of an order |

`PUT` replaces something completely, and `DELETE` removes it. The data usually travels as JSON.

<!-- example -->
### Real-world example: what staff can do with orders

```js src/routes/order-routes.js
router.get("/", validate("query", checkOrderQuery), controller.list);
router.get("/:id", controller.get);
router.patch("/:id/status", validate("body", checkStatusChange), controller.changeStatus);
```

The addresses contain only nouns. The method, such as `get` or `patch`, is the verb.

<!-- mistake -->
### Common mistake: changing data with GET

Browsers and search engines open `GET` addresses by themselves. If `GET /orders/42/cancel` cancels an order, a link preview could do it by accident. Use `POST`, `PATCH` or `DELETE` for changes.

## Express App and Router
<!-- id: app-and-router; level: beginner -->

`express()` creates the **app**, which receives every request. A **Router** is a small part of the app that looks after one topic, such as products. Each one lives in its own file, so the project stays tidy as it grows.

`app.use("/api/products", router)` connects a router to an address. Inside the router, `/` then means `/api/products`.

<!-- example -->
### Real-world example: the products router

```js src/routes/product-routes.js
export function productRoutes(controller) {
  const router = Router();

  router.get("/", validate("query", checkProductQuery), controller.list);
  router.get("/:id", controller.get);

  return router;
}
```

The router only decides who handles a request. The controller answers it.

<!-- mistake -->
### Common mistake: putting `/:id` before a fixed address

Express uses the first route that matches. If `/:id` comes before `/popular`, a request for `/popular` is treated as a product with the id "popular". Put fixed addresses first.

## Route Params, Query and Body
<!-- id: params-query-body; level: beginner -->

A request can carry data in three places:

| Place | Example | Use it for |
|---|---|---|
| `req.params` | `/api/orders/42` | Which thing you mean |
| `req.query` | `?status=pending&page=2` | Filters, sorting and pages |
| `req.body` | JSON sent with `POST` or `PATCH` | New or changed data |

Express doesn't read JSON bodies by itself. `express.json()` turns that on.

<!-- example -->
### Real-world example: params and body together

```js src/controllers/order-controller.js
async changeStatus(req, res) {
  res.json(await orderService.changeStatus(req.params.id, res.locals.body.status));
},
```

The id comes from the address and the new status from the body. `res.locals.body` is the body after it has been checked.

<!-- mistake -->
### Common mistake: treating query values as numbers

Everything in an address is text. `req.query.page + 1` turns page `"2"` into `"21"`. Convert with `Number()` first, and check the result.

## HTTP Status Codes
<!-- id: http-status-codes; level: beginner -->

Every answer has a number that tells the client what happened. Codes starting with 2 mean success, with 4 a problem in the request, and with 5 a problem on the server.

| Code | Meaning | In this API |
|---|---|---|
| `200` | OK | The data was found |
| `201` | Created | The order was placed |
| `400` | Bad request | The JSON is broken |
| `401` | Unauthorized | The API key is missing or wrong |
| `404` | Not found | There is no such product |
| `409` | Conflict | Not enough in stock |
| `422` | Invalid values | The phone number is wrong |
| `500` | Server error | An unexpected problem |

<!-- example -->
### Real-world example: a new order

```js src/controllers/order-controller.js
const order = await orderService.create(res.locals.body);
res.status(201).location(`/api/orders/${order.id}`).json(order);
```

`201` says that something new exists, and the `Location` header says where to find it.

<!-- mistake -->
### Common mistake: sending 200 for an error

If you answer `200` with `{ "error": "..." }`, the client thinks the order succeeded. Always send a matching status code, so that programs and monitoring tools notice the problem.

## Environment Variables
<!-- id: environment-variables; level: beginner -->

Some settings differ between your computer and the real server, such as the port or a secret key. They belong in **environment variables**, not in the code.

While you develop, you keep them in a `.env` file. The `dotenv` package copies its values into `process.env`. Commit only `.env.example`, which shows the names without real secrets.

<!-- example -->
### Real-world example: the settings of this API

```env .env.example
API_KEY=change-this-to-a-long-random-value

# The website that may call this API from a browser
ALLOWED_ORIGIN=http://localhost:5173
```

`src/config/env.js` checks these values when the server starts. If one is missing, you get a clear message at once instead of a strange error later.

<!-- mistake -->
### Common mistake: committing `.env`

A secret stays in the Git history even after you delete the file. If it happens, create a new key straight away. This repository's `.gitignore` already skips `.env`.

## Custom Middleware
<!-- id: custom-middleware; level: intermediate -->

**Middleware** is a function that runs between the request and the answer. It receives `req`, `res` and `next`. It can check something, add something or stop the request. To continue, it calls `next()`.

Middleware runs in the order you write it. Use it for work that many routes share, such as logging or checking a key.

<!-- example -->
### Real-world example: logging every request

```js src/middlewares/request-logger.js
export function requestLogger(req, res, next) {
  const started = performance.now();

  // The status is known only after the response has been sent.
  res.on("finish", () => {
    const duration = (performance.now() - started).toFixed(1);
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${duration} ms`);
  });

  next();
}
```

Each request now leaves a line such as `POST /api/orders 201 12.5 ms`. You can see at once which ones are slow.

<!-- mistake -->
### Common mistake: forgetting `next()`

Without `next()` or an answer, the request never ends and the customer's browser keeps waiting. Every path through your middleware must do one of the two.

## Service Layer
<!-- id: service-layer; level: intermediate -->

This project has three layers, and each has one job:

1. **Routes** connect an address to a controller.
2. **Controllers** read the request and send the answer.
3. **Services** hold the shop's rules and know nothing about HTTP.

You can therefore test the rules without a server, or use them again in another program. When you add a database, only the services change.

<!-- example -->
### Real-world example: cancelling an order

```js src/services/order-service.js
async changeStatus(id, status) {
  const order = await this.get(id);
  if (!NEXT_STATUSES[order.status].includes(status)) {
    throw conflict(`An order can't go from "${order.status}" to "${status}".`);
  }
  order.status = status;
  if (status === "cancelled") await this.#products.returnToStock(order.items);
  return order;
}
```

There is no `req` or `res` here. The service says what is wrong, and another part turns that into an answer.

<!-- mistake -->
### Common mistake: trusting prices from the client

Anyone can change a request before sending it. If the service used a price from the body, a customer could buy a rug for ৳1. Accept only the product and the quantity, and look the price up yourself.

## Centralized Error-Handling Middleware
<!-- id: error-handling-middleware; level: intermediate -->

Instead of handling errors in every route, you throw them and let one function answer. Express recognises an **error handler** by its four parameters: `(error, req, res, next)`. Add it after all routes.

Every error then looks the same, so the website needs only one way to show them.

<!-- example -->
### Real-world example: one answer for every error

```js src/middlewares/error-handler.js
export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  const { status, code, message, details } = toAppError(error);
  res.status(status).json({ error: { code, message, details } });
}
```

`toAppError` keeps the errors we expect. Anything unexpected is logged on the server and becomes a general message with status `500`.

<!-- mistake -->
### Common mistake: sending the real error to the client

`res.json({ error: error.stack })` can reveal file names, database details or passwords. Keep the details in your logs and send a short, friendly message.

## Async Error Wrapper
<!-- id: async-error-wrapper; level: intermediate -->

An `async` function returns a promise. If something fails inside, the promise is rejected. **Express 4** doesn't notice that, so the request hangs. Developers therefore wrap each handler in a small function that passes the error to `next`.

**Express 5** does this by itself. This project uses Express 5, so its routes don't need the wrapper. You will still meet it in many existing projects.

<!-- example -->
### Real-world example: the wrapper for Express 4

```js src/utils/async-handler.js
export const asyncHandler = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);
```

In an Express 4 project, you would write `router.get("/:id", asyncHandler(controller.get))`.

<!-- mistake -->
### Common mistake: forgetting `await`

If you call `sendEmail(order)` without `await`, its error never reaches your error handler, even in Express 5. By default, Node.js then stops the whole server. Use `await`, or add `.catch(...)` to that call.

## Input Validation
<!-- id: input-validation; level: intermediate -->

Never trust data that comes from outside. **Validation** checks the type, the length and the allowed values before your code uses anything.

Report all problems together and name each field. The website can then show every message next to the right box.

This project writes the checks by hand so that you can see how they work. For larger projects, a library such as Zod saves a lot of code.

<!-- example -->
### Real-world example: checking the items of an order

```js src/utils/validators.js
items.forEach((item, i) => {
  if (!isText(item?.productId, 1, 80)) report(`items.${i}.productId`, "Choose a product.");
  if (!isWhole(item?.quantity, 1, 10)) report(`items.${i}.quantity`, "Choose a quantity from 1 to 10.");
});
```

A wrong quantity in the second item is reported as `items.1.quantity`, because counting starts at 0.

<!-- mistake -->
### Common mistake: checking only in the browser

A form's checks help honest customers. But anyone can send a request without your form, so the server must check everything again.

## CORS
<!-- id: cors; level: intermediate -->

A browser doesn't let a page on one address read answers from another address unless the other side agrees. **CORS** is how your API agrees: it sends a header that names the website it allows.

An address here means the protocol, the domain and the port together. `http://localhost:5173` and `http://localhost:4000` are therefore different.

<!-- example -->
### Real-world example: allowing only the shop's website

```js src/app.js
app.use(cors({ origin: config.allowedOrigin, exposedHeaders: ["Location"] }));
```

`exposedHeaders` lets the website's code read the `Location` header as well.

<!-- mistake -->
### Common mistake: thinking CORS protects your API

Only browsers follow CORS. Tools such as `curl` ignore it completely. Private data still needs a check such as an API key or a login.

## Pagination
<!-- id: pagination; level: intermediate -->

A shop may have thousands of orders. Sending all of them at once is slow, so the API sends one **page** at a time. The client chooses the page and how many orders it wants.

The answer also contains the total number. The website uses it to work out how many pages there are.

<!-- example -->
### Real-world example: one page of orders

```js src/services/order-service.js
const start = (page - 1) * limit;

return {
  data: matching.slice(start, start + limit),
  pagination: { page, limit, total: matching.length },
};
```

For page 3 with 10 orders per page, `start` is 20, so the first 20 orders are skipped.

<!-- mistake -->
### Common mistake: allowing any limit

With `?limit=1000000`, one request could keep your server busy. Set a maximum. This API allows 50.

## API Testing
<!-- id: api-testing; level: intermediate -->

An **API test** starts the app, sends real requests and checks the answers. It shows that routes, middleware and services work together.

Node.js has everything you need: `node:test` runs the tests, `node:assert` compares values and `fetch` sends requests.

<!-- example -->
### Real-world example: an order that can't be filled

```js tests/api.test.js
const items = [{ productId: "tote-bag", quantity: 1 }, { productId: "floor-rug", quantity: 4 }];
const { status, body } = await send("POST", "/api/orders", { body: newOrder({ items }) });

assert.equal(status, 409);
assert.equal(body.error.message, 'Only 3 of "Floor rug" left in stock.');
assert.equal(await stockOf("tote-bag"), 24);
```

The last line matters most: when one product is missing, the other one must stay in stock too.

<!-- mistake -->
### Common mistake: tests that depend on each other

If one test uses up the stock, the next one fails for no clear reason. Create a new app before each test. `createApp` makes that easy, because it builds the app without starting it.
