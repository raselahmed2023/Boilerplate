# Pure HTML concepts

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

HTML gives a web page its structure and meaning. These concepts come from two pages of an online shop: a product page (`index.html`) and an order form (`order.html`). Samples marked `Extra example` are not part of these pages.

<!-- contents -->
**Beginner:** [Elements, tags and attributes](#elements-tags-and-attributes) · [Document structure](#document-structure) · [Headings and text](#headings-and-text) · [Links and lists](#links-and-lists) · [Semantic HTML](#semantic-html) · [Images and media](#images-and-media) · [Tables](#tables) · [Forms](#forms) · [Input types](#input-types)

**Intermediate:** [Native validation](#native-validation) · [Accessibility](#accessibility) · [Responsive images](#responsive-images) · [SEO meta tags](#seo-meta-tags) · [Details and summary](#details-and-summary)

**Advanced:** [Dialog and Popover](#dialog-and-popover) · [ARIA for Custom Widgets](#aria-for-custom-widgets) · [Custom Elements and Shadow DOM](#custom-elements-and-shadow-dom) · [Structured Data with JSON-LD](#structured-data-with-json-ld) · [Loading Scripts and Files](#loading-scripts-and-files)
<!-- /contents -->

## Elements, tags and attributes
<!-- id: elements-and-attributes; level: beginner -->

An HTML page is made of **elements**. Most elements have an opening tag, some content and a closing tag. **Attributes** go inside the opening tag and add details, such as where a link leads.

Some elements have no content, so they have no closing tag. These are called void elements. Examples are `<img>`, `<input>`, `<br>` and `<meta>`.

Knowing these parts helps you read any HTML, because every page is built from them.

<!-- example -->
### Real-world example: a link to the order form

```html index.html
<p><a href="order.html">Order this bag</a></p>
```

- `<p>` is a paragraph, and it contains the link.
- `<a>` is the link element.
- `href` is an attribute, and `order.html` is its value.
- `Order this bag` is the content the customer sees.

<!-- mistake -->
### Common mistake: closing tags in the wrong order

`<p><strong>৳850</p></strong>` overlaps two elements. Close the element you opened last first: `<p><strong>৳850</strong></p>`. Browsers try to repair such errors, but the result may not be what you meant.

## Document structure
<!-- id: document-structure; level: beginner -->

Every page starts with the same skeleton:

- `<!DOCTYPE html>` tells the browser to use modern standards.
- `<html lang="en">` wraps the page and states its language.
- `<head>` holds information about the page, which visitors don't see in the page itself.
- `<body>` holds everything visitors do see.

The `lang` attribute helps screen readers choose the right pronunciation and helps browsers offer translation. For a Bangla page, use `lang="bn"`.

<!-- example -->
### Real-world example: the start of the product page

```html index.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Handwoven Jute Tote Bag | Golden Fibre</title>
```

`charset="UTF-8"` lets the page show every script correctly, including Bangla letters and the ৳ sign. The `viewport` line makes the page fit a phone screen.

<!-- mistake -->
### Common mistake: leaving out the viewport line

Without it, phones draw the page as if the screen were about 980 pixels wide and then shrink it. The text becomes tiny, and customers have to zoom in to read the price.

## Headings and text
<!-- id: headings-and-text; level: beginner -->

Headings run from `<h1>` to `<h6>` and form an outline of the page. Use `<h1>` for the main title, `<h2>` for its sections and `<h3>` for parts of those sections.

For text inside a paragraph, choose the element by meaning:

- `<strong>` marks something important.
- `<em>` adds the stress you would use when speaking.
- `<s>` marks something that no longer applies, such as an old price.
- `<small>` is for side notes, such as copyright text.

Many screen reader users move through a page by jumping between headings, so a clear outline works like a table of contents.

<!-- example -->
### Real-world example: price and description

```html index.html
<p>Price: <strong>৳850</strong> <s>৳1,000</s></p>
<p>A strong everyday bag, woven by hand from <em>natural</em> jute. It carries up to 12 kg.</p>
```

<!-- mistake -->
### Common mistake: choosing a heading for its size

Don't use `<h4>` just because it looks smaller, and don't jump from `<h2>` to `<h4>`. Pick the level that fits the outline, then change the size with CSS.

## Links and lists
<!-- id: links-and-lists; level: beginner -->

A link's `href` can point to several kinds of places:

- another page: `order.html`
- a part of a page: `#main`, which matches `id="main"`
- an email address: `mailto:help@shop.example.com`
- a phone number: `tel:+8801700000000`

Use `<ul>` when the order of the items doesn't matter and `<ol>` when it does. Each item goes in an `<li>`.

<!-- example -->
### Real-world example: cleaning steps

The steps must be followed in order, so the page uses `<ol>`. The browser adds the numbers itself.

```html index.html
<h3>How to clean it</h3>
<ol>
  <li>Brush off dry dust.</li>
  <li>Wipe marks with a damp cloth.</li>
  <li>Dry the bag in the shade.</li>
</ol>
```

<!-- mistake -->
### Common mistake: links that say "click here"

Screen readers can list all the links on a page. Ten links called "click here" tell the listener nothing. Write where the link leads, such as "Order this bag".

## Semantic HTML
<!-- id: semantic-html; level: beginner -->

Semantic elements say what their content **is**, not how it looks:

| Element | Use it for |
|---|---|
| `<header>` | Introductory content, such as the shop name and menu |
| `<nav>` | A group of important links |
| `<main>` | The page's main content, used once per page |
| `<article>` | Content that makes sense by itself, such as a product or a review |
| `<section>` | A themed part of the page, usually with a heading |
| `<footer>` | Closing details, such as contact information |

Browsers, search engines and screen readers all use this meaning. For example, a screen reader user can jump straight to `<main>`. Use `<div>` only when no element fits the meaning.

<!-- example -->
### Real-world example: a customer review

Each review makes sense by itself, so it is an `<article>`, even though it sits inside the product's own `<article>`.

```html index.html
<article>
  <h3>Carries my weekly shopping</h3>
  <p>By Nusrat, <time datetime="2026-11-14">14 November 2026</time></p>
  <p>I take it to the market every Friday. The handles still look new after three months.</p>
</article>
```

`<time>` shows people a friendly date, while `datetime` gives software an exact one.

<!-- mistake -->
### Common mistake: building everything from `<div>`

A `<div>` with a click handler may look like a button, but it can't be reached with the keyboard and isn't announced as a button. A real `<button>` does both for free.

## Images and media
<!-- id: images-and-media; level: beginner -->

`<img>` shows a picture. Its `alt` text replaces the picture for people who can't see it and appears when the file fails to load. `width` and `height` let the browser reserve the right space, so the page doesn't jump as images arrive.

`<figure>` groups an image with its `<figcaption>`.

`<video>` and `<audio>` play media without any plugin. Add `controls` so visitors can play and pause, and a `<track>` with captions for people who can't hear the sound or have it turned off.

<!-- example -->
### Real-world example: a clip that shows the bag's size

```html index.html
<video controls preload="metadata" width="640" height="360" aria-label="Bag measurements">
  <source src="media/bag-size.mp4" type="video/mp4">
  <track kind="captions" src="media/bag-size.en.vtt" srclang="en" label="English" default>
  <p>Your browser can't play this video. <a href="media/bag-size.mp4">Download it</a>.</p>
</video>
```

`preload="metadata"` asks the browser to load only details such as the length at first. This saves mobile data for customers who never press play.

<!-- mistake -->
### Common mistake: poor `alt` text

`alt="image"` and `alt="IMG_2041.png"` help nobody. Describe what matters: "Natural jute tote bag with a long brown handle and a red woven border". If an image is only decoration, write `alt=""` so screen readers skip it. Don't leave the attribute out.

## Tables
<!-- id: tables; level: beginner -->

Use a table for information that has both rows and columns, such as prices, timetables and invoices.

- `<caption>` gives the table a title.
- `<thead>` and `<tbody>` separate the header row from the data.
- `<tr>` is a row, `<th>` is a header cell and `<td>` is a data cell.
- `scope` says whether a header describes its column (`col`) or its row (`row`).

With `scope` in place, a screen reader can read a cell as "Outside Dhaka, Cost, ৳120" instead of just "৳120".

<!-- example -->
### Real-world example: delivery costs

```html index.html
<table>
  <caption>Delivery cost and time by area</caption>
  <thead>
    <tr>
      <th scope="col">Area</th>
      <th scope="col">Cost</th>
      <th scope="col">Time</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Inside Dhaka</th>
      <td>৳60</td>
      <td>1–2 days</td>
    </tr>
```

<!-- mistake -->
### Common mistake: using tables for page layout

Placing a menu and an article in table cells confuses screen readers and breaks on small screens. Use CSS Flexbox or Grid for layout, and keep tables for data.

## Forms
<!-- id: forms; level: beginner -->

A `<form>` collects information and sends it to a server.

- `action` is the address that receives the data.
- `method` is how it is sent. `get` puts the data in the address, which suits a search. `post` sends it in the body of the request, which suits an order.
- `name` on each field is the key the server receives. A field without a `name` is not sent.
- `<label for="email">` belongs to the field with `id="email"`. Clicking the label moves the cursor to that field.
- `<fieldset>` groups related fields, and `<legend>` names the group.

<!-- example -->
### Real-world example: choosing a delivery area

```html order.html
<p>
  <label for="area">Area</label>
  <select id="area" name="area" required>
    <option value="">Choose an area</option>
    <option value="inside-dhaka">Inside Dhaka (৳60)</option>
    <option value="outside-dhaka">Outside Dhaka (৳120)</option>
  </select>
</p>
```

If the customer picks the second option, the server receives `area=inside-dhaka`. The first option has an empty value, so `required` makes the customer choose a real one.

<!-- mistake -->
### Common mistake: sending personal details with `get`

With `method="get"`, the customer's phone number and address appear in the page address. They can then be saved in browser history and server logs. Use `post` for personal data, and always serve the site over HTTPS.

## Input types
<!-- id: input-types; level: beginner -->

The `type` of an `<input>` decides what it accepts and which keyboard a phone shows.

| Type | Good for |
|---|---|
| `text` | Names and short answers |
| `email` | Email addresses |
| `tel` | Phone numbers |
| `number` | Amounts, such as quantity |
| `date` | Dates, with a built-in calendar |
| `radio` | One choice from a few |
| `checkbox` | Yes or no, or several choices |
| `password` | Secrets, hidden while typing |
| `hidden` | Values the customer doesn't need to see |

For longer text, use `<textarea>`. Add `autocomplete` so the browser can fill in details the customer has saved, such as their name and address.

<!-- example -->
### Real-world example: choosing a color

Radio buttons with the same `name` form one group, so only one can be selected.

```html order.html
<fieldset>
  <legend>Color</legend>
  <label><input type="radio" name="color" value="natural" required> Natural</label>
  <label><input type="radio" name="color" value="indigo"> Indigo</label>
  <label><input type="radio" name="color" value="green"> Green</label>
</fieldset>
```

<!-- mistake -->
### Common mistake: using `number` for phone numbers

`type="number"` is for amounts you could add up. It can drop the leading zero from `01712345678` and may show up and down arrows. Use `type="tel"` for phone numbers.

## Native validation
<!-- id: native-validation; level: intermediate -->

The browser can check a form before sending it, without any JavaScript:

- `required`: the field can't be empty.
- `minlength` and `maxlength`: limits on the length of the text.
- `min` and `max`: limits on a number or date.
- `pattern`: a regular expression the whole value must match.
- `type="email"`: the value must look like an email address.

If a check fails, the browser stops the form, moves to the first problem and shows a message. For `pattern`, many browsers add your `title` text to that message, so use it to explain the format.

<!-- example -->
### Real-world example: a Bangladeshi mobile number

```html order.html
<input
  id="phone" name="phone" type="tel" autocomplete="tel"
  pattern="(\+88)?01[3-9][0-9]{8}" title="11 digits, starting with 01"
  aria-describedby="phone-hint" required>
```

The pattern reads: an optional `+88`, then `01`, then one digit from 3 to 9, then exactly eight more digits. The `+88` matters because a browser may fill in the saved number with its country code.

<!-- mistake -->
### Common mistake: trusting only the browser's checks

Anyone can edit the page or send a request without using your form at all. Browser checks help honest customers fix mistakes quickly. The server must check everything again to keep your data safe.

## Accessibility
<!-- id: accessibility; level: intermediate -->

An accessible page works for everyone, including people who use a screen reader, only a keyboard, or a zoomed-in screen. Correct HTML does most of this work: real buttons, labels, headings and `alt` text.

**ARIA** attributes add information that HTML alone can't express:

- `aria-label` gives an element a name when there is no visible text for it.
- `aria-labelledby` uses another element's text as the name.
- `aria-describedby` connects extra help, such as a hint below a field.
- `aria-current="page"` marks the current page in a menu.

<!-- example -->
### Real-world example: the shop's menu

```html index.html
<nav aria-label="Main">
  <ul>
    <li><a href="index.html" aria-current="page">Jute tote bag</a></li>
    <li><a href="order.html">Order</a></li>
    <li><a href="mailto:help@shop.example.com">Email us</a></li>
  </ul>
</nav>
```

A screen reader announces this as "Main navigation" and says which link is the current page. The page also starts with a "Skip to main content" link, so keyboard users don't have to pass through the menu on every page.

<!-- mistake -->
### Common mistake: using ARIA where HTML is enough

`<div role="button">` only changes what is announced. You would still have to add keyboard support yourself. Use `<button>` first, and add ARIA only when no HTML element does the job.

## Responsive images
<!-- id: responsive-images; level: intermediate -->

A small phone doesn't need the same large picture as a sharp desktop screen. With responsive images, you offer several sizes and the browser picks one.

- `srcset` lists the files and their real widths. `480w` means 480 pixels wide.
- `sizes` says how wide the image will appear on the page.
- `src` is used by browsers that don't understand `srcset`.

The browser combines this with the screen's sharpness and downloads only one file. Pages load faster and use less mobile data.

<!-- example -->
### Real-world example: the product photo

```html index.html
<img
  src="images/jute-tote-bag-480.png"
  srcset="images/jute-tote-bag-480.png 480w, images/jute-tote-bag-960.png 960w"
  sizes="(min-width: 40em) 480px, 100vw"
  width="480" height="480"
  alt="Natural jute tote bag with a long brown handle and a red woven border">
```

On a wide screen the image takes up 480 pixels. On a phone it can fill the full width (`100vw`). A sharp screen that needs twice the pixels gets the 960 file.

If you need a different crop for small screens, not just a different size, use the `<picture>` element.

<!-- mistake -->
### Common mistake: leaving out `sizes`

Without `sizes`, the browser assumes the image fills the whole screen width. On a large monitor it may then download the biggest file to show a small picture.

## SEO meta tags
<!-- id: seo-meta-tags; level: intermediate -->

SEO (Search Engine Optimization) means helping search engines understand and show your page. The basics go in `<head>`:

- `<title>` appears in search results and on the browser tab. Make it different on every page.
- `<meta name="description">` is a short summary that search engines may show below the title.
- `<link rel="canonical">` names the main address when the same page can be reached through several.
- `<meta name="robots" content="noindex">` keeps a page, such as the order form, out of search results.

**Open Graph** tags (`og:`) control the title, text and picture shown when someone shares the page on social media. **Structured data** (JSON-LD) describes a product in a form that search engines can read, including its price and stock.

<!-- example -->
### Real-world example: how the bag looks when shared

```html index.html
<meta property="og:type" content="product">
<meta property="og:title" content="Handwoven Jute Tote Bag">
<meta property="og:description" content="Carries up to 12 kg. Three colors, ৳850.">
<meta property="og:url" content="https://shop.example.com/products/jute-tote-bag">
<meta property="og:image" content="https://shop.example.com/images/social-card.png">
```

Use full addresses here, starting with `https://`. Social networks read these tags from outside your site, so `images/social-card.png` alone may not work.

<!-- mistake -->
### Common mistake: the same title on every page

If every page is called "Golden Fibre", customers can't tell the results apart, and neither can someone with ten tabs open. Put the specific part first: "Handwoven Jute Tote Bag | Golden Fibre".

## Details and summary
<!-- id: details-and-summary; level: intermediate -->

`<details>` hides content until the visitor opens it, and `<summary>` is the part that is always visible. It works with a mouse, touch and the keyboard, all without JavaScript.

It suits questions and answers, extra specifications and advanced options: things that only some visitors need. To have the content open at first, add the `open` attribute.

<!-- example -->
### Real-world example: a question about returns

```html index.html
<details>
  <summary>Can I return the bag?</summary>
  <p>Yes. Return it unused within 7 days for a full refund.</p>
</details>
```

<!-- mistake -->
### Common mistake: hiding what customers need

Don't hide the price, the delivery cost or an error message inside `<details>`. Many people will never open it. Keep it for optional information.

## Dialog and Popover
<!-- id: dialog-and-popover; level: advanced -->

Both show something above the page. The browser puts them in the **top layer**, which lies over everything else, so you don't need a `z-index`.

| | `<dialog>` with `showModal()` | `popover` attribute |
|---|---|---|
| The page behind it | can't be used until it closes | can still be used |
| Opened by | one line of JavaScript | a button with `popovertarget` |
| Closed by | Esc or a button inside | Esc, or a click anywhere else |
| Good for | questions and short forms | menus and extra details |

A window that blocks the page like this is called **modal**. The browser moves the focus into it, and back to the button afterwards.

A popover needs no JavaScript: `<button popovertarget="delivery">` opens and closes the element with `id="delivery"` and the attribute `popover`.

<!-- example -->
### Real-world example: a question before an order is cancelled

```html Extra example
<button type="button" id="cancel">Cancel order 1042</button>

<dialog aria-labelledby="question">
  <h2 id="question">Cancel this order?</h2>
  <form method="dialog">
    <button value="keep">Keep it</button>
    <button value="cancel">Cancel the order</button>
  </form>
</dialog>

<script>
  const dialog = document.querySelector("dialog");
  document.querySelector("#cancel").addEventListener("click", () => {
    dialog.returnValue = "";
    dialog.showModal();
  });
  dialog.addEventListener("close", () => {
    if (dialog.returnValue === "cancel") console.log("The order is cancelled");
  });
</script>
```

`method="dialog"` closes the window without sending anything, and `returnValue` becomes the `value` of the pressed button. After Esc, it may still hold an older answer, so the code clears it first.

<!-- mistake -->
### Common mistake: opening it with the `open` attribute

`<dialog open>` shows the box, but it isn't modal. Customers can still click everything behind it, and Esc doesn't close it. Use `showModal()` for questions that need an answer.

## ARIA for Custom Widgets
<!-- id: aria-widgets; level: advanced -->

A part of the page that people operate is called a **widget**, for example a group of tabs. HTML has no element for tabs, so you build them yourself, and then three things are your job:

- **Role**: what is it? `role="tablist"`, `role="tab"` and `role="tabpanel"`.
- **State**: which tab is chosen? Your JavaScript has to keep `aria-selected` up to date.
- **Keyboard**: the Tab key goes only to the chosen tab, and the arrow keys move to the others. The others get `tabindex="-1"`. This is called a **roving tabindex**.

Some changes happen away from the focus, for example "Added to cart". Put such text in a **live region**, an element with `role="status"`. A screen reader then reads each new text aloud.

<!-- example -->
### Real-world example: product details in tabs

```html Extra example
<div role="tablist" aria-label="About the bag">
  <button type="button" role="tab" id="size-tab" aria-controls="size" aria-selected="true">Size</button>
  <button type="button" role="tab" id="care-tab" aria-controls="care" aria-selected="false" tabindex="-1">Care</button>
</div>
<div role="tabpanel" id="size" aria-labelledby="size-tab" tabindex="0">38 × 42 cm</div>
<div role="tabpanel" id="care" aria-labelledby="care-tab" tabindex="0" hidden>Wipe it with a damp cloth.</div>

<script>
  function choose(chosen) {
    for (const tab of document.querySelectorAll('[role="tab"]')) {
      tab.setAttribute("aria-selected", tab === chosen);
      tab.tabIndex = tab === chosen ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")).hidden = tab !== chosen;
    }
    chosen.focus();
  }
</script>
```

`choose` must run after a click and after the left and right arrow keys. A screen reader then says something like "Care, tab, selected, 2 of 2".

<!-- mistake -->
### Common mistake: a role without its keys

A role is a promise. With `role="menu"` on the shop's navigation, people expect the arrow keys to work, as in the menu of a program. If they don't, the page is harder to use than before. For a list of links, `<nav>` and `<ul>` are right.

## Custom Elements and Shadow DOM
<!-- id: custom-elements; level: advanced -->

You can teach the browser a new element, such as `<product-card>`. The name must contain a hyphen, so it can never clash with an element that HTML gets later. Three parts work together:

- **Custom element**: `customElements.define()` connects the name with a JavaScript class.
- **Template**: the content of `<template>` stays invisible until you copy it.
- **Shadow DOM**: a separate part inside the element. Selectors of the page don't match anything in it, and its own styles don't get out.

A `<slot>` marks the place where the content from the page appears. Inherited values such as `color` and `font-family` still come in, and CSS Variables too. So the card can use the colors of the shop.

<!-- example -->
### Real-world example: a product card for every page

```html Extra example
<template id="product-card">
  <style>p { margin: 0; color: darkgreen; }</style>
  <slot></slot>
  <p></p>
</template>

<product-card price="850">Jute tote bag</product-card>
<product-card price="320">Coasters</product-card>

<script>
  customElements.define("product-card", class extends HTMLElement {
    constructor() {
      super();
      const { content } = document.querySelector("#product-card");
      this.attachShadow({ mode: "open" }).append(content.cloneNode(true));
    }
    connectedCallback() {
      this.shadowRoot.querySelector("p").textContent = `৳${this.getAttribute("price")}`;
    }
  });
</script>
```

The browser runs `connectedCallback` when the card is added to the page. The rule for `p` colors only the price inside the card, not the paragraphs of the page.

<!-- mistake -->
### Common mistake: building the inside in `connectedCallback`

`connectedCallback` runs again each time the element is moved, for example when you sort the products. A second `attachShadow` then stops with an error. Create the Shadow DOM in the `constructor`, which runs only once.

## Structured Data with JSON-LD
<!-- id: structured-data; level: advanced -->

People see at once that ৳850 is a price. For a program, it is only text. **Structured data** repeats the important facts in a fixed form. The usual form is **JSON-LD**: JSON in a `<script>` element that the browser neither runs nor shows.

- `@context` says where the words come from, usually schema.org.
- `@type` says what is described, such as `Product` or `Offer`.
- For a product that people can buy, Google requires `name`, `image` and an offer with `price` and `priceCurrency`.
- Write the price as a plain number: `"1200"`, not `"৳1,200"`.

A search result can then show the price, the stock and the stars. This is called a **rich result**. Google doesn't promise to show it. You can check a page with Google's Rich Results Test.

<!-- example -->
### Real-world example: a bag with a price and ratings

```html Extra example
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Handwoven Jute Tote Bag",
    "image": "https://shop.example.com/images/jute-tote-bag-960.png",
    "brand": { "@type": "Brand", "name": "Golden Fibre" },
    "offers": {
      "@type": "Offer",
      "price": "850",
      "priceCurrency": "BDT",
      "availability": "https://schema.org/InStock"
    },
    "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.5", "reviewCount": "38" }
  }
</script>
```

The objects are nested as in real life: the product has a brand, an offer and a rating. Each one has its own `@type`.

<!-- mistake -->
### Common mistake: facts that customers can't see

If the JSON-LD mentions 4.5 stars, the same rating must be on the page, and it must come from real customers. For invented or hidden facts, Google can stop showing rich results for the page. Create the page and the JSON-LD from the same data, so that a new price changes both.

## Loading Scripts and Files
<!-- id: resource-loading; level: advanced -->

The browser reads HTML from top to bottom. A plain `<script src>` stops it: the file must arrive and run first, because it could change the page. A CSS file in the `<head>` doesn't stop the reading, but nothing is shown until it has arrived.

| Script | While it loads | It runs |
|---|---|---|
| `<script src>` | the page waits | at once |
| `defer` or `type="module"` | the page continues | after all the HTML, in order |
| `async` | the page continues | as soon as it arrives, in any order |

You can also give the browser hints about other files:

- `preload`: this file is needed soon.
- `preconnect`: connect to this server early.
- `fetchpriority="high"`: this one is more important.
- `loading="lazy"`: load this picture only when the visitor comes near it.

<!-- example -->
### Real-world example: a fast product page

```html Extra example
<head>
  <link rel="preconnect" href="https://images.example.com">
  <link rel="preload" href="fonts/bangla.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="styles/main.css">
  <script type="module" src="cart.js"></script>
  <script async src="https://stats.example.com/count.js"></script>
</head>
<body>
  <img src="https://images.example.com/bag.webp" fetchpriority="high" width="480" height="480" alt="Jute tote bag">
  <!-- Further down the page -->
  <img src="https://images.example.com/rug.webp" loading="lazy" width="240" height="240" alt="Floor rug">
</body>
```

`cart.js` needs the buttons, so it runs after the HTML. The visitor counter needs nothing from the page, so `async` is fine. Without `preload`, the browser would find the font only after reading the CSS.

<!-- mistake -->
### Common mistake: `loading="lazy"` on the first picture

The browser must first work out the layout to know whether a lazy picture is visible. The main photo then arrives later than without the attribute. Use `lazy` only for pictures further down.
