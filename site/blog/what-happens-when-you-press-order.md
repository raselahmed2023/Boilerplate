# What happens when you press "Order"?
<!-- date: 2026-12-26; tutorials: javascript, express, postgresql -->

Follow one click from the browser to the database and back. See what can go wrong at each place, and how a careful shop handles it.

## The browser collects the order

Nusrat wants two jute bags and will pay on delivery. She fills in the form and presses "Order". The browser checks the fields first, if the form has rules such as `required` ([native validation](../../01-html/CONCEPTS.md#native-validation)). Then the page's JavaScript sends the order with [`fetch`](../../03-javascript/CONCEPTS.md#asyncawait-with-fetch):

```js
const key = crypto.randomUUID(); // made once for this order

async function sendOrder(order) {
  const response = await fetch("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Idempotency-Key": key },
    body: JSON.stringify(order),
    signal: AbortSignal.timeout(10_000), // give up after 10 seconds
  });
  const answer = await response.json();
  if (!response.ok) throw new Error(answer.problems.join(" "));
  return answer;
}
```

Two details matter here. The order contains product ids and quantities, but no prices. Everybody can change what their browser sends, so the server has to look up the prices itself. And `key` is a random id for this one order. You will soon see what it is for.

## The request travels through the network

The browser asks the DNS, a kind of phone book for the internet, for the number of the server, its IP address. It opens an encrypted connection (HTTPS) and sends this text:

```http
POST /api/orders HTTP/1.1
Host: shop.example
Content-Type: application/json
Idempotency-Key: 0b9f2c1e-6d1a-4c55-9a43-2f0a7f1f3d10

{"phone":"01712345678","items":[{"productId":"tote-bag","quantity":2}]}
```

Lines such as `Host: shop.example` are called **headers**. A real browser adds more of them, and newer versions of HTTP pack the same content in another way.

This is the most dangerous part of the trip, because the connection can break. Perhaps the request got lost on its way to the server, and there is no order. Perhaps the answer got lost on its way back, and there is one. For the browser, both look the same.

## The server checks everything again

The checks in the form help honest customers. The checks on the server protect the shop, because a program can send a request without ever opening the page. The server answers with a [status code](../../06-node-express/CONCEPTS.md#http-status-codes) that says what happened:

| Question | Answer if it fails |
|---|---|
| Is this valid JSON? | `400` |
| Are the phone number and the quantities allowed? | `422` |
| Is there enough stock? | `409` |

A code that starts with 4 means that the request has a problem. A code that starts with 5 means that the server has one. How to write such checks is shown in [Input Validation](../../06-node-express/CONCEPTS.md#input-validation).

## The database changes everything or nothing

One order needs several changes: a new order, its products, and less stock. If the server crashed in the middle, the shop would have an order without products. A [transaction](../../14-postgresql/CONCEPTS.md#transactions-and-locks) turns the changes into one unit:

```sql
BEGIN;

INSERT INTO orders (key, phone)
VALUES ('0b9f2c1e-6d1a-4c55-9a43-2f0a7f1f3d10', '01712345678')
ON CONFLICT (key) DO NOTHING
RETURNING id;

UPDATE products SET stock = stock - 2
WHERE id = 'tote-bag' AND stock >= 2
RETURNING price;

INSERT INTO order_items (order_id, product_id, quantity, price)
VALUES (1, 'tote-bag', 2, 850);

COMMIT;
```

Look at the `UPDATE`. It checks the stock and reduces it in one step, so two customers can't both buy the last bag. If it returns no row, there aren't enough bags. The server then sends `ROLLBACK`, and the new order disappears too.

Now the key does its work. The column `key` is unique. If the same order arrives a second time, the first `INSERT` returns no row, and the server sends back the order that exists. If both arrive at the same moment, PostgreSQL lets the second one [wait for the first](https://www.postgresql.org/docs/current/index-unique-checks.html).

In a test with a small Express server and PostgreSQL inside Node.js ([PGlite](https://pglite.dev/)), the same order was sent three times at once. All three answers were `201` with order number 1, and the stock went from 24 to 22, not to 18. Then came an order for one bag and five rugs, but only three rugs were left. The answer was `409`, and the bag was still in stock.

## The answer goes back

```http
HTTP/1.1 201 Created
Location: /api/orders/1
Content-Type: application/json; charset=utf-8

{"id":1,"total":1700}
```

`201` means that something new exists, and `Location` says where. Only now does the page show the order number and empty the cart. Slow work, such as sending an email, starts after `COMMIT`, so that Nusrat doesn't have to wait for it.

What if no answer comes within ten seconds? The page shouldn't say "Your order failed", because it doesn't know that. It can say: "We didn't get an answer. Press the button again, and you will still get only one order." That is true, because the page sends the same key again.

## What can go wrong, and what helps

| Place | Problem | Protection |
|---|---|---|
| Browser | A double click | Turn the button off while you wait, and use one key for each order |
| Browser | Somebody changes the price | The server reads prices only from its own database |
| Network | The answer gets lost | Send the order again with the same key |
| Server | Wrong or harmful values | Check every field and answer `422` |
| Database | Two people want the last bag | Check and reduce the stock in one `UPDATE` |
| Database | A crash in the middle | A transaction |

Try it yourself. Start the [Express project](../../06-node-express/README.md) and send `sample-order.json` twice. You get two orders, and the stock of the bags falls from 24 to 20. Then read [Idempotency Keys](../../06-node-express/CONCEPTS.md#idempotency-keys) and repair it.
