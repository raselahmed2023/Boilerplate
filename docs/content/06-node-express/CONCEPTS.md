# Node.js + Express concepts

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

Node.js runs JavaScript on a server, and Express makes it easy to answer web requests there. These concepts come from an API that shows a shop's products, accepts orders and lets staff manage them.

<!-- contents -->
**Beginner:** [REST Basics](#rest-basics) · [Express App and Router](#express-app-and-router) · [Route Params, Query and Body](#route-params-query-and-body) · [HTTP Status Codes](#http-status-codes) · [Environment Variables](#environment-variables)

**Intermediate:** [Custom Middleware](#custom-middleware) · [Service Layer](#service-layer) · [Centralized Error-Handling Middleware](#centralized-error-handling-middleware) · [Async Error Wrapper](#async-error-wrapper) · [Input Validation](#input-validation) · [CORS](#cors) · [Pagination](#pagination) · [API Testing](#api-testing)

**Advanced:** [Streams and Large Answers](#streams-and-large-answers) · [HTTP Caching](#http-caching) · [Idempotency Keys](#idempotency-keys) · [Request Context](#request-context) · [Worker Threads](#worker-threads)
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

Instead of handling errors in every route, you throw them and let one function answer. Express recognizes an **error handler** by its four parameters: `(error, req, res, next)`. Add it after all routes.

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

## Streams and Large Answers
<!-- id: streams; level: advanced -->

If an API first collects all orders and then sends them, a large export needs a lot of memory, and the first line arrives late. A **stream** sends the data in small pieces while the rest is still being read.

The reader may be slower than your database, for example on a phone with a weak signal. Then the sender has to wait. This is called **backpressure**. `res.write()` returns `false` when its buffer is full, and the event `drain` says when to go on.

You rarely have to do this by hand. `pipeline()` connects a source with a target, waits whenever the target is full, and closes both if one side fails or goes away.

<!-- example -->
### Real-world example: all orders as a file

```js advanced/order-export.js
export const exportOrders = (readOrders) => async (req, res) => {
  res.attachment("orders.csv"); // The browser saves the answer as a file.
  try {
    await pipeline(toCsv(readOrders()), res);
  } catch (error) {
    // Somebody closed the page in the middle of the download. That is not our mistake.
    if (error.code !== "ERR_STREAM_PREMATURE_CLOSE") throw error;
  }
};
```

`toCsv` in the same file turns one order after the other into a line of text. If the connection is slow, the export waits after a few thousand orders instead of filling the memory. If staff close the page, the reading stops too.

<!-- mistake -->
### Common mistake: writing in a loop without waiting

`for await (const order of orders) res.write(toLine(order))` looks the same, but it ignores the `false`. When the reader is slow, all lines pile up in memory. In our trial with 300,000 orders, one single download took about 150 MB.

## HTTP Caching
<!-- id: http-caching; level: advanced -->

The fastest answer is the one that the browser already has. The header `Cache-Control` says who may keep an answer, and for how long:

| `Cache-Control` | Meaning | Use it for |
|---|---|---|
| `public, max-age=60` | Everybody may keep it for 60 seconds | The product list |
| `private, no-cache` | Only this browser may keep it, and must ask before each use | A customer's own orders |
| `no-store` | Nobody may keep it | Tokens and other secrets |

"Everybody" includes a **CDN**, a network of servers that keep copies close to your visitors.

Asking again is cheap with an **ETag**, a short name for this version of the answer. The browser sends it back in `If-None-Match`. If nothing has changed, the server answers `304 Not Modified`, without a body.

<!-- example -->
### Real-world example: the product list

```js advanced/http-caching.js
export const cachedList = (version, load) => async (req, res) => {
  // Ask for the version first. If a product changes in between, the browser only asks once more.
  res.set("ETag", `"${version.get()}"`);
  const data = req.fresh ? null : await load();

  res.set("Cache-Control", "public, max-age=60");
  if (data) res.json({ data });
  else res.status(304).end();
};
```

`req.fresh` compares the two ETags. After a new price, `version.change()` creates another one. Express also makes an ETag for every `res.json()`. That saves sending the list, but the server still has to load it first.

<!-- mistake -->
### Common mistake: `public` on a personal answer

If a customer's orders are sent with `public`, a CDN may keep them and show them to the next visitor. Use `private` or `no-store` for everything that depends on a login. And be careful with the name `no-cache`: it means "ask first", not "don't keep".

## Idempotency Keys
<!-- id: idempotency-keys; level: advanced -->

A customer presses "Order" on a bad connection. The order arrives, but the answer gets lost. The website sends it again, and now there are two orders.

An operation is **idempotent** if doing it twice has the same effect as doing it once. `GET`, `PUT` and `DELETE` are meant to work like that, but `POST` isn't. So the website creates a random **idempotency key** for each order and sends it in the header `Idempotency-Key`. If the server already knows the key, it gives back the first order.

The same key with a different order is a mistake in the website. The server refuses it with `422`.

<!-- example -->
### Real-world example: one order, even with five requests

```js advanced/idempotency-key.js
    const earlier = requests.get(key);
    if (earlier && earlier.body !== hash(body)) {
      throw new AppError(422, "key_reused", "This key belongs to another order.");
    }
    if (earlier) return earlier.result;

    const result = work();
    requests.set(key, { body: hash(body), result });
```

`work` creates the order and returns a promise. The promise is saved before the order is finished, so even five requests at the same moment get the same order. With several servers, keep the keys in the database, with a unique rule and in the same transaction as the order.

<!-- mistake -->
### Common mistake: a new key for every attempt

If the website creates the key in the function that sends the request, each attempt has its own key, and nothing is protected. Create the key once for each order, and use it again until an answer arrives.

## Request Context
<!-- id: request-context; level: advanced -->

A busy server works on many requests at once, so their log lines are mixed. A **request id** in every line shows which ones belong together. But you don't want to pass that id to every function.

`AsyncLocalStorage` from Node.js solves this. `run(store, callback)` starts the callback with a store of its own. Everything that begins there can read the store with `getStore()`, also after an `await` or in a timer. Another request has another store.

Use it for things that only accompany a request, such as its id. What a function needs for its work, such as the order, still belongs in its parameters.

<!-- example -->
### Real-world example: the id in every log line

```js advanced/request-context.js
const context = new AsyncLocalStorage();

// Everything that starts inside next() can read this store, also after an await.
export function requestContext(req, res, next) {
  const requestId = randomUUID();
  res.set("X-Request-Id", requestId);
  context.run({ requestId }, next);
}

export function log(message, details = {}) {
  const { requestId } = context.getStore() ?? {}; // There is no store outside a request.
  console.log(JSON.stringify({ requestId, message, ...details }));
}
```

Put `requestContext` before all other middleware. A service then writes only `log("stock reduced")`, and the id appears by itself. The customer gets the same id in the header `X-Request-Id`, so you can find the right lines when they ask for help.

<!-- mistake -->
### Common mistake: a shared variable instead

A `let requestId` at the top of a file works as long as you test alone. With two customers, the second request overwrites the id while the first one waits for the database. The log looks fine, but its ids are wrong.

## Worker Threads
<!-- id: worker-threads; level: advanced -->

Node.js runs your JavaScript in one **thread**, which does one thing at a time. While it waits for a database, it can serve other customers. A long calculation is different: it keeps the thread busy, and until it's finished nobody gets an answer, not even from `/health`.

A **worker thread** runs JavaScript in a second thread, next to the first one. The two share no variables. What you hand over is copied, and the result comes back as a message.

Starting a worker costs time and memory. If you need it often, keep a small, fixed number of workers ready. This is called a **pool**.

<!-- example -->
### Real-world example: the shortest way for a delivery

```js advanced/delivery-route.js
export async function findRoute(shop, stops) {
  // Each additional stop multiplies the work: 9 stops have 362,880 possible routes, 12 have 479 million.
  if (stops.length > 9) throw new AppError(422, "too_many_stops", "Send at most 9 stops.");

  return new Promise((resolve, reject) => {
    const worker = new Worker(file, { workerData: { shop, stops } });
    worker.once("message", resolve);
    worker.once("error", reject);
    // Without this, a worker that ends early would leave the request waiting forever.
    worker.once("exit", (code) => reject(new Error(`The worker stopped with code ${code}.`)));
  });
}
```

The worker file tries every possible route and sends the best one with `parentPort.postMessage()`. For nine stops, that takes about half a second. During that time, `/health` still answers.

<!-- mistake -->
### Common mistake: a worker for work that only waits

A query, a file or a `fetch` doesn't keep the thread busy. Node.js waits for them in the background. A worker would only make such code slower and harder to read. Use one when the processor really has to calculate.
