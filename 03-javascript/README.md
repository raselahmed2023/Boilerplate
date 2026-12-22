# Pure JavaScript

[English](README.md) | [বাংলা](README.bn.md)

A working shop page in plain JavaScript. Customers can search products, fill a cart, choose a delivery area and use a coupon. The cart is still there after a reload. There are no dependencies and no build step.

**Step 1 of the [learning path](../LEARNING-PATH.md#step-1-web-basics).** Read first: [Elements, tags and attributes](../01-html/CONCEPTS.md#elements-tags-and-attributes) and [Selectors](../02-css/CONCEPTS.md#selectors).

## How to run

The page uses JavaScript modules, so it needs a local server. Run this from the repository's root folder:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Then open <http://localhost:8000/03-javascript/>.

## Run the tests

The tests need [Node.js](https://nodejs.org/) 22 or newer. There is nothing to install.

```bash
cd 03-javascript
npm test
```

## Read the code in this order

Follow what happens when a customer presses **Add to cart**:

1. [`index.html`](index.html): the empty shop. Each `<template>` is a pattern for one product or one line in the cart.
2. [`src/main.js`](src/main.js), from the bottom up: `start()` loads the data, then `openShop()` connects the buttons to the cart.
3. [`src/api/shop.js`](src/api/shop.js): loads the products, and gives a clear message if that fails.
4. [`src/cart/cart.js`](src/cart/cart.js): adds the product, but never more than the stock.
5. [`src/cart/pricing.js`](src/cart/pricing.js): works out the new total.
6. [`src/ui/cart-view.js`](src/ui/cart-view.js): shows the result on the page.

## Files

| File | What it does |
|---|---|
| `src/main.js` | Connects the page, the cart and the data |
| `src/api/shop.js` | Loads products and delivery areas with `fetch` |
| `src/cart/cart.js` | Keeps the cart's items and checks the stock |
| `src/cart/pricing.js` | Works out the discount, delivery and total |
| `src/cart/storage.js` | Saves the cart in `localStorage` |
| `src/ui/` | Shows products and the cart on the page |
| `src/utils/` | Small helpers for prices and debounce |
| `data/` | JSON files that stand in for a real API |
| `tests/` | Tests for everything except the page itself |
| `CONCEPTS.md` | Every JavaScript concept used here, explained |

## Try it

1. Add the storage basket four times. Only three are in stock, so the shop stops you.
2. Add products worth ৳1,000 or more and use the coupon `JUTE10`.
3. Reload the page. Your cart is still there.
4. Rename `data/products.json`, reload to see the error message, then change the name back and press **Try again**.

## Use it in your project

1. Copy this folder.
2. In `src/api/shop.js`, change the addresses to your own API. It should return data shaped like the files in `data/`.
3. Work out prices, discounts and stock again on your server at checkout. Customers can change any code that runs in their browser.

---

**Next:** [Git and GitHub](../13-git-github/README.md), or go back to the [learning path](../LEARNING-PATH.md).
