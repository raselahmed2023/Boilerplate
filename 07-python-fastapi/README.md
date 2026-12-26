# Python + FastAPI

[English](README.md) | [বাংলা](README.bn.md)

An async REST API for a small shop. Customers can see products and place orders. Staff can list orders and move them from "pending" to "delivered". FastAPI checks every request and writes the documentation page for you.

**Step 6 of the [learning path](../LEARNING-PATH.md#step-6-python-and-problem-solving).** Read first: [Virtual Environments](../05-python/CONCEPTS.md#virtual-environments), [Type Hints](../05-python/CONCEPTS.md#type-hints) and [Decorators](../05-python/CONCEPTS.md#decorators).

## How to run

You need [Python](https://www.python.org/downloads/) 3.11 or newer. On macOS or Linux:

```bash
cd 07-python-fastapi
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
cp .env.example .env
python -m uvicorn app.main:app --reload --port 4000
```

On Windows, in PowerShell:

```powershell
cd 07-python-fastapi
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
cp .env.example .env
python -m uvicorn app.main:app --reload --port 4000
```

If PowerShell refuses to run the activation script, skip that line and write `.venv\Scripts\python` instead of `python`.

Open `http://localhost:4000/docs` in your browser. You can read about every address there and send real requests. For the staff addresses, press **Authorize** and enter the `API_KEY` from `.env`.

The data is kept in memory, so it starts fresh each time the server restarts.

## Run the tests

```bash
python -m pytest
```

## Addresses

| Request | Who | What it does |
|---|---|---|
| `GET /health` | Everyone | Tells you that the server is running |
| `GET /api/products?search=rug&inStock=true` | Everyone | Lists products |
| `GET /api/products/{product_id}` | Everyone | Shows one product |
| `POST /api/orders` | Everyone | Places an order |
| `GET /api/orders?status=pending&page=1&limit=10` | Staff | Lists orders, newest first |
| `GET /api/orders/{order_id}` | Staff | Shows one order |
| `PATCH /api/orders/{order_id}/status` | Staff | Changes the status |

An order goes from `pending` to `packed`, `shipped` and `delivered`. Before it is shipped, it can become `cancelled`, and its products return to the stock.

You can also use the terminal. On Windows, write `curl.exe` instead of `curl`.

```bash
curl -X POST http://localhost:4000/api/orders -H "Content-Type: application/json" -d "@sample-order.json"
curl http://localhost:4000/api/orders -H "Authorization: Bearer change-this-to-a-long-random-value"
```

## Read the code in this order

Follow one new order, `POST /api/orders`, through the code:

1. [`app/main.py`](app/main.py): puts the app together.
2. [`app/routers/orders.py`](app/routers/orders.py): finds the function that belongs to the address.
3. [`app/schemas/order.py`](app/schemas/order.py): the rules for an order. FastAPI checks every request against them.
4. [`app/services/order_service.py`](app/services/order_service.py): works out the price, takes the stock and saves the order.
5. [`app/core/errors.py`](app/core/errors.py): every error ends up here and gets the same shape.

## Files

| File | What it contains |
|---|---|
| `app/main.py` | Puts all the parts together |
| `app/core/config.py` | Reads and checks the settings |
| `app/core/errors.py` | Gives every error the same shape |
| `app/core/security.py` | Checks the staff's API key |
| `app/routers/` | The addresses and what they return |
| `app/schemas/` | The shape and rules of the data |
| `app/services/` | The shop's rules, products and orders |
| `advanced/` | One small program for each advanced lesson. Its first lines say how to run it |
| `tests/` | Tests for the rules and the addresses |
| `CONCEPTS.md` | Every FastAPI concept used here, explained |

## Try it

1. On the `/docs` page, place an order with the quantity `0`. The answer names the wrong field.
2. Order four floor rugs. Only three are in stock, so you get a `409`.
3. Remove `API_KEY` from `.env` and start the server. The last lines of the error name the missing setting.

## Use it in your project

1. Copy this folder and replace the products in `app/services/product_service.py`.
2. Set a long random `API_KEY` and your website's address in `.env`.
3. Before real customers use it, add a database, HTTPS, a limit on the size of requests and a limit on how many one visitor can send. Give each staff member their own login instead of one shared key.

The [Express example](../06-node-express/README.md) offers the same API in JavaScript, so you can compare the two. The wording of some error messages differs, and an order id with the wrong format gives `422` here and `404` there.

---

**Next:** [NumPy](../19-numpy/README.md), or go back to the [learning path](../LEARNING-PATH.md).
