// Three questions for each lesson: [English, Bangla], or one text for both.
// The first answer is the right one. The page mixes the answers.
export default {
  "elements-and-attributes": [
    {
      q: ['In `<a href="/cart">Cart</a>`, what is `href`?', '`<a href="/cart">Cart</a>`-এ `href` কী?'],
      a: [["An attribute", "Attribute"], ["A closing tag", "Closing Tag"], ["The content", "ভেতরের লেখা"]],
      why: ["Attributes go inside the opening tag and add details, such as where a link leads.", "Attribute লেখা হয় শুরুর Tag-এর ভেতরে। এটি বাড়তি তথ্য দেয়, যেমন লিংকটি কোথায় যাবে।"],
    },
    {
      q: ["Which line closes its tags in the right order?", "কোন লাইনে Tag-গুলো সঠিক ক্রমে বন্ধ করা হয়েছে?"],
      a: ["`<p><em>New</em></p>`", "`<p><em>New</p></em>`", "`<em><p>New</em></p>`"],
      why: ["The element you opened last is closed first, so `</em>` comes before `</p>`.", "যে Element সবার শেষে খোলা হয়েছে, সেটি সবার আগে বন্ধ হয়। তাই `</em>` আসে `</p>`-এর আগে।"],
    },
    {
      q: ["Why is there no `</img>` after an `<img>`?", "`<img>`-এর পরে `</img>` লেখা হয় না কেন?"],
      a: [["It has no content inside, so there is nothing to close", "এর ভেতরে কিছু থাকে না, তাই বন্ধ করারও কিছু নেই"], ["It may be left out, but it is better style to write it", "এটি বাদ দেওয়া যায়, তবে লেখাই ভালো অভ্যাস"], ["The closing tag belongs in the CSS file, not in the HTML", "এর শেষের Tag থাকে CSS ফাইলে, HTML-এ নয়"]],
      why: ["`<img>` is a void element, just like `<br>`, `<input>` and `<meta>`.", "`<br>`, `<input>` ও `<meta>`-এর মতো `<img>`-ও একটি Void Element।"],
    },
  ],
  "document-structure": [
    {
      q: ["Where does the `<title>` of a page go?", "পৃষ্ঠার `<title>` কোথায় লিখতে হয়?"],
      a: [["In the `<head>`", "`<head>`-এর ভেতরে"], ["In the `<body>`", "`<body>`-এর ভেতরে"], ["Before `<!DOCTYPE html>`", "`<!DOCTYPE html>`-এর আগে"]],
      why: ["The `<head>` holds information about the page. The `<body>` holds what visitors see on it.", "পৃষ্ঠা সম্পর্কে তথ্য থাকে `<head>`-এ। পাঠক যা দেখেন, তা থাকে `<body>`-তে।"],
    },
    {
      q: ["A screen reader should read a Bangla page with the right pronunciation. What do you write?", "স্ক্রিন রিডার যেন একটি বাংলা পৃষ্ঠা সঠিক উচ্চারণে পড়ে। কী লিখবেন?"],
      a: ['`<html lang="bn">`', '`<meta charset="bn">`', '`<body class="bn">`'],
      why: ["The `lang` attribute on `<html>` states the language of the whole page.", "`<html>`-এর `lang` Attribute পুরো পৃষ্ঠার ভাষা জানিয়ে দেয়।"],
    },
    {
      q: ["On a phone, the whole page looks tiny, like a shrunken desktop page. What is probably missing?", "ফোনে পুরো পৃষ্ঠাটি খুব ছোট দেখায়, যেন কম্পিউটারের পৃষ্ঠা ছোট করে বসানো হয়েছে। সম্ভবত কী বাদ পড়েছে?"],
      a: [["The `viewport` line in the `<head>`", "`<head>`-এর `viewport` লাইনটি"], ["The `charset` line in the `<head>`", "`<head>`-এর `charset` লাইনটি"], ["The `lang` attribute on `<html>`", "`<html>`-এর `lang` Attribute"]],
      why: ["Without it, a phone draws the page about 980 pixels wide and then shrinks it.", "এটি না থাকলে ফোন ধরে নেয় পর্দাটি প্রায় ৯৮০ পিক্সেল চওড়া, তারপর পুরো পৃষ্ঠা ছোট করে দেখায়।"],
    },
  ],
  "headings-and-text": [
    {
      q: ["You want smaller text for a section title that comes under an `<h2>`. What do you write?", "একটি `<h2>`-এর নিচের অংশের শিরোনাম ছোট অক্ষরে দেখাতে চান। কী লিখবেন?"],
      a: [["`<h3>`, and set the size with CSS", "`<h3>`, আর মাপ ঠিক করবেন CSS দিয়ে"], ["`<h6>`, because it is small", "`<h6>`, কারণ এটি ছোট"], ["`<p>` with bold text", "মোটা অক্ষরে `<p>`"]],
      why: ["The level shows the place in the outline. Never skip levels just to get another size.", "শিরোনামের স্তর বোঝায় সেটি কাঠামোর কোথায় আছে। শুধু মাপের জন্য স্তর বাদ দেবেন না।"],
    },
    {
      q: ["A bag used to cost ৳1,000 and now costs ৳850. Which element fits the old price?", "একটি ব্যাগের দাম ছিল ৳১,০০০, এখন ৳৮৫০। পুরোনো দামটির জন্য কোন Element মানায়?"],
      a: ["`<s>`", "`<em>`", "`<small>`"],
      why: ["`<s>` marks something that no longer applies. Browsers show it with a line through it.", "যা এখন আর প্রযোজ্য নয়, `<s>` তা বোঝায়। ব্রাউজার এর মাঝখানে একটি দাগ টেনে দেখায়।"],
    },
    {
      q: ["Why is a clear outline of headings so useful?", "শিরোনামের পরিষ্কার রূপরেখা এত কাজে লাগে কেন?"],
      a: [["Screen reader users jump from heading to heading", "স্ক্রিন রিডার ব্যবহারকারীরা এক শিরোনাম থেকে আরেকটিতে যান"], ["Browsers hide a page that skips a heading level", "কোনো স্তর বাদ গেলে ব্রাউজার পৃষ্ঠাটি লুকিয়ে ফেলে"], ["Text below a heading loads before all other text", "শিরোনামের নিচের লেখা অন্য সব লেখার আগে লোড হয়"]],
      why: ["For them, the headings work like a table of contents.", "তাঁদের কাছে শিরোনামগুলো সূচিপত্রের মতো কাজ করে।"],
    },
  ],
  "links-and-lists": [
    {
      q: ["Which list fits the steps of a recipe?", "রান্নার ধাপ লিখতে কোন তালিকা মানায়?"],
      a: ["`<ol>`", "`<ul>`", "`<nav>`"],
      why: ["The order of the steps matters, so use an ordered list.", "ধাপগুলোর ক্রম গুরুত্বপূর্ণ, তাই ক্রমযুক্ত তালিকা ব্যবহার করুন।"],
    },
    {
      q: ['Where does `<a href="#reviews">Reviews</a>` lead?', '`<a href="#reviews">Reviews</a>` কোথায় নিয়ে যায়?'],
      a: [['To the element with `id="reviews"` on this page', 'এই পৃষ্ঠার `id="reviews"` দেওয়া Element-এ'], ['To the element with `class="reviews"` on this page', 'এই পৃষ্ঠার `class="reviews"` দেওয়া Element-এ'], ["To another page with the name `reviews.html`", "`reviews.html` নামের অন্য একটি পৃষ্ঠায়"]],
      why: ["A `#` in `href` points to an `id` on the page.", "`href`-এ `#` থাকলে তা পৃষ্ঠার একটি `id`-কে বোঝায়।"],
    },
    {
      q: ["A screen reader reads out only the links of a page. Which link text helps the listener most?", "স্ক্রিন রিডার শুধু পৃষ্ঠার লিংকগুলো পড়ে শোনাচ্ছে। কোন লেখাটি শ্রোতার সবচেয়ে বেশি কাজে লাগবে?"],
      a: [["Delivery costs", "ডেলিভারির খরচ"], ["Click here", "এখানে ক্লিক করুন"], ["Read more", "আরও পড়ুন"]],
      why: ["The text of a link should say where it leads, even when it is heard alone.", "লিংকের লেখা আলাদা করে শুনলেও যেন বোঝা যায়, সেটি কোথায় নিয়ে যাবে।"],
    },
  ],
  "semantic-html": [
    {
      q: ["Why is `<button>` better than a `<div>` with a click handler?", "ক্লিকের কোড দেওয়া `<div>`-এর চেয়ে `<button>` ভালো কেন?"],
      a: [["It works with the keyboard and screen readers know it is a button", "এটি কিবোর্ডে চলে, আর Screen Reader একে বোতাম বলে চেনে"], ["It loads faster", "এটি দ্রুত লোড হয়"], ["A `<div>` can't be clicked at all", "`<div>`-এ ক্লিকই করা যায় না"]],
      why: ["A semantic element brings the right behavior for free.", "Semantic Element ব্যবহার করলে সঠিক আচরণটি বিনা পরিশ্রমেই পাওয়া যায়।"],
    },
    {
      q: ["A page shows three customer reviews, and each one makes sense by itself. What do you put around each review?", "একটি পৃষ্ঠায় তিনজন ক্রেতার মতামত আছে, প্রতিটিই আলাদাভাবে অর্থপূর্ণ। প্রতিটি মতামত কোন Element-এ রাখবেন?"],
      a: ["`<article>`", "`<main>`", "`<nav>`"],
      why: ["`<article>` is for content that makes sense by itself. `<main>` is used only once per page.", "আলাদাভাবেও অর্থপূর্ণ বিষয়ের জন্য `<article>`। `<main>` প্রতি পৃষ্ঠায় একবারই থাকে।"],
    },
    {
      q: ["When is a `<div>` the right choice?", "কখন `<div>` ব্যবহার করা ঠিক?"],
      a: [["When no other element fits the meaning", "যখন অন্য কোনো Element-এর অর্থ মেলে না"], ["When the content is very important", "যখন ভেতরের বিষয়টি খুব গুরুত্বপূর্ণ"], ["When the page needs a menu with links", "যখন পৃষ্ঠায় লিংকসহ একটি মেনু লাগে"]],
      why: ["A `<div>` says nothing about its content, so look for a semantic element first.", "`<div>` তার ভেতরের বিষয় সম্পর্কে কিছুই জানায় না। তাই আগে একটি Semantic Element খুঁজুন।"],
    },
  ],
  "images-and-media": [
    {
      q: ["A picture is only decoration. What do you write?", "একটি ছবি শুধু সাজানোর জন্য দেওয়া। কী লিখবেন?"],
      a: ['`alt=""`', '`alt="image"`', ["Nothing. Leave out `alt`.", "কিছু না। `alt` বাদ দেবেন।"]],
      why: ["An empty `alt` tells screen readers to skip the picture. Without `alt`, some read out the file name.", "ফাঁকা `alt` দেখলে Screen Reader ছবিটি এড়িয়ে যায়। `alt` না থাকলে কেউ কেউ ফাইলের নাম পড়ে শোনায়।"],
    },
    {
      q: ["People should be able to follow your video with the sound off. What do you put inside `<video>`?", "শব্দ বন্ধ রেখেও যেন আপনার ভিডিওটি বোঝা যায়। `<video>`-এর ভেতরে কী দেবেন?"],
      a: ["`<track>`", "`<source>`", "`<figcaption>`"],
      why: ["`<track>` adds captions, which show the spoken words on the screen.", "`<track>` ক্যাপশন যোগ করে, ফলে মুখের কথাগুলো পর্দায় লেখা হিসেবে দেখা যায়।"],
    },
    {
      q: ["Why do you write `width` and `height` on an `<img>`?", "`<img>`-এ `width` ও `height` লেখা হয় কেন?"],
      a: [["So that the page doesn't jump when the image arrives", "ছবি আসার সময় পৃষ্ঠা যেন নড়ে না ওঠে"], ["So that the browser downloads a smaller image file", "ব্রাউজার যেন আরও ছোট একটি ফাইল নামায়"], ["So that the image looks sharper on a small phone", "ছোট ফোনে ছবিটি যেন আরও স্পষ্ট দেখায়"]],
      why: ["The browser keeps the right space free before the file has loaded.", "ফাইল আসার আগেই ব্রাউজার ছবির জন্য সঠিক জায়গা রেখে দেয়।"],
    },
  ],
  tables: [
    {
      q: ["What does `scope=\"col\"` on a `<th>` say?", "`<th>`-এ `scope=\"col\"` লিখলে কী বোঝায়?"],
      a: [["This header describes its column", "এই শিরোনামটি তার কলামের"], ["This cell is as wide as two columns", "এই ঘরটি দুই কলামের সমান চওড়া"], ["This column can be sorted", "এই কলামটি সাজানো যায়"]],
      why: ["`scope` connects a header with its column (`col`) or its row (`row`).", "`scope` বলে দেয় শিরোনামটি কলামের (`col`), নাকি সারির (`row`)।"],
    },
    {
      q: ['A price table has a column with the title "Cost". Which element holds this title?', 'একটি মূল্যতালিকার একটি কলামের শিরোনাম "Cost"। শিরোনামটি কোন Element-এ থাকবে?'],
      a: ["`<th>`", "`<td>`", "`<caption>`"],
      why: ["`<th>` is a header cell and `<td>` is a data cell. `<caption>` is the title of the whole table.", "`<th>` শিরোনামের ঘর, আর `<td>` তথ্যের ঘর। `<caption>` পুরো টেবিলের শিরোনাম।"],
    },
    {
      q: ["Why shouldn't you use a table to put a menu next to an article?", "মেনু ও মূল লেখা পাশাপাশি বসাতে টেবিল ব্যবহার করা উচিত নয় কেন?"],
      a: [["It confuses screen readers and breaks on phones", "এতে স্ক্রিন রিডার বিভ্রান্ত হয়, আর ফোনে পৃষ্ঠা ভেঙে যায়"], ["A table cell can hold only numbers and dates", "টেবিলের ঘরে শুধু সংখ্যা ও তারিখ রাখা যায়"], ["A page with a table can't use CSS any more", "টেবিল থাকলে পৃষ্ঠায় আর CSS ব্যবহার করা যায় না"]],
      why: ["Keep tables for data, and use CSS Flexbox or Grid for the layout.", "টেবিল রাখুন তথ্যের জন্য, আর পৃষ্ঠা সাজাতে CSS-এর Flexbox বা Grid ব্যবহার করুন।"],
    },
  ],
  forms: [
    {
      q: ["A field is filled in, but the server never receives it. What is missing?", "একটি ঘর পূরণ করা হয়েছে, কিন্তু সার্ভার তা পাচ্ছে না। কী বাদ পড়েছে?"],
      a: ["`name`", "`id`", "`placeholder`"],
      why: ["The server receives each value under the `name` of its field. A field without one is not sent.", "প্রতিটি মান সার্ভারে যায় তার ঘরের `name` দিয়ে। `name` না থাকলে ঘরটি পাঠানো হয় না।"],
    },
    {
      q: ['Which field does `<label for="email">` belong to?', '`<label for="email">` কোন ঘরের সঙ্গে যুক্ত?'],
      a: [['The field with `id="email"`', 'যে ঘরে `id="email"` আছে'], ['The field with `name="email"`', 'যে ঘরে `name="email"` আছে'], ['The field with `type="email"`', 'যে ঘরে `type="email"` আছে']],
      why: ["`for` always looks for an `id`. A click on the label then moves the cursor to that field.", "`for` সব সময় `id` খোঁজে। তখন লেখাটিতে ক্লিক করলেই কার্সর ওই ঘরে চলে যায়।"],
    },
    {
      q: ['Why is `method="get"` wrong for a form with a phone number and an address?', 'যে ফর্মে ফোন নম্বর ও বাসার ঠিকানা আছে, সেখানে `method="get"` দেওয়া ভুল কেন?'],
      a: [["The details become part of the page address", "তথ্যগুলো পৃষ্ঠার ঠিকানার মধ্যেই চলে আসে"], ["The server can't read data sent this way", "এভাবে পাঠানো তথ্য সার্ভার পড়তে পারে না"], ["The form then sends only its first field", "ফর্মটি তখন শুধু প্রথম ঘরটি পাঠায়"]],
      why: ["They can stay in the browser history and in server logs. Use `post` for personal data.", "সেগুলো ব্রাউজারের ইতিহাসে ও সার্ভারের লগে থেকে যেতে পারে। ব্যক্তিগত তথ্যের জন্য `post` ব্যবহার করুন।"],
    },
  ],
  "input-types": [
    {
      q: ["Which type fits the phone number `01712345678`?", "`01712345678` ফোন নম্বরের জন্য কোন ধরনটি মানায়?"],
      a: ['`type="tel"`', '`type="number"`', '`type="text"`'],
      why: ["`number` is for amounts and can drop the leading zero. `tel` shows the right keyboard on phones.", "`number` পরিমাণের জন্য, আর এতে শুরুর শূন্য হারিয়ে যেতে পারে। `tel` দিলে ফোনে সঠিক কিবোর্ড আসে।"],
    },
    {
      q: ["A customer should choose only one of three sizes. What must be the same on all three `radio` buttons?", "ক্রেতা তিনটি মাপের মধ্যে একটিই বেছে নেবেন। তিনটি `radio` বোতামে কোনটি একই হতে হবে?"],
      a: ["`name`", "`value`", "`id`"],
      why: ["Buttons with the same `name` form one group, and only one in a group can be selected.", "একই `name` থাকা বোতামগুলো মিলে একটি দল হয়, আর এক দলে একটিই বেছে নেওয়া যায়।"],
    },
    {
      q: ["What is the difference between `radio` and `checkbox`?", "`radio` ও `checkbox`-এর পার্থক্য কী?"],
      a: [["`radio` allows one choice, `checkbox` allows several", "`radio`-তে একটি বেছে নেওয়া যায়, `checkbox`-এ একাধিক"], ["`checkbox` allows one choice, `radio` allows several", "`checkbox`-এ একটি বেছে নেওয়া যায়, `radio`-তে একাধিক"], ["`radio` is round, `checkbox` is square, nothing else", "`radio` গোল, `checkbox` চারকোনা, আর কোনো পার্থক্য নেই"]],
      why: ["Use `radio` for one choice from a few, and `checkbox` for yes or no, or for several choices.", "কয়েকটির মধ্যে একটি বাছাইয়ে `radio`, আর হ্যাঁ বা না অথবা একাধিক বাছাইয়ে `checkbox` ব্যবহার করুন।"],
    },
  ],
  "native-validation": [
    {
      q: ["Your form checks everything in the browser. What must the server do?", "আপনার ফর্ম ব্রাউজারেই সবকিছু যাচাই করে। সার্ভারকে কী করতে হবে?"],
      a: [["Check everything again", "সবকিছু আবার যাচাই করতে হবে"], ["Nothing, the data is safe", "কিছু না, তথ্য নিরাপদ"], ["Check only the required fields", "শুধু আবশ্যিক ঘরগুলো যাচাই করতে হবে"]],
      why: ["Anyone can send a request without using your form at all.", "আপনার ফর্ম ব্যবহার না করেও যে কেউ অনুরোধ পাঠাতে পারে।"],
    },
    {
      q: ['A field has `pattern="[0-9]{4}"`. Which value does the browser accept?', 'একটি ঘরে `pattern="[0-9]{4}"` আছে। ব্রাউজার কোন মানটি মেনে নেবে?'],
      a: ["`2026`", "`20265`", "`20a6`"],
      why: ["The whole value must match the pattern: exactly four digits and nothing else.", "পুরো মানটিকে নিয়মের সঙ্গে মিলতে হবে: ঠিক চারটি অঙ্ক, আর কিছু নয়।"],
    },
    {
      q: ["What is the difference between `min` and `minlength`?", "`min` ও `minlength`-এর পার্থক্য কী?"],
      a: [["`min` limits a number, `minlength` the length of a text", "`min` সংখ্যার সীমা দেয়, `minlength` লেখার দৈর্ঘ্যের"], ["`minlength` limits a number, `min` the length of a text", "`minlength` সংখ্যার সীমা দেয়, `min` লেখার দৈর্ঘ্যের"], ["`min` is a short form of `minlength`, both do the same", "`min` হলো `minlength`-এর সংক্ষিপ্ত রূপ, দুটির কাজ একই"]],
      why: ['`min="1"` means the number is at least 1. `minlength="8"` means at least 8 characters.', '`min="1"` মানে সংখ্যাটি অন্তত ১। `minlength="8"` মানে অন্তত ৮টি অক্ষর।'],
    },
  ],
  accessibility: [
    {
      q: ["A button shows only a ✕. How do you give it a name?", "একটি বোতামে শুধু ✕ দেখা যায়। এর নাম দেবেন কীভাবে?"],
      a: ["`aria-label`", "`role`", "`class`"],
      why: ["`aria-label` names an element that has no visible text, so a screen reader can announce it.", "যে Element-এ পড়ার মতো লেখা নেই, `aria-label` তাকে নাম দেয়। তখন Screen Reader সেটি পড়ে শোনাতে পারে।"],
    },
    {
      q: ['Below the phone field there is a hint: "11 digits". Which attribute connects it with the field?', 'ফোন নম্বরের ঘরের নিচে একটি নির্দেশনা আছে: "১১টি অঙ্ক"। কোন Attribute এটিকে ঘরের সঙ্গে যুক্ত করে?'],
      a: ["`aria-describedby`", "`aria-current`", "`aria-label`"],
      why: ["It points to the `id` of the hint, so a screen reader can read the hint together with the field.", "এটি নির্দেশনাটির `id` দেখিয়ে দেয়। তাই স্ক্রিন রিডার ঘরের সঙ্গে নির্দেশনাটিও পড়ে শোনাতে পারে।"],
    },
    {
      q: ['What does `role="button"` change on a `<div>`?', '`<div>`-এ `role="button"` লিখলে কী বদলায়?'],
      a: [["Only what a screen reader announces", "শুধু স্ক্রিন রিডারের ঘোষণাটুকু"], ["It now also works with the keyboard", "এটি এখন কিবোর্ড দিয়েও চালানো যায়"], ["It now looks like a real button", "এটি এখন আসল বোতামের মতো দেখায়"]],
      why: ["You would still have to add keyboard support yourself, so use a `<button>`.", "কিবোর্ড দিয়ে চালানোর ব্যবস্থা তবু আপনাকেই করতে হবে। তাই `<button>` ব্যবহার করুন।"],
    },
  ],
  "responsive-images": [
    {
      q: ["What does `480w` in `srcset` mean?", "`srcset`-এ `480w` মানে কী?"],
      a: [["The file is 480 pixels wide", "ফাইলটি ৪৮০ পিক্সেল চওড়া"], ["Use the file on screens of 480 pixels", "৪৮০ পিক্সেলের পর্দায় ফাইলটি ব্যবহার করতে হবে"], ["The file is 480 kilobytes large", "ফাইলটির আকার ৪৮০ কিলোবাইট"]],
      why: ["`srcset` lists the real widths, `sizes` says how wide the picture appears, and the browser chooses.", "`srcset`-এ থাকে ফাইলের আসল চওড়া, `sizes`-এ থাকে ছবি কত চওড়া দেখাবে। এরপর ব্রাউজার নিজেই বেছে নেয়।"],
    },
    {
      q: ['An image has `sizes="(min-width: 40em) 480px, 100vw"`. How wide does the browser expect it to be on a narrow phone?', 'একটি ছবিতে `sizes="(min-width: 40em) 480px, 100vw"` আছে। সরু পর্দার ফোনে ব্রাউজার ছবিটিকে কতটা চওড়া ধরে নেবে?'],
      a: [["As wide as the screen", "পর্দার সমান চওড়া"], ["480 pixels wide", "৪৮০ পিক্সেল চওড়া"], ["Half as wide as the screen", "পর্দার অর্ধেক চওড়া"]],
      why: ["The condition `min-width: 40em` isn't true on a narrow phone, so `100vw` applies: the full width.", "সরু ফোনে `min-width: 40em` শর্তটি মেলে না। তাই `100vw` কাজ করে, অর্থাৎ পুরো প্রস্থ।"],
    },
    {
      q: ["You leave out `sizes`. What can happen on a large monitor?", "আপনি `sizes` বাদ দিলেন। বড় মনিটরে কী হতে পারে?"],
      a: [["The largest file is loaded for a small picture", "ছোট একটি ছবির জন্যও সবচেয়ে বড় ফাইলটি নামে"], ["The picture isn't shown on the page at all", "ছবিটি পৃষ্ঠায় একেবারেই দেখা যায় না"], ["All the files in the list are loaded at once", "তালিকার সব ফাইল একসঙ্গে নামে"]],
      why: ["Without `sizes`, the browser assumes that the image fills the whole screen width.", "`sizes` না থাকলে ব্রাউজার ধরে নেয়, ছবিটি পর্দার পুরো প্রস্থ জুড়ে থাকবে।"],
    },
  ],
  "seo-meta-tags": [
    {
      q: ["Which title is best for a product page?", "পণ্যের পৃষ্ঠার জন্য কোন শিরোনামটি সবচেয়ে ভালো?"],
      a: [["Jute Tote Bag | Golden Fibre", "Jute Tote Bag | Golden Fibre"], ["Golden Fibre", "Golden Fibre"], ["Product page", "Product page"]],
      why: ["Put the specific part first, so people can tell results and tabs apart.", "নির্দিষ্ট অংশটি আগে লিখুন, যাতে খোঁজার ফলাফল ও ট্যাবগুলো আলাদা করে চেনা যায়।"],
    },
    {
      q: ["The order form should not appear in search results. What do you write in its `<head>`?", "অর্ডার করার ফর্মটি যেন সার্চের ফলাফলে না আসে। এর `<head>`-এ কী লিখবেন?"],
      a: ['`<meta name="robots" content="noindex">`', '`<meta name="description" content="hidden">`', '`<meta property="og:type" content="none">`'],
      why: ["`noindex` tells search engines to leave the page out of their results.", "`noindex` সার্চ ইঞ্জিনকে পৃষ্ঠাটি ফলাফলের বাইরে রাখতে বলে।"],
    },
    {
      q: ["A shared link shows no picture, although `og:image` contains `images/card.png`. What is the most likely reason?", "শেয়ার করা লিংকে ছবি দেখা যায় না, যদিও `og:image`-এ `images/card.png` লেখা আছে। সবচেয়ে সম্ভাব্য কারণ কী?"],
      a: [["The address isn't complete: `https://` and the domain are missing", "ঠিকানাটি পুরো নয়: `https://` ও ডোমেইনের নাম নেই"], ["The same picture is missing from the `<body>` of the page", "পৃষ্ঠার `<body>`-এর ভেতরে একই ছবি দেওয়া হয়নি"], ["The picture has the wrong format, only `jpg` can be shared", "ছবির ফরম্যাট ভুল, শুধু `jpg` ছবি শেয়ার করা যায়"]],
      why: ["Social networks read this tag from outside your site, so they need the full address.", "সামাজিক যোগাযোগমাধ্যম ওয়েবসাইটের বাইরে থেকে এই তথ্য পড়ে, তাই পুরো ঠিকানা লাগে।"],
    },
  ],
  "details-and-summary": [
    {
      q: ["What suits `<details>` best?", "`<details>`-এর ভেতরে কোনটি রাখা সবচেয়ে মানায়?"],
      a: [["Answers to common questions", "সাধারণ প্রশ্নের উত্তর"], ["The delivery cost", "ডেলিভারির খরচ"], ["An error message", "ভুলের বার্তা"]],
      why: ["Many people never open it, so use it only for things that some visitors need.", "অনেকে এটি কখনো খোলেন না। তাই শুধু কিছু মানুষের দরকার, এমন জিনিসই এখানে রাখুন।"],
    },
    {
      q: ["The content of a `<details>` should be visible as soon as the page loads. What do you add?", "`<details>`-এর ভেতরের লেখা যেন পৃষ্ঠা লোড হলেই দেখা যায়। কী যোগ করবেন?"],
      a: ["`open`", "`checked`", "`visible`"],
      why: ["`<details open>` is open at first, and the reader can still close it.", "`<details open>` শুরু থেকেই খোলা থাকে। পাঠক চাইলে পরে এটি বন্ধও করতে পারেন।"],
    },
    {
      q: ["What do you have to add so that `<details>` also opens with the keyboard?", "`<details>` যেন কিবোর্ড দিয়েও খোলে, সে জন্য কী যোগ করতে হবে?"],
      a: [["Nothing, the browser already does it", "কিছুই না, ব্রাউজার নিজেই এটি করে"], ["A few lines of JavaScript code", "কয়েক লাইন JavaScript কোড"], ['The attribute `role="button"`', '`role="button"` Attribute-টি']],
      why: ["It works with a mouse, touch and the keyboard, all without JavaScript.", "মাউস, স্পর্শ ও কিবোর্ড, সবভাবেই এটি কাজ করে। এর জন্য কোনো JavaScript লাগে না।"],
    },
  ],
  "dialog-and-popover": [
    {
      q: ["A question has to be answered before the customer can go on. How do you open the `<dialog>`?", "ক্রেতাকে একটি প্রশ্নের উত্তর দিয়েই সামনে এগোতে হবে। `<dialog>` কীভাবে খুলবেন?"],
      a: ["`dialog.showModal()`", "`dialog.show()`", "`<dialog open>`"],
      why: ["Only `showModal()` blocks the page behind the window. With the other two, customers can click past the question.", "শুধু `showModal()` পেছনের পৃষ্ঠা আটকে রাখে। বাকি দুটিতে ক্রেতা প্রশ্নটি এড়িয়ে অন্য কোথাও ক্লিক করতে পারেন।"],
    },
    {
      q: ["`<button popovertarget=\"sizes\">Sizes</button>` Which element does this button open?", "`<button popovertarget=\"sizes\">Sizes</button>` এই বোতামে কোন Element খুলবে?"],
      a: ["`<div id=\"sizes\" popover>`", "`<div class=\"sizes\" popover>`", "`<div popover=\"sizes\">`"],
      why: ["`popovertarget` contains the `id` of the element, and that element needs the attribute `popover`. No JavaScript is needed.", "`popovertarget`-এ থাকে Element-টির `id`, আর সেই Element-এ `popover` Attribute লাগে। JavaScript লাগে না।"],
    },
    {
      q: ["A `<form method=\"dialog\">` contains `<button value=\"yes\">`. What happens after a click on it?", "`<form method=\"dialog\">`-এর ভেতরে আছে `<button value=\"yes\">`। সেটিতে ক্লিক করলে কী হয়?"],
      a: [["The dialog closes, and `returnValue` is `yes`", "জানালা বন্ধ হয়, আর `returnValue` হয় `yes`"], ["The browser sends `yes` to the server and waits", "ব্রাউজার সার্ভারে `yes` পাঠিয়ে অপেক্ষা করে"], ["The page loads again with `?value=yes` at the end", "ঠিকানায় `?value=yes` নিয়ে পৃষ্ঠাটি আবার লোড হয়"]],
      why: ["With `method=\"dialog\"`, nothing is sent. Your code reads the answer in the `close` event.", "`method=\"dialog\"` থাকলে কিছুই পাঠানো হয় না। `close` Event-এ আপনার কোড উত্তরটি পড়ে নেয়।"],
    },
  ],
  "aria-widgets": [
    {
      q: ["A group has five tabs, and the third one is chosen. How many of them can you reach with the Tab key?", "একটি দলে পাঁচটি ট্যাব আছে, তৃতীয়টি বাছাই করা। Tab চেপে এর কয়টিতে পৌঁছানো যাবে?"],
      a: [["One, the chosen tab", "একটিতে, যেটি বাছাই করা"], ["Five, one after another", "পাঁচটিতে, একটির পর একটি"], ["None, only by mouse", "একটিতেও না, শুধু মাউসে"]],
      why: ["The others have `tabindex=\"-1\"`, and the arrow keys move between them. So keyboard users need only one step to pass the whole group.", "বাকিগুলোতে `tabindex=\"-1\"` থাকে, আর তীরচিহ্ন চেপে সেগুলোতে যেতে হয়। তাই কিবোর্ড ব্যবহারকারী এক ধাপেই পুরো দলটি পার হতে পারেন।"],
    },
    {
      q: ["The customer opens another tab, but a screen reader still announces the first one as selected. What did the code forget?", "ক্রেতা অন্য একটি ট্যাব খুললেন, কিন্তু স্ক্রিন রিডার এখনো প্রথমটিকেই বাছাই করা বলছে। কোডে কী বাদ পড়েছে?"],
      a: [["To change `aria-selected`", "`aria-selected` বদলানো"], ["To add `role=\"tab\"`", "`role=\"tab\"` যোগ করা"], ["To change `aria-label`", "`aria-label` বদলানো"]],
      why: ["ARIA only says what you write. Your JavaScript must change the state at every step.", "আপনি যা লেখেন, ARIA শুধু সেটুকুই জানায়। প্রতিবার State বদলাতে হয় আপনার JavaScript-কেই।"],
    },
    {
      q: ["After a click, \"Added to cart\" appears at the top of the page. How does a screen reader user hear it?", "ক্লিকের পর পৃষ্ঠার ওপরে \"কার্টে যোগ হয়েছে\" লেখা আসে। স্ক্রিন রিডার ব্যবহারকারী তা শুনবেন কীভাবে?"],
      a: [["The text is in an element with `role=\"status\"`", "লেখাটি থাকবে `role=\"status\"` দেওয়া Element-এ"], ["The text is in an element with `role=\"tabpanel\"`", "লেখাটি থাকবে `role=\"tabpanel\"` দেওয়া Element-এ"], ["The text is in an element with `tabindex=\"-1\"`", "লেখাটি থাকবে `tabindex=\"-1\"` দেওয়া Element-এ"]],
      why: ["This makes it a live region. The empty element should be on the page from the start, and only its text changes.", "তখন এটি একটি Live Region হয়। ফাঁকা Element-টি শুরু থেকেই পৃষ্ঠায় রাখুন, পরে শুধু এর লেখা বদলান।"],
    },
  ],
  "custom-elements": [
    {
      q: ["Which name can you use for your own element?", "নিজের Element-এর জন্য কোন নামটি ব্যবহার করা যাবে?"],
      a: ["`<stock-note>`", "`<stocknote>`", "`<StockNote>`"],
      why: ["The name needs a hyphen and small letters. HTML itself never uses a new name with a hyphen, so the two can't clash.", "নামে হাইফেন থাকতে হবে, আর অক্ষরগুলো হবে ছোট হাতের। HTML নিজে নতুন কোনো নামে হাইফেন ব্যবহার করে না, তাই নাম মিলে যাওয়ার ভয় নেই।"],
    },
    {
      q: ["The page has the rule `p { color: red; }`. What happens to a `<p>` in the Shadow DOM of a card?", "পৃষ্ঠায় `p { color: red; }` নিয়মটি আছে। কার্ডের Shadow DOM-এর ভেতরের `<p>`-এর কী হবে?"],
      a: [["The rule doesn't reach it", "নিয়মটি সেখানে পৌঁছায় না"], ["It turns red like the others", "সেটিও অন্যগুলোর মতো লাল হয়"], ["It disappears from the card", "সেটি কার্ড থেকে মিলিয়ে যায়"]],
      why: ["Selectors of the page stop at the Shadow DOM. Only inherited values and CSS Variables come in.", "পৃষ্ঠার Selector Shadow DOM-এর সীমানায় থেমে যায়। ভেতরে আসে শুধু উত্তরাধিকার সূত্রে পাওয়া মান ও CSS Variable।"],
    },
    {
      q: ["`<product-card>Coasters</product-card>` The card has a Shadow DOM, but the word \"Coasters\" doesn't appear. What is missing in it?", "`<product-card>Coasters</product-card>` লেখা আছে। কার্ডটির Shadow DOM আছে, কিন্তু \"Coasters\" শব্দটি দেখা যাচ্ছে না। ভেতরে কী বাদ পড়েছে?"],
      a: ["`<slot></slot>`", "`<template></template>`", "`<p></p>`"],
      why: ["The slot marks the place for the content that is written between the tags on the page.", "পৃষ্ঠায় Tag দুটির মাঝে যা লেখা হয়, তা কোথায় বসবে সেটি জানায় `<slot>`।"],
    },
  ],
  "structured-data": [
    {
      q: ["How do you write a price of ৳1,200 in JSON-LD?", "JSON-LD-তে ৳1,200 দাম কীভাবে লিখবেন?"],
      a: ["`\"price\": \"1200\", \"priceCurrency\": \"BDT\"`", "`\"price\": \"৳1,200\", \"currency\": \"Taka\"`", "`\"price\": \"1,200 BDT\"`"],
      why: ["The price is a plain number, and the currency has a place of its own, with its three-letter code.", "দাম হবে শুধু সংখ্যা। মুদ্রার জন্য আলাদা জায়গা আছে, সেখানে তিন অক্ষরের কোড লিখতে হয়।"],
    },
    {
      q: ["The JSON-LD says 4.9 stars, but the page shows no reviews. What is the danger?", "JSON-LD-তে ৪.৯ তারকা লেখা, কিন্তু পৃষ্ঠায় কোনো মতামত নেই। এতে ঝুঁকি কী?"],
      a: [["Google may stop showing rich results", "Google হয়তো আর Rich Result দেখাবে না"], ["The browser shows an error to customers", "ব্রাউজার ক্রেতাকে ত্রুটি দেখাবে"], ["The page takes much longer to open", "পৃষ্ঠা খুলতে অনেক বেশি সময় লাগবে"]],
      why: ["Structured data must describe what visitors can see, and ratings must come from real customers.", "পাঠক যা দেখতে পান, Structured Data-তে শুধু তা-ই থাকার কথা। আর রেটিং আসতে হবে আসল ক্রেতাদের কাছ থেকে।"],
    },
    {
      q: ["What does the browser do with `<script type=\"application/ld+json\">`?", "`<script type=\"application/ld+json\">` পেলে ব্রাউজার কী করে?"],
      a: [["It neither runs nor shows it", "চালায়ও না, দেখায়ও না"], ["It runs it as JavaScript", "JavaScript হিসেবে চালায়"], ["It shows it below the page", "পৃষ্ঠার নিচে দেখায়"]],
      why: ["The type isn't a script type that the browser knows, so it leaves the text alone. Search engines read it.", "ব্রাউজার এই ধরনটিকে চালানোর মতো Script হিসেবে চেনে না, তাই লেখাটি যেমন আছে তেমনই থাকে। সার্চ ইঞ্জিন সেটি পড়ে।"],
    },
  ],
  "resource-loading": [
    {
      q: ["`<head>` contains `<script src=\"cart.js\"></script>`, and the code can't find any button. What is the best fix?", "`<head>`-এ আছে `<script src=\"cart.js\"></script>`, আর কোডটি কোনো বোতাম খুঁজে পাচ্ছে না। সবচেয়ে ভালো সমাধান কোনটি?"],
      a: [["Add `defer`", "`defer` যোগ করা"], ["Add `async`", "`async` যোগ করা"], ["Add `preload`", "`preload` যোগ করা"]],
      why: ["With `defer`, the script runs after all the HTML has been read. With `async`, it may still run too early.", "`defer` দিলে পুরো HTML পড়ার পর Script চলে। `async` দিলে সেটি তখনো আগেভাগে চলে যেতে পারে।"],
    },
    {
      q: ["`a.js` and `b.js` both have `async`. Which one runs first?", "`a.js` ও `b.js` দুটিতেই `async` আছে। কোনটি আগে চলবে?"],
      a: [["The one that arrives first", "যেটি আগে এসে পৌঁছাবে"], ["The one that is written first", "যেটি আগে লেখা আছে"], ["The one that is smaller", "যেটি আকারে ছোট"]],
      why: ["`async` keeps no order. If `b.js` needs `a.js`, use `defer` for both.", "`async` কোনো ক্রম মানে না। `b.js`-এর যদি `a.js` লাগে, দুটিতেই `defer` দিন।"],
    },
    {
      q: ["Which picture on a product page should get `loading=\"lazy\"`?", "পণ্যের পৃষ্ঠার কোন ছবিতে `loading=\"lazy\"` দেওয়া উচিত?"],
      a: [["The photos next to the reviews far below", "অনেক নিচে মতামতের পাশের ছবিগুলোতে"], ["The large product photo at the very top", "একেবারে ওপরে পণ্যের বড় ছবিটিতে"], ["Every picture, because it saves data", "সব ছবিতে, কারণ এতে ডেটা বাঁচে"]],
      why: ["Pictures that are visible at once should load at once. The others can wait until the visitor comes near them.", "যে ছবি শুরুতেই দেখা যায়, তা শুরুতেই লোড হওয়া দরকার। বাকিগুলো পাঠক কাছাকাছি আসা পর্যন্ত অপেক্ষা করতে পারে।"],
    },
  ],
};
