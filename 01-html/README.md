# Pure HTML

[English](README.md) | [বাংলা](README.bn.md)

Two pages for an online shop, built with HTML only: a product page and an order form. There is no CSS or JavaScript, so you can see exactly what HTML does by itself. The pages look plain on purpose.

**Step 1 of the [learning path](../LEARNING-PATH.md#step-1-web-basics).** You don't need to know anything first.

## How to run

Double-click `index.html` to open it in your browser. There is nothing to install.

To use a local server instead, run this from the repository's root folder and open <http://localhost:8000/01-html/>:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

## Read the code in this order

1. [`index.html`](index.html), the `<head>`: describes the page to browsers and search engines. None of it appears on the page itself.
2. The `<body>` of the same file: a `<header>`, a `<main>` and a `<footer>`, as on almost every website. Each `<section>` in `<main>` has its own heading.
3. [`order.html`](order.html): the order form. Each `<fieldset>` is one group of questions, such as contact details or payment.

## Files

| File | What it contains |
|---|---|
| `index.html` | Product details, photo, video, delivery table, reviews and questions |
| `order.html` | Order form with built-in validation, and a price table |
| `images/` | Product photo in two sizes, and the picture shown when the page is shared |
| `media/` | A short clip of the bag's size, with captions |
| `CONCEPTS.md` | Every HTML concept used here, explained |

## Try the validation

1. Open `order.html` and press **Place order** with the form empty.
2. Enter `12345` as the mobile number and press it again.
3. Fill in everything correctly.

After step 3 you will see an error page. That means the form passed every check: it was sent to `/api/orders`, but no server is there yet to receive it.

## Use it in your project

1. Copy this folder.
2. Replace `https://shop.example.com`, the shop name, the prices and the contact details.
3. Set the form's `action` to your own server's address, and check the data again on that server.

---

**Next:** [CSS](../02-css/README.md), or go back to the [learning path](../LEARNING-PATH.md).
