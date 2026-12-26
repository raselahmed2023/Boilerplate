// One question for each lesson: [English, Bangla], or one text for both.
// The first answer is the right one. The page mixes the answers.
export default {
  "elements-and-attributes": {
    q: ['In `<a href="/cart">Cart</a>`, what is `href`?', '`<a href="/cart">Cart</a>`-এ `href` কী?'],
    a: [["An attribute", "Attribute"], ["A closing tag", "Closing Tag"], ["The content", "ভেতরের লেখা"]],
    why: ["Attributes go inside the opening tag and add details, such as where a link leads.", "Attribute লেখা হয় শুরুর Tag-এর ভেতরে। এটি বাড়তি তথ্য দেয়, যেমন লিংকটি কোথায় যাবে।"],
  },
  "document-structure": {
    q: ["Where does the `<title>` of a page go?", "পৃষ্ঠার `<title>` কোথায় লিখতে হয়?"],
    a: [["In the `<head>`", "`<head>`-এর ভেতরে"], ["In the `<body>`", "`<body>`-এর ভেতরে"], ["Before `<!DOCTYPE html>`", "`<!DOCTYPE html>`-এর আগে"]],
    why: ["The `<head>` holds information about the page. The `<body>` holds what visitors see on it.", "পৃষ্ঠা সম্পর্কে তথ্য থাকে `<head>`-এ। পাঠক যা দেখেন, তা থাকে `<body>`-তে।"],
  },
  "headings-and-text": {
    q: ["You want smaller text for a section title that comes under an `<h2>`. What do you write?", "একটি `<h2>`-এর নিচের অংশের শিরোনাম ছোট অক্ষরে দেখাতে চান। কী লিখবেন?"],
    a: [["`<h3>`, and set the size with CSS", "`<h3>`, আর মাপ ঠিক করবেন CSS দিয়ে"], ["`<h6>`, because it is small", "`<h6>`, কারণ এটি ছোট"], ["`<p>` with bold text", "মোটা অক্ষরে `<p>`"]],
    why: ["The level shows the place in the outline. Never skip levels just to get another size.", "শিরোনামের স্তর বোঝায় সেটি কাঠামোর কোথায় আছে। শুধু মাপের জন্য স্তর বাদ দেবেন না।"],
  },
  "links-and-lists": {
    q: ["Which list fits the steps of a recipe?", "রান্নার ধাপ লিখতে কোন তালিকা মানায়?"],
    a: ["`<ol>`", "`<ul>`", "`<nav>`"],
    why: ["The order of the steps matters, so use an ordered list.", "ধাপগুলোর ক্রম গুরুত্বপূর্ণ, তাই ক্রমযুক্ত তালিকা ব্যবহার করুন।"],
  },
  "semantic-html": {
    q: ["Why is `<button>` better than a `<div>` with a click handler?", "ক্লিকের কোড দেওয়া `<div>`-এর চেয়ে `<button>` ভালো কেন?"],
    a: [["It works with the keyboard and screen readers know it is a button", "এটি কিবোর্ডে চলে, আর Screen Reader একে বোতাম বলে চেনে"], ["It loads faster", "এটি দ্রুত লোড হয়"], ["A `<div>` can't be clicked at all", "`<div>`-এ ক্লিকই করা যায় না"]],
    why: ["A semantic element brings the right behaviour for free.", "Semantic Element ব্যবহার করলে সঠিক আচরণটি বিনা পরিশ্রমেই পাওয়া যায়।"],
  },
  "images-and-media": {
    q: ["A picture is only decoration. What do you write?", "একটি ছবি শুধু সাজানোর জন্য দেওয়া। কী লিখবেন?"],
    a: ['`alt=""`', '`alt="image"`', ["Nothing. Leave out `alt`.", "কিছু না। `alt` বাদ দেবেন।"]],
    why: ["An empty `alt` tells screen readers to skip the picture. Without `alt`, some read out the file name.", "ফাঁকা `alt` দেখলে Screen Reader ছবিটি এড়িয়ে যায়। `alt` না থাকলে কেউ কেউ ফাইলের নাম পড়ে শোনায়।"],
  },
  tables: {
    q: ["What does `scope=\"col\"` on a `<th>` say?", "`<th>`-এ `scope=\"col\"` লিখলে কী বোঝায়?"],
    a: [["This header describes its column", "এই শিরোনামটি তার কলামের"], ["This cell is as wide as two columns", "এই ঘরটি দুই কলামের সমান চওড়া"], ["This column can be sorted", "এই কলামটি সাজানো যায়"]],
    why: ["`scope` connects a header with its column (`col`) or its row (`row`).", "`scope` বলে দেয় শিরোনামটি কলামের (`col`), নাকি সারির (`row`)।"],
  },
  forms: {
    q: ["A field is filled in, but the server never receives it. What is missing?", "একটি ঘর পূরণ করা হয়েছে, কিন্তু সার্ভার তা পাচ্ছে না। কী বাদ পড়েছে?"],
    a: ["`name`", "`id`", "`placeholder`"],
    why: ["The server receives each value under the `name` of its field. A field without one is not sent.", "প্রতিটি মান সার্ভারে যায় তার ঘরের `name` দিয়ে। `name` না থাকলে ঘরটি পাঠানো হয় না।"],
  },
  "input-types": {
    q: ["Which type fits the phone number `01712345678`?", "`01712345678` ফোন নম্বরের জন্য কোন ধরনটি মানায়?"],
    a: ['`type="tel"`', '`type="number"`', '`type="text"`'],
    why: ["`number` is for amounts and can drop the leading zero. `tel` shows the right keyboard on phones.", "`number` পরিমাণের জন্য, আর এতে শুরুর শূন্য হারিয়ে যেতে পারে। `tel` দিলে ফোনে সঠিক কিবোর্ড আসে।"],
  },
  "native-validation": {
    q: ["Your form checks everything in the browser. What must the server do?", "আপনার ফর্ম ব্রাউজারেই সবকিছু যাচাই করে। সার্ভারকে কী করতে হবে?"],
    a: [["Check everything again", "সবকিছু আবার যাচাই করতে হবে"], ["Nothing, the data is safe", "কিছু না, তথ্য নিরাপদ"], ["Check only the required fields", "শুধু আবশ্যিক ঘরগুলো যাচাই করতে হবে"]],
    why: ["Anyone can send a request without using your form at all.", "আপনার ফর্ম ব্যবহার না করেও যে কেউ অনুরোধ পাঠাতে পারে।"],
  },
  accessibility: {
    q: ["A button shows only a ✕. How do you give it a name?", "একটি বোতামে শুধু ✕ দেখা যায়। এর নাম দেবেন কীভাবে?"],
    a: ["`aria-label`", "`role`", "`class`"],
    why: ["`aria-label` names an element that has no visible text, so a screen reader can announce it.", "যে Element-এ পড়ার মতো লেখা নেই, `aria-label` তাকে নাম দেয়। তখন Screen Reader সেটি পড়ে শোনাতে পারে।"],
  },
  "responsive-images": {
    q: ["What does `480w` in `srcset` mean?", "`srcset`-এ `480w` মানে কী?"],
    a: [["The file is 480 pixels wide", "ফাইলটি ৪৮০ পিক্সেল চওড়া"], ["Use the file on screens of 480 pixels", "৪৮০ পিক্সেলের পর্দায় ফাইলটি ব্যবহার করতে হবে"], ["The file is 480 kilobytes large", "ফাইলটির আকার ৪৮০ কিলোবাইট"]],
    why: ["`srcset` lists the real widths, `sizes` says how wide the picture appears, and the browser chooses.", "`srcset`-এ থাকে ফাইলের আসল চওড়া, `sizes`-এ থাকে ছবি কত চওড়া দেখাবে। এরপর ব্রাউজার নিজেই বেছে নেয়।"],
  },
  "seo-meta-tags": {
    q: ["Which title is best for a product page?", "পণ্যের পৃষ্ঠার জন্য কোন শিরোনামটি সবচেয়ে ভালো?"],
    a: [["Jute Tote Bag | Golden Fibre", "Jute Tote Bag | Golden Fibre"], ["Golden Fibre", "Golden Fibre"], ["Product page", "Product page"]],
    why: ["Put the specific part first, so people can tell results and tabs apart.", "নির্দিষ্ট অংশটি আগে লিখুন, যাতে খোঁজার ফলাফল ও ট্যাবগুলো আলাদা করে চেনা যায়।"],
  },
  "details-and-summary": {
    q: ["What suits `<details>` best?", "`<details>`-এর ভেতরে কোনটি রাখা সবচেয়ে মানায়?"],
    a: [["Answers to common questions", "সাধারণ প্রশ্নের উত্তর"], ["The delivery cost", "ডেলিভারির খরচ"], ["An error message", "ভুলের বার্তা"]],
    why: ["Many people never open it, so use it only for things that some visitors need.", "অনেকে এটি কখনো খোলেন না। তাই শুধু কিছু মানুষের দরকার, এমন জিনিসই এখানে রাখুন।"],
  },
};
