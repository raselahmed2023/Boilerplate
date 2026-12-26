# Pure HTML-এর ধারণাসমূহ

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

HTML একটি ওয়েব পৃষ্ঠার কাঠামো ও অর্থ নির্ধারণ করে। এখানকার ধারণাগুলো একটি অনলাইন দোকানের দুটি পৃষ্ঠা থেকে নেওয়া হয়েছে: পণ্যের পৃষ্ঠা (`index.html`) এবং অর্ডার করার ফর্ম (`order.html`)। `Extra example` লেখা নমুনাগুলো এই পৃষ্ঠাগুলোর অংশ নয়।

<!-- contents -->
**প্রাথমিক স্তর:** [Element, Tag ও Attribute](#element-tag-ও-attribute) · [পৃষ্ঠার মূল কাঠামো](#পৃষ্ঠার-মূল-কাঠামো) · [শিরোনাম ও লেখা](#শিরোনাম-ও-লেখা) · [লিংক ও তালিকা](#লিংক-ও-তালিকা) · [Semantic HTML](#semantic-html) · [ছবি ও মিডিয়া](#ছবি-ও-মিডিয়া) · [টেবিল](#টেবিল) · [ফর্ম](#ফর্ম) · [Input-এর ধরন](#input-এর-ধরন)

**মধ্যম স্তর:** [ব্রাউজারের নিজস্ব যাচাই (Native Validation)](#ব্রাউজারের-নিজস্ব-যাচাই-native-validation) · [সবার জন্য ব্যবহারযোগ্যতা (Accessibility)](#সবার-জন্য-ব্যবহারযোগ্যতা-accessibility) · [পর্দা অনুযায়ী ছবি (Responsive Image)](#পর্দা-অনুযায়ী-ছবি-responsive-image) · [SEO Meta Tag](#seo-meta-tag) · [Details ও Summary](#details-ও-summary)

**উচ্চতর স্তর:** [Dialog ও Popover](#dialog-ও-popover) · [নিজের বানানো Widget-এ ARIA](#নিজের-বানানো-widget-এ-aria) · [Custom Element ও Shadow DOM](#custom-element-ও-shadow-dom) · [JSON-LD দিয়ে Structured Data](#json-ld-দিয়ে-structured-data) · [Script ও ফাইল লোড করা](#script-ও-ফাইল-লোড-করা)
<!-- /contents -->

## Element, Tag ও Attribute
<!-- id: elements-and-attributes; level: beginner -->

একটি HTML পৃষ্ঠা অনেকগুলো **Element** দিয়ে তৈরি। বেশির ভাগ Element-এর তিনটি অংশ থাকে: শুরুর Tag, ভেতরের লেখা এবং শেষের Tag। শুরুর Tag-এর ভেতরে **Attribute** বসিয়ে বাড়তি তথ্য দেওয়া হয়, যেমন একটি লিংক কোথায় নিয়ে যাবে।

কিছু Element-এর ভেতরে কোনো লেখা থাকে না, তাই সেগুলোর শেষের Tag-ও নেই। এদের বলা হয় Void Element। যেমন `<img>`, `<input>`, `<br>` ও `<meta>`।

এই অংশগুলো চিনতে পারলে যেকোনো HTML পড়া সহজ হয়ে যায়, কারণ সব পৃষ্ঠাই এগুলো দিয়ে গড়া।

<!-- example -->
### বাস্তব উদাহরণ: অর্ডার ফর্মে যাওয়ার লিংক

```html index.html
<p><a href="order.html">Order this bag</a></p>
```

- `<p>` একটি অনুচ্ছেদ, যার ভেতরে লিংকটি রয়েছে।
- `<a>` হলো লিংক তৈরির Element।
- `href` একটি Attribute, আর `order.html` তার মান।
- `Order this bag` লেখাটি ক্রেতা দেখতে পান।

<!-- mistake -->
### সাধারণ ভুল: ভুল ক্রমে Tag বন্ধ করা

`<p><strong>৳850</p></strong>` লিখলে দুটি Element একটি আরেকটির ওপর এসে পড়ে। যে Element সবার শেষে খুলেছেন, সেটি সবার আগে বন্ধ করুন: `<p><strong>৳850</strong></p>`। ব্রাউজার এ ধরনের ভুল ঠিক করার চেষ্টা করে, তবে ফলাফল আপনার ইচ্ছামতো না-ও হতে পারে।

## পৃষ্ঠার মূল কাঠামো
<!-- id: document-structure; level: beginner -->

প্রতিটি পৃষ্ঠা একই কাঠামো দিয়ে শুরু হয়:

- `<!DOCTYPE html>` ব্রাউজারকে আধুনিক নিয়ম মেনে চলতে বলে।
- `<html lang="en">` পুরো পৃষ্ঠাকে ঘিরে রাখে এবং পৃষ্ঠার ভাষা জানায়।
- `<head>` অংশে পৃষ্ঠা সম্পর্কে তথ্য থাকে, যা মূল পৃষ্ঠায় দেখা যায় না।
- `<body>` অংশে থাকে সেই সবকিছু, যা পাঠক দেখতে পান।

`lang` Attribute দেখে স্ক্রিন রিডার সঠিক উচ্চারণ বেছে নেয় এবং ব্রাউজার অনুবাদের প্রস্তাব দিতে পারে। বাংলা পৃষ্ঠার জন্য `lang="bn"` লিখুন।

<!-- example -->
### বাস্তব উদাহরণ: পণ্যের পৃষ্ঠার শুরুর অংশ

```html index.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Handwoven Jute Tote Bag | Golden Fibre</title>
```

`charset="UTF-8"` থাকলে সব ভাষার লেখা ঠিকভাবে দেখা যায়, যার মধ্যে বাংলা অক্ষর এবং ৳ চিহ্নও রয়েছে। `viewport` লাইনটি পৃষ্ঠাকে ফোনের পর্দার মাপে মানিয়ে নেয়।

<!-- mistake -->
### সাধারণ ভুল: `viewport` লাইনটি বাদ দেওয়া

এই লাইন না থাকলে ফোন ধরে নেয় পর্দাটি প্রায় ৯৮০ পিক্সেল চওড়া, তারপর পুরো পৃষ্ঠা ছোট করে দেখায়। ফলে লেখা খুব ছোট হয়ে যায় এবং শুধু দাম পড়তেও ক্রেতাকে পর্দা বড় করে দেখতে হয়।

## শিরোনাম ও লেখা
<!-- id: headings-and-text; level: beginner -->

শিরোনামের ছয়টি স্তর আছে, `<h1>` থেকে `<h6>` পর্যন্ত। এগুলো মিলে পৃষ্ঠার একটি রূপরেখা তৈরি হয়। মূল শিরোনামে `<h1>`, তার বিভিন্ন অংশে `<h2>` এবং সেই অংশগুলোর ভেতরের ভাগে `<h3>` ব্যবহার করুন।

অনুচ্ছেদের ভেতরের লেখার জন্য অর্থ বুঝে Element বেছে নিন:

- `<strong>` গুরুত্বপূর্ণ কিছু বোঝায়।
- `<em>` এমন শব্দ বোঝায়, যা কথা বলার সময় জোর দিয়ে উচ্চারণ করা হয়।
- `<s>` এমন কিছু বোঝায়, যা এখন আর প্রযোজ্য নয়। যেমন পুরোনো দাম।
- `<small>` পার্শ্বটীকার জন্য, যেমন স্বত্বাধিকারের লেখা।

স্ক্রিন রিডার ব্যবহারকারীদের অনেকেই এক শিরোনাম থেকে আরেক শিরোনামে গিয়ে পৃষ্ঠা পড়েন। তাই পরিষ্কার রূপরেখা তাঁদের কাছে সূচিপত্রের মতো কাজ করে।

<!-- example -->
### বাস্তব উদাহরণ: দাম ও বিবরণ

```html index.html
<p>Price: <strong>৳850</strong> <s>৳1,000</s></p>
<p>A strong everyday bag, woven by hand from <em>natural</em> jute. It carries up to 12 kg.</p>
```

<!-- mistake -->
### সাধারণ ভুল: আকার দেখে শিরোনাম বাছাই করা

দেখতে ছোট বলেই `<h4>` ব্যবহার করবেন না, আবার `<h2>`-এর পর সরাসরি `<h4>`-এও চলে যাবেন না। রূপরেখার সঙ্গে মেলে এমন স্তর বেছে নিন, তারপর CSS দিয়ে আকার বদলান।

## লিংক ও তালিকা
<!-- id: links-and-lists; level: beginner -->

লিংকের `href` বিভিন্ন ধরনের জায়গায় নিয়ে যেতে পারে:

- অন্য একটি পৃষ্ঠায়: `order.html`
- পৃষ্ঠার নির্দিষ্ট অংশে: `#main`, যা `id="main"` থাকা অংশকে খুঁজে নেয়
- ইমেইল ঠিকানায়: `mailto:help@shop.example.com`
- ফোন নম্বরে: `tel:+8801700000000`

তালিকার ক্রম গুরুত্বপূর্ণ না হলে `<ul>` এবং গুরুত্বপূর্ণ হলে `<ol>` ব্যবহার করুন। প্রতিটি বিষয় একটি `<li>`-এর ভেতরে থাকে।

<!-- example -->
### বাস্তব উদাহরণ: ব্যাগ পরিষ্কারের ধাপ

ধাপগুলো ক্রম অনুসারে করতে হয়, তাই এখানে `<ol>` ব্যবহার করা হয়েছে। ব্রাউজার নিজেই ক্রমিক সংখ্যা বসিয়ে দেয়।

```html index.html
<h3>How to clean it</h3>
<ol>
  <li>Brush off dry dust.</li>
  <li>Wipe marks with a damp cloth.</li>
  <li>Dry the bag in the shade.</li>
</ol>
```

<!-- mistake -->
### সাধারণ ভুল: লিংকে শুধু "এখানে ক্লিক করুন" লেখা

স্ক্রিন রিডার একটি পৃষ্ঠার সব লিংকের তালিকা পড়ে শোনাতে পারে। সেখানে দশবার "এখানে ক্লিক করুন" শুনলে শ্রোতা কিছুই বুঝবেন না। লিংকটি কোথায় নিয়ে যাবে তা লিখুন, যেমন "এই ব্যাগটি অর্ডার করুন"।

## Semantic HTML
<!-- id: semantic-html; level: beginner -->

Semantic Element জানায় তার ভেতরের বিষয়টি **আসলে কী**, দেখতে কেমন তা নয়:

| Element | যে কাজে ব্যবহার করবেন |
|---|---|
| `<header>` | শুরুর পরিচিতি, যেমন দোকানের নাম ও মেনু |
| `<nav>` | গুরুত্বপূর্ণ লিংকের সমষ্টি |
| `<main>` | পৃষ্ঠার মূল বিষয়, যা প্রতি পৃষ্ঠায় একবারই থাকে |
| `<article>` | আলাদাভাবেও অর্থপূর্ণ এমন বিষয়, যেমন একটি পণ্য বা মতামত |
| `<section>` | পৃষ্ঠার একটি বিষয়ভিত্তিক অংশ, সাধারণত শিরোনামসহ |
| `<footer>` | শেষের তথ্য, যেমন যোগাযোগের ঠিকানা |

ব্রাউজার, সার্চ ইঞ্জিন ও স্ক্রিন রিডার সবাই এই অর্থ কাজে লাগায়। যেমন স্ক্রিন রিডার ব্যবহারকারী সরাসরি `<main>` অংশে চলে যেতে পারেন। কোনো Element-এর অর্থই না মিললে তবেই `<div>` ব্যবহার করুন।

<!-- example -->
### বাস্তব উদাহরণ: একজন ক্রেতার মতামত

প্রতিটি মতামত আলাদাভাবেও অর্থপূর্ণ, তাই সেটি একটি `<article>`। পণ্যের নিজস্ব `<article>`-এর ভেতরে থাকলেও এটি সঠিক।

```html index.html
<article>
  <h3>Carries my weekly shopping</h3>
  <p>By Nusrat, <time datetime="2026-11-14">14 November 2026</time></p>
  <p>I take it to the market every Friday. The handles still look new after three months.</p>
</article>
```

`<time>` মানুষকে সহজবোধ্য তারিখ দেখায়, আর `datetime` সফটওয়্যারকে নির্ভুল তারিখ জানায়।

<!-- mistake -->
### সাধারণ ভুল: সবকিছু `<div>` দিয়ে তৈরি করা

ক্লিক করার ব্যবস্থা যোগ করলে একটি `<div>` দেখতে বোতামের মতো হতে পারে। কিন্তু কিবোর্ড দিয়ে সেখানে পৌঁছানো যায় না, স্ক্রিন রিডারও তাকে বোতাম হিসেবে চেনে না। আসল `<button>` ব্যবহার করলে দুটি সুবিধাই এমনিতে পাওয়া যায়।

## ছবি ও মিডিয়া
<!-- id: images-and-media; level: beginner -->

`<img>` ছবি দেখায়। যাঁরা ছবি দেখতে পান না, তাঁদের কাছে `alt`-এর লেখাটি ছবির বিকল্প হিসেবে কাজ করে। ছবি লোড না হলেও এই লেখা দেখা যায়। `width` ও `height` দেওয়া থাকলে ব্রাউজার আগেই সঠিক জায়গা রেখে দেয়, তাই ছবি আসার সময় পৃষ্ঠা নড়ে ওঠে না।

`<figure>` একটি ছবি ও তার পরিচিতি `<figcaption>`-কে একসঙ্গে রাখে।

`<video>` ও `<audio>` বাড়তি কোনো সফটওয়্যার ছাড়াই ভিডিও ও শব্দ চালায়। দর্শক যেন চালাতে ও থামাতে পারেন, সে জন্য `controls` দিন। যাঁরা শুনতে পান না বা শব্দ বন্ধ রেখেছেন, তাঁদের জন্য `<track>` দিয়ে পর্দায় লেখা দেখান।

<!-- example -->
### বাস্তব উদাহরণ: ব্যাগের মাপ দেখানোর ভিডিও

```html index.html
<video controls preload="metadata" width="640" height="360" aria-label="Bag measurements">
  <source src="media/bag-size.mp4" type="video/mp4">
  <track kind="captions" src="media/bag-size.en.vtt" srclang="en" label="English" default>
  <p>Your browser can't play this video. <a href="media/bag-size.mp4">Download it</a>.</p>
</video>
```

`preload="metadata"` ব্রাউজারকে শুরুতে শুধু ভিডিওর দৈর্ঘ্যের মতো তথ্য আনতে বলে। যাঁরা ভিডিওটি চালাবেন না, তাঁদের মোবাইল ডেটা এতে বেঁচে যায়।

<!-- mistake -->
### সাধারণ ভুল: অর্থহীন `alt` লেখা

`alt="image"` বা `alt="IMG_2041.png"` লিখলে কারও কোনো উপকার হয় না। ছবিতে যা গুরুত্বপূর্ণ তা বর্ণনা করুন, যেমন "লম্বা বাদামি হাতল ও লাল বোনা পাড়সহ পাটের ব্যাগ"। ছবিটি শুধু সাজসজ্জার জন্য হলে `alt=""` লিখুন, তাহলে স্ক্রিন রিডার সেটি এড়িয়ে যাবে। Attribute-টি একেবারে বাদ দেবেন না।

## টেবিল
<!-- id: tables; level: beginner -->

যে তথ্যে সারি ও কলাম দুটিই আছে, তার জন্য টেবিল ব্যবহার করুন। যেমন মূল্যতালিকা, সময়সূচি বা চালান।

- `<caption>` টেবিলের শিরোনাম দেয়।
- `<thead>` ও `<tbody>` শিরোনামের সারি ও মূল তথ্যকে আলাদা করে।
- `<tr>` একটি সারি, `<th>` শিরোনামের ঘর এবং `<td>` তথ্যের ঘর।
- `scope` জানায় শিরোনামটি তার কলামের (`col`) নাকি সারির (`row`) পরিচয় দিচ্ছে।

`scope` থাকলে স্ক্রিন রিডার শুধু "৳120" না পড়ে তার সঙ্গে সারি ও কলামের নামও পড়ে শোনাতে পারে। ফলে শ্রোতা বুঝতে পারেন, টাকার অঙ্কটি ঢাকার বাইরে পণ্য পাঠানোর খরচ।

<!-- example -->
### বাস্তব উদাহরণ: পণ্য পৌঁছানোর খরচ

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
### সাধারণ ভুল: পৃষ্ঠা সাজাতে টেবিল ব্যবহার করা

টেবিলের ঘরে মেনু বা মূল লেখা বসালে স্ক্রিন রিডার বিভ্রান্ত হয় এবং ছোট পর্দায় পৃষ্ঠা ভেঙে যায়। পৃষ্ঠা সাজাতে CSS-এর Flexbox বা Grid ব্যবহার করুন, আর টেবিল রাখুন শুধু তথ্যের জন্য।

## ফর্ম
<!-- id: forms; level: beginner -->

`<form>` ব্যবহারকারীর কাছ থেকে তথ্য নিয়ে সার্ভারে পাঠায়।

- `action` হলো সেই ঠিকানা, যেখানে তথ্য যাবে।
- `method` জানায় তথ্য কীভাবে যাবে। `get` তথ্যগুলো ঠিকানার সঙ্গে জুড়ে দেয়, যা খোঁজার কাজে মানানসই। `post` তথ্য পাঠায় অনুরোধের ভেতরে, যা অর্ডারের জন্য উপযুক্ত।
- প্রতিটি ঘরের `name` দেখে সার্ভার বোঝে কোনটি কোন তথ্য। যে ঘরে `name` নেই, তার তথ্য পাঠানো হয় না।
- `<label for="email">` যুক্ত থাকে `id="email"` দেওয়া ঘরের সঙ্গে। লেখাটিতে ক্লিক করলেই কার্সর সেই ঘরে চলে যায়।
- `<fieldset>` সম্পর্কিত ঘরগুলোকে একসঙ্গে রাখে, আর `<legend>` সেই অংশের নাম দেয়।

<!-- example -->
### বাস্তব উদাহরণ: পণ্য পৌঁছানোর এলাকা বাছাই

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

ক্রেতা দ্বিতীয়টি বেছে নিলে সার্ভার পাবে `area=inside-dhaka`। প্রথমটির মান ফাঁকা, তাই `required` থাকায় ক্রেতাকে একটি আসল এলাকা বেছে নিতেই হয়।

<!-- mistake -->
### সাধারণ ভুল: ব্যক্তিগত তথ্য `get` দিয়ে পাঠানো

`method="get"` ব্যবহার করলে ক্রেতার ফোন নম্বর ও ঠিকানা পৃষ্ঠার ঠিকানার মধ্যেই দেখা যায়। পরে সেগুলো ব্রাউজারের ইতিহাসে এবং সার্ভারের লগে থেকে যেতে পারে। ব্যক্তিগত তথ্যের জন্য `post` ব্যবহার করুন এবং ওয়েবসাইট সব সময় HTTPS-এ চালান।

## Input-এর ধরন
<!-- id: input-types; level: beginner -->

`<input>`-এর `type` ঠিক করে দেয় ঘরটি কী ধরনের তথ্য নেবে এবং ফোনে কোন কিবোর্ড দেখা যাবে।

| ধরন | যে কাজে উপযোগী |
|---|---|
| `text` | নাম ও ছোট উত্তর |
| `email` | ইমেইল ঠিকানা |
| `tel` | ফোন নম্বর |
| `number` | পরিমাণ, যেমন কয়টি পণ্য |
| `date` | তারিখ, সঙ্গে ক্যালেন্ডার থাকে |
| `radio` | কয়েকটির মধ্যে একটি বাছাই |
| `checkbox` | হ্যাঁ বা না, অথবা একাধিক বাছাই |
| `password` | গোপন লেখা, যা টাইপ করার সময় আড়ালে থাকে |
| `hidden` | যে মান ক্রেতার দেখার প্রয়োজন নেই |

বড় লেখার জন্য `<textarea>` ব্যবহার করুন। `autocomplete` যোগ করলে ব্রাউজার ক্রেতার আগে সংরক্ষণ করা নাম বা ঠিকানা নিজেই বসিয়ে দিতে পারে।

<!-- example -->
### বাস্তব উদাহরণ: রং বাছাই

একই `name` থাকা `radio` বোতামগুলো মিলে একটি দল হয়, তাই একবারে একটিই বেছে নেওয়া যায়।

```html order.html
<fieldset>
  <legend>Color</legend>
  <label><input type="radio" name="color" value="natural" required> Natural</label>
  <label><input type="radio" name="color" value="indigo"> Indigo</label>
  <label><input type="radio" name="color" value="green"> Green</label>
</fieldset>
```

<!-- mistake -->
### সাধারণ ভুল: ফোন নম্বরে `number` ব্যবহার করা

`type="number"` এমন সংখ্যার জন্য, যা যোগ-বিয়োগ করা যায়। এটি `01712345678` থেকে শুরুর শূন্যটি ফেলে দিতে পারে এবং পাশে সংখ্যা বাড়ানো-কমানোর তীরচিহ্ন দেখাতে পারে। ফোন নম্বরের জন্য `type="tel"` ব্যবহার করুন।

## ব্রাউজারের নিজস্ব যাচাই (Native Validation)
<!-- id: native-validation; level: intermediate -->

JavaScript ছাড়াই ব্রাউজার ফর্ম পাঠানোর আগে তথ্য যাচাই করতে পারে:

- `required`: ঘরটি ফাঁকা রাখা যাবে না।
- `minlength` ও `maxlength`: লেখার সর্বনিম্ন ও সর্বোচ্চ দৈর্ঘ্য।
- `min` ও `max`: সংখ্যা বা তারিখের সীমা।
- `pattern`: একটি Regular Expression, যার সঙ্গে পুরো লেখাটি মিলতে হবে।
- `type="email"`: লেখাটি ইমেইল ঠিকানার মতো হতে হবে।

কোনো যাচাই ব্যর্থ হলে ব্রাউজার ফর্মটি পাঠায় না। বরং প্রথম সমস্যার জায়গায় গিয়ে একটি বার্তা দেখায়। `pattern`-এর ক্ষেত্রে অনেক ব্রাউজার বার্তার সঙ্গে আপনার `title`-এর লেখাটিও দেখায়, তাই সেখানে সঠিক নিয়মটি বুঝিয়ে লিখুন।

<!-- example -->
### বাস্তব উদাহরণ: বাংলাদেশের মোবাইল নম্বর

```html order.html
<input
  id="phone" name="phone" type="tel" autocomplete="tel"
  pattern="(\+88)?01[3-9][0-9]{8}" title="11 digits, starting with 01"
  aria-describedby="phone-hint" required>
```

`pattern`-টির অর্থ হলো: শুরুতে `+88` থাকতেও পারে, না-ও থাকতে পারে। তারপর `01`, তারপর ৩ থেকে ৯-এর মধ্যে একটি অঙ্ক, আর শেষে ঠিক আরও আটটি অঙ্ক। `+88` রাখার কারণ হলো, ব্রাউজার অনেক সময় দেশের কোডসহ সংরক্ষিত নম্বর বসিয়ে দেয়।

<!-- mistake -->
### সাধারণ ভুল: শুধু ব্রাউজারের যাচাইয়ের ওপর ভরসা করা

যে কেউ পৃষ্ঠাটি বদলে ফেলতে পারেন, এমনকি আপনার ফর্ম ব্যবহার না করেই সরাসরি সার্ভারে তথ্য পাঠাতে পারেন। ব্রাউজারের যাচাই সাধারণ ক্রেতাকে দ্রুত ভুল শোধরাতে সাহায্য করে। তথ্য নিরাপদ রাখতে সার্ভারকে সবকিছু আবার যাচাই করতেই হবে।

## সবার জন্য ব্যবহারযোগ্যতা (Accessibility)
<!-- id: accessibility; level: intermediate -->

Accessibility মানে পৃষ্ঠাটি যেন সবাই ব্যবহার করতে পারেন। কেউ হয়তো স্ক্রিন রিডার ব্যবহার করেন, কেউ শুধু কিবোর্ড, আবার কেউ পর্দা অনেক বড় করে দেখেন। সঠিক HTML এই কাজের বেশির ভাগই করে দেয়: আসল বোতাম, `label`, শিরোনাম এবং `alt` লেখা।

শুধু HTML দিয়ে যা বোঝানো যায় না, তার জন্য আছে **ARIA** Attribute:

- `aria-label` এমন Element-এর নাম দেয়, যার কোনো দৃশ্যমান লেখা নেই।
- `aria-labelledby` অন্য একটি Element-এর লেখাকে নাম হিসেবে ব্যবহার করে।
- `aria-describedby` বাড়তি সাহায্য যুক্ত করে, যেমন ঘরের নিচের নির্দেশনা।
- `aria-current="page"` মেনুতে বর্তমান পৃষ্ঠাটি চিহ্নিত করে।

<!-- example -->
### বাস্তব উদাহরণ: দোকানের মেনু

```html index.html
<nav aria-label="Main">
  <ul>
    <li><a href="index.html" aria-current="page">Jute tote bag</a></li>
    <li><a href="order.html">Order</a></li>
    <li><a href="mailto:help@shop.example.com">Email us</a></li>
  </ul>
</nav>
```

স্ক্রিন রিডার এটিকে মূল মেনু হিসেবে পরিচয় করিয়ে দেয় এবং কোন লিংকটি বর্তমান পৃষ্ঠার, তা-ও জানায়। এ ছাড়া পৃষ্ঠার একেবারে শুরুতে সরাসরি মূল অংশে যাওয়ার একটি লিংক আছে। তাই কিবোর্ড ব্যবহারকারীকে প্রতিবার পুরো মেনু পার হতে হয় না।

<!-- mistake -->
### সাধারণ ভুল: HTML যথেষ্ট হলেও ARIA ব্যবহার করা

`<div role="button">` লিখলে শুধু স্ক্রিন রিডারের ঘোষণাটুকু বদলায়। কিবোর্ড দিয়ে চালানোর ব্যবস্থা আপনাকেই আলাদা করে তৈরি করতে হবে। তাই আগে `<button>` ব্যবহার করুন। কোনো HTML Element দিয়ে কাজ না হলে তবেই ARIA যোগ করুন।

## পর্দা অনুযায়ী ছবি (Responsive Image)
<!-- id: responsive-images; level: intermediate -->

বড় ও সূক্ষ্ম পর্দার কম্পিউটারে যত বড় ছবি লাগে, ছোট ফোনে তত বড় ছবির দরকার হয় না। Responsive Image পদ্ধতিতে আপনি কয়েকটি মাপের ছবি দেন, আর ব্রাউজার তার মধ্য থেকে উপযুক্তটি বেছে নেয়।

- `srcset` ছবির ফাইলগুলো ও সেগুলোর প্রকৃত প্রস্থ জানায়। `480w` মানে ছবিটি ৪৮০ পিক্সেল চওড়া।
- `sizes` জানায় পৃষ্ঠায় ছবিটি কতটা চওড়া দেখাবে।
- যেসব ব্রাউজার `srcset` বোঝে না, সেগুলো `src` ব্যবহার করে।

ব্রাউজার এই তথ্যের সঙ্গে পর্দার সূক্ষ্মতা মিলিয়ে একটি মাত্র ফাইল নামায়। ফলে পৃষ্ঠা দ্রুত খোলে এবং মোবাইল ডেটা কম খরচ হয়।

<!-- example -->
### বাস্তব উদাহরণ: পণ্যের ছবি

```html index.html
<img
  src="images/jute-tote-bag-480.png"
  srcset="images/jute-tote-bag-480.png 480w, images/jute-tote-bag-960.png 960w"
  sizes="(min-width: 40em) 480px, 100vw"
  width="480" height="480"
  alt="Natural jute tote bag with a long brown handle and a red woven border">
```

চওড়া পর্দায় ছবিটি ৪৮০ পিক্সেল জায়গা নেয়। ফোনে এটি পুরো প্রস্থ (`100vw`) জুড়ে থাকতে পারে। যে সূক্ষ্ম পর্দায় দ্বিগুণ পিক্সেল লাগে, সেখানে ৯৬০ পিক্সেলের ফাইলটি আসে।

ছোট পর্দার জন্য শুধু ভিন্ন মাপ নয়, ভিন্নভাবে কাটা ছবি লাগলে `<picture>` ব্যবহার করুন।

<!-- mistake -->
### সাধারণ ভুল: `sizes` বাদ দেওয়া

`sizes` না থাকলে ব্রাউজার ধরে নেয় ছবিটি পর্দার পুরো প্রস্থ জুড়ে থাকবে। ফলে বড় মনিটরে একটি ছোট ছবি দেখাতেও সবচেয়ে বড় ফাইলটি নামতে পারে।

## SEO Meta Tag
<!-- id: seo-meta-tags; level: intermediate -->

SEO (Search Engine Optimization) মানে সার্চ ইঞ্জিনকে আপনার পৃষ্ঠাটি বুঝতে ও ঠিকভাবে দেখাতে সাহায্য করা। এর মূল অংশগুলো `<head>`-এর ভেতরে থাকে:

- `<title>` সার্চের ফলাফলে ও ব্রাউজারের ট্যাবে দেখা যায়। প্রতিটি পৃষ্ঠার জন্য আলাদা শিরোনাম দিন।
- `<meta name="description">` একটি ছোট সারাংশ, যা সার্চ ইঞ্জিন শিরোনামের নিচে দেখাতে পারে।
- `<link rel="canonical">` একই পৃষ্ঠার একাধিক ঠিকানা থাকলে মূল ঠিকানাটি জানায়।
- `<meta name="robots" content="noindex">` কোনো পৃষ্ঠাকে সার্চের ফলাফল থেকে বাইরে রাখে, যেমন অর্ডার করার ফর্ম।

কেউ সামাজিক যোগাযোগমাধ্যমে পৃষ্ঠাটি শেয়ার করলে কোন শিরোনাম, লেখা ও ছবি দেখা যাবে, তা ঠিক করে **Open Graph** (`og:`)। আর **Structured Data** (JSON-LD) সার্চ ইঞ্জিনের বোঝার উপযোগী করে পণ্যের বিবরণ দেয়, যার মধ্যে দাম ও মজুতের তথ্যও থাকে।

<!-- example -->
### বাস্তব উদাহরণ: শেয়ার করলে ব্যাগটি যেমন দেখাবে

```html index.html
<meta property="og:type" content="product">
<meta property="og:title" content="Handwoven Jute Tote Bag">
<meta property="og:description" content="Carries up to 12 kg. Three colors, ৳850.">
<meta property="og:url" content="https://shop.example.com/products/jute-tote-bag">
<meta property="og:image" content="https://shop.example.com/images/social-card.png">
```

এখানে `https://` দিয়ে শুরু হওয়া পুরো ঠিকানা লিখুন। সামাজিক যোগাযোগমাধ্যম আপনার ওয়েবসাইটের বাইরে থেকে এই তথ্য পড়ে, তাই শুধু `images/social-card.png` লিখলে কাজ না-ও হতে পারে।

<!-- mistake -->
### সাধারণ ভুল: সব পৃষ্ঠায় একই শিরোনাম

সব পৃষ্ঠার শিরোনাম "Golden Fibre" হলে সার্চের ফলাফলে ক্রেতা কোনটি কী তা আলাদা করতে পারবেন না। একসঙ্গে দশটি ট্যাব খোলা থাকলেও একই সমস্যা হবে। নির্দিষ্ট অংশটি আগে লিখুন: "Handwoven Jute Tote Bag | Golden Fibre"।

## Details ও Summary
<!-- id: details-and-summary; level: intermediate -->

`<details>` তার ভেতরের লেখা লুকিয়ে রাখে, পাঠক খুললে তবেই তা দেখা যায়। `<summary>` অংশটি সব সময় দৃশ্যমান থাকে। মাউস, স্পর্শ ও কিবোর্ড, সবভাবেই এটি কাজ করে, আর এর জন্য কোনো JavaScript লাগে না।

প্রশ্নোত্তর, পণ্যের বাড়তি বিবরণ বা বিশেষ সেটিংয়ের মতো বিষয়ের জন্য এটি মানানসই, যা কেবল কিছু পাঠকের দরকার হয়। শুরু থেকেই খোলা রাখতে চাইলে `open` Attribute যোগ করুন।

<!-- example -->
### বাস্তব উদাহরণ: পণ্য ফেরত নিয়ে প্রশ্ন

```html index.html
<details>
  <summary>Can I return the bag?</summary>
  <p>Yes. Return it unused within 7 days for a full refund.</p>
</details>
```

<!-- mistake -->
### সাধারণ ভুল: জরুরি তথ্য লুকিয়ে রাখা

দাম, পণ্য পৌঁছানোর খরচ বা ত্রুটির বার্তা `<details>`-এর ভেতরে রাখবেন না। অনেকেই তা কখনো খুলে দেখবেন না। এটি শুধু বাড়তি তথ্যের জন্য রাখুন।

## Dialog ও Popover
<!-- id: dialog-and-popover; level: advanced -->

দুটি দিয়েই পৃষ্ঠার ওপরে আলাদা কিছু দেখানো যায়। ব্রাউজার এগুলোকে রাখে **Top Layer**-এ, যা বাকি সবকিছুর ওপরে থাকে। তাই `z-index` লাগে না।

| | `showModal()` দিয়ে খোলা `<dialog>` | `popover` Attribute |
|---|---|---|
| পেছনের পৃষ্ঠা | বন্ধ না করা পর্যন্ত ব্যবহার করা যায় না | তখনো ব্যবহার করা যায় |
| যেভাবে খোলে | এক লাইন JavaScript দিয়ে | `popovertarget` দেওয়া বোতামে |
| যেভাবে বন্ধ হয় | Esc চাপলে বা ভেতরের বোতামে | Esc চাপলে বা বাইরে কোথাও ক্লিক করলে |
| যে কাজে মানানসই | প্রশ্ন ও ছোট ফর্ম | মেনু ও বাড়তি তথ্য |

যে জানালা এভাবে পেছনের পৃষ্ঠা আটকে রাখে, তাকে বলে **Modal**। খোলার সময় ব্রাউজার কিবোর্ডের ফোকাস জানালার ভেতরে নিয়ে যায়, আর বন্ধ হলে আগের বোতামে ফিরিয়ে আনে।

Popover-এর জন্য JavaScript লাগে না। যে Element-এ `id="delivery"` ও `popover` আছে, `<button popovertarget="delivery">` সেটি খোলে ও বন্ধ করে।

<!-- example -->
### বাস্তব উদাহরণ: অর্ডার বাতিলের আগে একটি প্রশ্ন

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

`method="dialog"` কোথাও কিছু না পাঠিয়ে শুধু জানালাটি বন্ধ করে, আর যে বোতামে চাপ দেওয়া হয়েছে তার `value` চলে আসে `returnValue`-তে। Esc চেপে বন্ধ করলে সেখানে আগেরবারের উত্তর থেকে যেতে পারে, তাই কোডটি আগে সেটি মুছে নেয়।

<!-- mistake -->
### সাধারণ ভুল: `open` Attribute দিয়ে খোলা

`<dialog open>` লিখলে বাক্সটি দেখা যায়, কিন্তু সেটি Modal হয় না। ক্রেতা তখনো পেছনের সবকিছুতে ক্লিক করতে পারেন, আর Esc চাপলেও সেটি বন্ধ হয় না। যে প্রশ্নের উত্তর লাগবেই, তার জন্য `showModal()` ব্যবহার করুন।

## নিজের বানানো Widget-এ ARIA
<!-- id: aria-widgets; level: advanced -->

পৃষ্ঠার যে অংশ মানুষ চালায়, তাকে বলে **Widget**, যেমন কয়েকটি ট্যাবের একটি দল। ট্যাবের জন্য HTML-এ কোনো Element নেই, তাই নিজেকেই বানাতে হয়। তখন তিনটি কাজ আপনার দায়িত্ব:

- **Role**: জিনিসটি কী? এর জন্য আছে `role="tablist"`, `role="tab"` ও `role="tabpanel"`।
- **State**: এখন কোন ট্যাবটি বাছাই করা? `aria-selected`-এর মান ঠিক রাখতে হয় আপনার JavaScript দিয়ে।
- **কিবোর্ড**: Tab চাপলে শুধু বাছাই করা ট্যাবে যাওয়া যায়, আর তীরচিহ্ন চেপে যাওয়া যায় অন্যগুলোতে। বাকিগুলোতে থাকে `tabindex="-1"`। এই কৌশলের নাম **Roving Tabindex**।

কিছু পরিবর্তন ঘটে ফোকাসের বাইরে, যেমন "কার্টে যোগ হয়েছে" লেখাটি। এমন লেখা রাখুন **Live Region**-এ, অর্থাৎ `role="status"` দেওয়া Element-এ। তখন নতুন লেখা এলেই স্ক্রিন রিডার তা পড়ে শোনায়।

<!-- example -->
### বাস্তব উদাহরণ: ট্যাবে সাজানো পণ্যের বিবরণ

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

ক্লিক করলে এবং ডান বা বাঁ তীরচিহ্ন চাপলে `choose` চালাতে হবে। তখন স্ক্রিন রিডার ট্যাবের নামের সঙ্গে জানায় যে এটি একটি ট্যাব, এটি বাছাই করা এবং দুটির মধ্যে দ্বিতীয়।

<!-- mistake -->
### সাধারণ ভুল: Role আছে, কিন্তু কিবোর্ডের ব্যবস্থা নেই

Role আসলে একটি প্রতিশ্রুতি। দোকানের মূল মেনুতে `role="menu"` দিলে মানুষ আশা করেন, কম্পিউটারের প্রোগ্রামের মেনুর মতো তীরচিহ্ন কাজ করবে। তা না করলে পৃষ্ঠাটি আগের চেয়েও কঠিন হয়ে যায়। লিংকের তালিকার জন্য `<nav>` ও `<ul>`-ই সঠিক।

## Custom Element ও Shadow DOM
<!-- id: custom-elements; level: advanced -->

ব্রাউজারকে নতুন Element শেখানো যায়, যেমন `<product-card>`। নামে একটি হাইফেন থাকতেই হবে। তাহলে ভবিষ্যতে HTML-এ আসা কোনো Element-এর নামের সঙ্গে তা কখনো মিলে যাবে না। তিনটি অংশ একসঙ্গে কাজ করে:

- **Custom Element**: `customElements.define()` নামটিকে একটি JavaScript Class-এর সঙ্গে যুক্ত করে।
- **Template**: `<template>`-এর ভেতরের অংশ কপি না করা পর্যন্ত দেখা যায় না।
- **Shadow DOM**: Element-এর ভেতরের একটি আলাদা জায়গা। পৃষ্ঠার Selector সেখানকার কিছু খুঁজে পায় না, আর ভেতরের CSS-ও বাইরে যায় না।

পৃষ্ঠায় লেখা বিষয়টি ভেতরে কোথায় দেখা যাবে, তা ঠিক করে `<slot>`। তবে `color` ও `font-family`-এর মতো যেসব মান উত্তরাধিকার সূত্রে আসে, সেগুলো ভেতরেও পৌঁছায়। CSS Variable-ও পৌঁছায়। তাই কার্ডটি দোকানের রং ব্যবহার করতে পারে।

<!-- example -->
### বাস্তব উদাহরণ: সব পৃষ্ঠার জন্য একই পণ্যের কার্ড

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

কার্ডটি পৃষ্ঠায় যোগ হলে ব্রাউজার `connectedCallback` চালায়। `p`-এর নিয়মটি শুধু কার্ডের ভেতরের দাম রঙিন করে, পৃষ্ঠার অন্য অনুচ্ছেদ নয়।

<!-- mistake -->
### সাধারণ ভুল: ভেতরের অংশ `connectedCallback`-এ তৈরি করা

Element-টি এক জায়গা থেকে আরেক জায়গায় সরালে `connectedCallback` আবার চলে, যেমন পণ্যগুলো নতুন করে সাজানোর সময়। তখন দ্বিতীয়বার `attachShadow` চালাতে গিয়ে ত্রুটি হয়। Shadow DOM তৈরি করুন `constructor`-এ, কারণ সেটি একবারই চলে।

## JSON-LD দিয়ে Structured Data
<!-- id: structured-data; level: advanced -->

মানুষ দেখেই বোঝে যে ৳850 একটি দাম। প্রোগ্রামের কাছে এটি শুধুই লেখা। **Structured Data** জরুরি তথ্যগুলো একটি নির্দিষ্ট নিয়মে আবার জানিয়ে দেয়। সাধারণত তা লেখা হয় **JSON-LD** হিসেবে, অর্থাৎ `<script>`-এর ভেতরে JSON। ব্রাউজার সেটি চালায়ও না, দেখায়ও না।

- `@context` জানায় শব্দগুলো কোথা থেকে নেওয়া, সাধারণত schema.org।
- `@type` জানায় কিসের বর্ণনা দেওয়া হচ্ছে, যেমন `Product` বা `Offer`।
- কেনা যায় এমন পণ্যের জন্য Google-এর চাই `name`, `image` এবং এমন একটি `Offer`, যাতে `price` ও `priceCurrency` আছে।
- দাম লিখুন শুধু সংখ্যায়: `"1200"`, `"৳1,200"` নয়।

তখন সার্চের ফলাফলে দাম, মজুত ও তারকা দেখা যেতে পারে। একে বলে **Rich Result**। তবে Google তা দেখাবেই, এমন কথা দেয় না। Google-এর Rich Results Test দিয়ে পৃষ্ঠাটি যাচাই করা যায়।

<!-- example -->
### বাস্তব উদাহরণ: দাম ও রেটিংসহ একটি ব্যাগ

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

Object-গুলো বাস্তবের মতোই একটির ভেতরে আরেকটি থাকে: পণ্যের একটি ব্র্যান্ড, একটি অফার ও একটি রেটিং আছে। প্রতিটির নিজস্ব `@type` আছে।

<!-- mistake -->
### সাধারণ ভুল: এমন তথ্য দেওয়া, যা ক্রেতা দেখতে পান না

JSON-LD-তে ৪.৫ তারকা লেখা থাকলে পৃষ্ঠাতেও একই রেটিং থাকতে হবে, আর তা আসতে হবে আসল ক্রেতাদের কাছ থেকে। বানানো বা লুকানো তথ্য দিলে Google ওই পৃষ্ঠার Rich Result দেখানো বন্ধ করে দিতে পারে। পৃষ্ঠা ও JSON-LD একই তথ্য থেকে তৈরি করুন, তাহলে দাম বদলালে দুই জায়গাতেই বদলাবে।

## Script ও ফাইল লোড করা
<!-- id: resource-loading; level: advanced -->

ব্রাউজার HTML পড়ে ওপর থেকে নিচে। সাধারণ `<script src>` পেলে সে থেমে যায়। ফাইলটি আগে আসতে ও চলতে হয়, কারণ সেটি পৃষ্ঠা বদলে দিতে পারে। `<head>`-এর CSS ফাইলে পড়া থামে না, তবে ফাইলটি না আসা পর্যন্ত পর্দায় কিছু দেখা যায় না।

| Script | লোড হওয়ার সময় | কখন চলে |
|---|---|---|
| `<script src>` | পৃষ্ঠা অপেক্ষা করে | তখনই |
| `defer` বা `type="module"` | পৃষ্ঠা এগোতে থাকে | পুরো HTML পড়ার পর, লেখার ক্রমে |
| `async` | পৃষ্ঠা এগোতে থাকে | আসামাত্র, ক্রমের ঠিক নেই |

অন্য ফাইল সম্পর্কেও ব্রাউজারকে ইঙ্গিত দেওয়া যায়:

- `preload`: এই ফাইলটি একটু পরেই লাগবে।
- `preconnect`: এই সার্ভারের সঙ্গে আগেভাগে সংযোগ করুন।
- `fetchpriority="high"`: এটি অন্যগুলোর চেয়ে জরুরি।
- `loading="lazy"`: পাঠক কাছাকাছি এলে তবেই ছবিটি আনুন।

<!-- example -->
### বাস্তব উদাহরণ: দ্রুত খোলে এমন পণ্যের পৃষ্ঠা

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

`cart.js`-এর বোতামগুলো লাগে, তাই সেটি চলে HTML পড়ার পর। কতজন পৃষ্ঠাটি দেখলেন তা গোনার Script-এর পৃষ্ঠার কিছুই লাগে না, তাই `async` ঠিক আছে। `preload` না থাকলে ব্রাউজার CSS পড়ার পরেই কেবল ফন্টটির কথা জানতে পারত।

<!-- mistake -->
### সাধারণ ভুল: প্রথম ছবিতেই `loading="lazy"` দেওয়া

`lazy` দেওয়া ছবি পর্দায় দেখা যাচ্ছে কি না, তা জানতে ব্রাউজারকে আগে পৃষ্ঠার বিন্যাস হিসাব করতে হয়। ফলে মূল ছবিটি আরও দেরিতে আসে। যেসব ছবি পৃষ্ঠার নিচের দিকে আছে, `lazy` দিন শুধু সেগুলোতে।
