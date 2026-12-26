// Oral exam questions for each lesson, with an answer to say aloud: [English, Bangla].
export default {
  "elements-and-attributes": [
    {
      q: ["What is the difference between a tag, an element and an attribute?", "Tag, Element ও Attribute-এর মধ্যে পার্থক্য কী?"],
      a: ["A tag is the marker in angle brackets, such as `<a>` or `</a>`. An element is the whole thing: the opening tag, the content and the closing tag. An attribute adds a detail inside the opening tag, for example `href` in a link.", "Tag হলো অ্যাঙ্গেল ব্র্যাকেটে লেখা চিহ্ন, যেমন `<a>` বা `</a>`। শুরুর Tag, ভেতরের লেখা ও শেষের Tag মিলে হয় একটি Element। আর Attribute শুরুর Tag-এর ভেতরে বাড়তি তথ্য দেয়, যেমন লিংকের `href`।"],
    },
    {
      q: ["What happens if you forget the closing tag of a `<strong>`?", "`<strong>`-এর শেষের Tag লিখতে ভুলে গেলে কী হয়?"],
      a: ["The browser shows no error message. It tries to repair the page by guessing, so the text after that point may turn bold as well. That is why I close every element myself and check the page with a validator.", "ব্রাউজার কোনো ভুলের বার্তা দেখায় না। এটি অনুমান করে পৃষ্ঠাটি ঠিক করার চেষ্টা করে, তাই পরের লেখাগুলোও মোটা হয়ে যেতে পারে। এ জন্য আমি প্রতিটি Element নিজেই বন্ধ করি এবং Validator দিয়ে পৃষ্ঠাটি যাচাই করি।"],
    },
  ],
  "document-structure": [
    {
      q: ["What does `<!DOCTYPE html>` do?", "`<!DOCTYPE html>`-এর কাজ কী?"],
      a: ["It is the first line of the page and tells the browser to use modern standards. Without it, the browser copies the behavior of very old browsers, so sizes and layout can come out differently. This is called quirks mode.", "এটি পৃষ্ঠার প্রথম লাইন, যা ব্রাউজারকে আধুনিক নিয়ম মেনে চলতে বলে। এটি না থাকলে ব্রাউজার খুব পুরোনো ব্রাউজারের মতো আচরণ করে, ফলে মাপ ও বিন্যাস অন্য রকম হতে পারে। একে বলা হয় Quirks Mode।"],
    },
    {
      q: ["What can go wrong without `<meta charset=\"UTF-8\">`?", "`<meta charset=\"UTF-8\">` না থাকলে কী সমস্যা হতে পারে?"],
      a: ["The browser then has to guess how to turn the bytes of the file into letters. If it guesses wrong, Bangla letters and the ৳ sign appear as strange characters. I put this line at the top of the `<head>`, because the browser needs it before it reads any text.", "তখন ফাইলের তথ্য থেকে অক্ষরগুলো কীভাবে পড়তে হবে, ব্রাউজারকে তা অনুমান করতে হয়। অনুমান ভুল হলে বাংলা অক্ষর ও ৳ চিহ্ন এলোমেলো দেখায়। কোনো লেখা পড়ার আগেই ব্রাউজারের এটি জানা দরকার, তাই লাইনটি আমি `<head>`-এর একদম শুরুতে রাখি।"],
    },
  ],
  "headings-and-text": [
    {
      q: ["How do you use the headings `<h1>` to `<h6>` correctly?", "`<h1>` থেকে `<h6>` শিরোনামগুলো সঠিকভাবে কীভাবে ব্যবহার করবেন?"],
      a: ["`<h1>` is the main title of the page, `<h2>` names its sections and `<h3>` names parts of those sections. I go down one level at a time, like the table of contents of a book. If the size doesn't suit me, I change it with CSS.", "`<h1>` পৃষ্ঠার মূল শিরোনাম, `<h2>` তার বিভিন্ন অংশের এবং `<h3>` সেই অংশগুলোর ভেতরের ভাগের শিরোনাম। বইয়ের সূচিপত্রের মতো আমি এক স্তর করে নিচে নামি। আকার পছন্দ না হলে তা CSS দিয়ে বদলাই।"],
    },
    {
      q: ["What is the difference between `<strong>` and `<em>`?", "`<strong>` ও `<em>`-এর মধ্যে পার্থক্য কী?"],
      a: ["`<strong>` says that something is important, such as a warning. `<em>` adds the stress of speech, for example on the word two in \"I ordered two bags, not one\". Browsers usually show them bold and italic, but I choose them for their meaning.", "`<strong>` গুরুত্বপূর্ণ কিছু বোঝায়, যেমন একটি সতর্কবার্তা। `<em>` এমন শব্দ বোঝায়, যা বলার সময় জোর দেওয়া হয়। যেমন \"আমি দুটি ব্যাগ চেয়েছি, একটি নয়\" বাক্যে \"দুটি\" শব্দটি। ব্রাউজার সাধারণত এগুলো মোটা ও বাঁকা অক্ষরে দেখায়, তবে আমি বেছে নিই অর্থ দেখে।"],
    },
  ],
  "links-and-lists": [
    {
      q: ["What can the `href` of a link point to?", "একটি লিংকের `href` কোথায় কোথায় নিয়ে যেতে পারে?"],
      a: ["It can lead to another page, such as `order.html`, or to a part of a page, such as `#main`. With `mailto:` the link starts an email, and with `tel:` it offers to call a phone number. That is very handy for customers on a phone.", "এটি অন্য একটি পৃষ্ঠায় নিয়ে যেতে পারে, যেমন `order.html`, অথবা পৃষ্ঠার নির্দিষ্ট অংশে, যেমন `#main`। `mailto:` দিলে ইমেইল লেখা শুরু হয়, আর `tel:` দিলে ফোন করার সুযোগ আসে। ফোন থেকে আসা ক্রেতাদের জন্য এটি খুব সুবিধাজনক।"],
    },
    {
      q: ["Someone writes steps in a `<ul>` and types the numbers by hand. What is wrong with that?", "একজন `<ul>`-এর ভেতরে ধাপ লিখে নিজের হাতে সংখ্যা বসিয়েছেন। এতে সমস্যা কোথায়?"],
      a: ["The order of the steps matters, so `<ol>` is the right element. The browser then adds the numbers itself, and they stay correct when I add or remove a step. With numbers typed by hand, I would have to change every one of them.", "ধাপের ক্রম গুরুত্বপূর্ণ, তাই এখানে `<ol>` হলো সঠিক Element। তখন ব্রাউজার নিজেই সংখ্যা বসায়, আর কোনো ধাপ যোগ বা বাদ দিলেও সংখ্যাগুলো ঠিক থাকে। হাতে লেখা হলে প্রতিটি সংখ্যা আমাকেই বদলাতে হতো।"],
    },
  ],
  "semantic-html": [
    {
      q: ["What is semantic HTML, and why do we use it?", "Semantic HTML কী এবং আমরা এটি কেন ব্যবহার করি?"],
      a: ["Semantic HTML means choosing elements by their meaning, such as `<nav>` for the menu and `<main>` for the main content. Browsers, search engines and screen readers then understand the page better. For example, a screen reader user can jump straight to `<main>`.", "Semantic HTML মানে অর্থ দেখে Element বেছে নেওয়া, যেমন মেনুর জন্য `<nav>` আর মূল বিষয়ের জন্য `<main>`। এতে ব্রাউজার, সার্চ ইঞ্জিন ও স্ক্রিন রিডার পৃষ্ঠাটি ভালোভাবে বোঝে। যেমন স্ক্রিন রিডার ব্যবহারকারী সরাসরি `<main>` অংশে চলে যেতে পারেন।"],
    },
    {
      q: ["What is the difference between `<article>` and `<section>`?", "`<article>` ও `<section>`-এর মধ্যে পার্থক্য কী?"],
      a: ["An `<article>` makes sense by itself, even on another website, such as a product or a review. A `<section>` is a themed part of a page, usually with a heading. So I ask myself: could I publish this part alone? If yes, it is an `<article>`.", "`<article>` আলাদাভাবেও অর্থপূর্ণ, এমনকি অন্য ওয়েবসাইটে বসালেও, যেমন একটি পণ্য বা মতামত। `<section>` পৃষ্ঠার একটি বিষয়ভিত্তিক অংশ, সাধারণত শিরোনামসহ। তাই আমি নিজেকে প্রশ্ন করি: এই অংশটি কি একা প্রকাশ করা যেত? উত্তর হ্যাঁ হলে সেটি `<article>`।"],
    },
  ],
  "images-and-media": [
    {
      q: ["What is `alt` text, and how do you write a good one?", "`alt` লেখা কী, আর ভালো একটি `alt` কীভাবে লিখবেন?"],
      a: ["It replaces the picture for people who can't see it, and it appears when the file fails to load. I describe what matters in the picture, for example \"Jute bag with a long brown handle\". Words like \"image\" or a file name help nobody.", "যাঁরা ছবি দেখতে পান না, তাঁদের কাছে এটি ছবির বিকল্প। ছবি লোড না হলেও এই লেখা দেখা যায়। ছবিতে যা গুরুত্বপূর্ণ, আমি তা বর্ণনা করি, যেমন \"লম্বা বাদামি হাতলের পাটের ব্যাগ\"। শুধু \"ছবি\" বা ফাইলের নাম লিখলে কারও উপকার হয় না।"],
    },
    {
      q: ["Why would you write `preload=\"metadata\"` on a video?", "ভিডিওতে `preload=\"metadata\"` কেন লিখবেন?"],
      a: ["The browser then loads only details such as the length at first, not the whole video. Visitors who never press play save mobile data. The price is that the video may need a moment to start when someone does press play.", "তখন ব্রাউজার শুরুতে পুরো ভিডিও না এনে শুধু দৈর্ঘ্যের মতো তথ্য আনে। যাঁরা ভিডিওটি চালাবেন না, তাঁদের মোবাইল ডেটা বেঁচে যায়। তবে কেউ চালালে ভিডিও শুরু হতে একটু সময় লাগতে পারে।"],
    },
  ],
  tables: [
    {
      q: ["When do you use a table in HTML, and what are its main parts?", "HTML-এ টেবিল কখন ব্যবহার করবেন, আর এর মূল অংশগুলো কী কী?"],
      a: ["I use a table for information with rows and columns, such as prices or a timetable. `<tr>` is a row, `<th>` is a header cell and `<td>` is a data cell. `<thead>` and `<tbody>` separate the header row from the data.", "যে তথ্যে সারি ও কলাম দুটিই আছে, তার জন্য টেবিল ব্যবহার করি, যেমন মূল্যতালিকা বা সময়সূচি। `<tr>` একটি সারি, `<th>` শিরোনামের ঘর এবং `<td>` তথ্যের ঘর। `<thead>` ও `<tbody>` শিরোনামের সারি ও মূল তথ্যকে আলাদা করে।"],
    },
    {
      q: ["How do you make a table easy to understand for someone who can't see it?", "যিনি টেবিলটি দেখতে পান না, তাঁর জন্য এটি সহজবোধ্য করবেন কীভাবে?"],
      a: ["I give the table a title with `<caption>` and mark the headers as `<th>` with a `scope`. The screen reader can then read a cell together with its headers, for example \"Outside Dhaka, Cost, 120 taka\". Without them, the listener hears only a number.", "`<caption>` দিয়ে টেবিলের শিরোনাম দিই, আর শিরোনামের ঘরগুলো `scope`-সহ `<th>` দিয়ে লিখি। তখন স্ক্রিন রিডার একটি ঘরের সঙ্গে তার সারি ও কলামের নামও পড়তে পারে, যেমন \"ঢাকার বাইরে, খরচ, ১২০ টাকা\"। এগুলো না থাকলে শ্রোতা শুধু একটি সংখ্যা শোনেন।"],
    },
  ],
  forms: [
    {
      q: ["What is the difference between `get` and `post` in a form?", "ফর্মে `get` ও `post`-এর মধ্যে পার্থক্য কী?"],
      a: ["With `get`, the data is added to the address of the page. That suits a search, because the address can be saved and shared. With `post`, the data goes in the body of the request, which suits orders and other personal details.", "`get` দিলে তথ্যগুলো পৃষ্ঠার ঠিকানার সঙ্গে জুড়ে যায়। খোঁজার কাজে এটি মানানসই, কারণ ঠিকানাটি সংরক্ষণ বা শেয়ার করা যায়। `post` দিলে তথ্য যায় অনুরোধের ভেতরে, যা অর্ডার ও অন্যান্য ব্যক্তিগত তথ্যের জন্য উপযুক্ত।"],
    },
    {
      q: ["Why does every field need a `<label>`, and why isn't a `placeholder` enough?", "প্রতিটি ঘরে `<label>` কেন লাগে, আর শুধু `placeholder` যথেষ্ট নয় কেন?"],
      a: ["A `<label>` tells everyone what to write, and a screen reader reads it aloud. A click on it also moves the cursor to the field, which helps on small screens. A `placeholder` disappears as soon as you type, so you can't check what was asked.", "`<label>` সবাইকে জানায় কী লিখতে হবে, আর স্ক্রিন রিডার সেটি পড়ে শোনায়। এতে ক্লিক করলে কার্সরও ঘরে চলে যায়, যা ছোট পর্দায় কাজে লাগে। কিন্তু লেখা শুরু করলেই `placeholder` মিলিয়ে যায়, তখন কী চাওয়া হয়েছিল তা আর দেখা যায় না।"],
    },
  ],
  "input-types": [
    {
      q: ["Why does the `type` of an `<input>` matter?", "`<input>`-এর `type` গুরুত্বপূর্ণ কেন?"],
      a: ["It decides what the field accepts and which keyboard a phone shows. With `email`, the phone offers a keyboard with the @ sign, and with `date` the browser opens a calendar. Customers type less and make fewer mistakes.", "এটি ঠিক করে ঘরটি কী ধরনের তথ্য নেবে এবং ফোনে কোন কিবোর্ড আসবে। `email` দিলে ফোনে @ চিহ্নসহ কিবোর্ড আসে, আর `date` দিলে ব্রাউজার ক্যালেন্ডার খোলে। এতে ক্রেতাকে কম লিখতে হয়, ভুলও কম হয়।"],
    },
    {
      q: ["Does `type=\"password\"` make a password safe?", "`type=\"password\"` দিলেই কি পাসওয়ার্ড নিরাপদ হয়?"],
      a: ["No, it only hides the letters on the screen, so that nobody can read along. The browser still sends the password as it was typed. The site therefore needs HTTPS, and the server should store only a hash of the password.", "না, এটি শুধু পর্দায় অক্ষরগুলো আড়াল করে, যাতে পাশের কেউ পড়তে না পারেন। ব্রাউজার পাসওয়ার্ডটি যেমন লেখা হয়েছে তেমনই পাঠায়। তাই ওয়েবসাইটে HTTPS লাগে, আর সার্ভারে পাসওয়ার্ডের শুধু Hash জমা রাখা উচিত।"],
    },
  ],
  "native-validation": [
    {
      q: ["What is native validation in HTML?", "HTML-এ Native Validation বলতে কী বোঝায়?"],
      a: ["The browser itself checks a form before sending it, without any JavaScript. I only add attributes such as `required`, `max` or `pattern`. If a check fails, the browser doesn't send the form, moves to the first problem and shows a message.", "JavaScript ছাড়াই ব্রাউজার নিজে ফর্ম পাঠানোর আগে তথ্য যাচাই করে। আমাকে শুধু `required`, `max` বা `pattern`-এর মতো Attribute যোগ করতে হয়। কোনো যাচাই ব্যর্থ হলে ব্রাউজার ফর্মটি পাঠায় না, প্রথম সমস্যার জায়গায় গিয়ে একটি বার্তা দেখায়।"],
    },
    {
      q: ["How would you check a Bangladeshi mobile number in HTML?", "HTML দিয়ে বাংলাদেশের মোবাইল নম্বর কীভাবে যাচাই করবেন?"],
      a: ["I would use `pattern=\"(\\+88)?01[3-9][0-9]{8}\"`. It allows an optional +88, then 01, one digit from 3 to 9 and exactly eight more digits. In `title` I explain the format, because many browsers show that text in the message.", "আমি `pattern=\"(\\+88)?01[3-9][0-9]{8}\"` ব্যবহার করব। এতে শুরুতে +৮৮ থাকতেও পারে, না-ও পারে। এরপর ০১, তারপর ৩ থেকে ৯-এর একটি অঙ্ক এবং ঠিক আরও আটটি অঙ্ক। `title`-এ নিয়মটি বুঝিয়ে লিখব, কারণ অনেক ব্রাউজার বার্তার সঙ্গে সেটিও দেখায়।"],
    },
  ],
  accessibility: [
    {
      q: ["What does accessibility mean for a web page?", "ওয়েব পৃষ্ঠার ক্ষেত্রে Accessibility মানে কী?"],
      a: ["It means that everyone can use the page, including people who use a screen reader, only a keyboard or a zoomed-in screen. Correct HTML does most of the work: real buttons, labels, headings and `alt` text. A quick test is to use the page with the Tab key only.", "এর মানে পৃষ্ঠাটি যেন সবাই ব্যবহার করতে পারেন। কেউ স্ক্রিন রিডার, কেউ শুধু কিবোর্ড ব্যবহার করেন, কেউ আবার পর্দা বড় করে দেখেন। সঠিক HTML বেশির ভাগ কাজ করে দেয়: আসল বোতাম, লেবেল, শিরোনাম ও `alt` লেখা। শুধু Tab চেপে পৃষ্ঠাটি চালিয়ে দেখা একটি সহজ পরীক্ষা।"],
    },
    {
      q: ["What is ARIA, and when should you use it?", "ARIA কী এবং কখন এটি ব্যবহার করা উচিত?"],
      a: ["ARIA is a set of attributes that give screen readers information that HTML alone can't express. For example, `aria-current=\"page\"` marks the current page in a menu. I use the right HTML element first and add ARIA only when no element does the job.", "ARIA হলো কিছু Attribute, যা স্ক্রিন রিডারকে এমন তথ্য দেয়, যা শুধু HTML দিয়ে বোঝানো যায় না। যেমন `aria-current=\"page\"` মেনুতে বর্তমান পৃষ্ঠাটি চিহ্নিত করে। আমি আগে সঠিক HTML Element ব্যবহার করি, তাতে কাজ না হলে তবেই ARIA যোগ করি।"],
    },
  ],
  "responsive-images": [
    {
      q: ["What do `srcset` and `sizes` do on an `<img>`?", "`<img>`-এ `srcset` ও `sizes`-এর কাজ কী?"],
      a: ["`srcset` lists the same picture in several widths, and `sizes` says how wide it will appear on the page. From both, and from the sharpness of the screen, the browser picks one file. So a small phone doesn't have to download the large picture.", "`srcset` একই ছবির কয়েকটি মাপের ফাইল জানায়, আর `sizes` জানায় পৃষ্ঠায় ছবিটি কতটা চওড়া দেখাবে। এই দুটি ও পর্দার সূক্ষ্মতা মিলিয়ে ব্রাউজার একটি ফাইল বেছে নেয়। তাই ছোট ফোনকে বড় ছবিটি নামাতে হয় না।"],
    },
    {
      q: ["When do you use `<picture>` and not just `srcset`?", "শুধু `srcset` না দিয়ে কখন `<picture>` ব্যবহার করবেন?"],
      a: ["With `srcset`, I offer the same picture in different sizes, and the browser chooses. With `<picture>`, I decide which picture is shown, for example a closer crop of the bag on small screens. So I use it when the picture itself has to change, not only its size.", "`srcset` দিয়ে আমি একই ছবির কয়েকটি মাপ দিই, আর ব্রাউজার বেছে নেয়। `<picture>` দিয়ে কোন ছবিটি দেখাবে তা আমিই ঠিক করি, যেমন ছোট পর্দায় ব্যাগটির কাছ থেকে কাটা ছবি। তাই শুধু মাপ নয়, ছবিটিই বদলাতে হলে আমি এটি ব্যবহার করি।"],
    },
  ],
  "seo-meta-tags": [
    {
      q: ["Which tags in the `<head>` help search engines?", "`<head>`-এর কোন Tag-গুলো সার্চ ইঞ্জিনকে সাহায্য করে?"],
      a: ["The most important one is `<title>`, which appears in the search results and on the browser tab. The meta description is a short summary that may be shown below it. A canonical link names the main address when the same page has several.", "সবচেয়ে গুরুত্বপূর্ণ হলো `<title>`, যা সার্চের ফলাফলে ও ব্রাউজারের ট্যাবে দেখা যায়। Meta Description একটি ছোট সারাংশ, যা শিরোনামের নিচে দেখানো হতে পারে। একই পৃষ্ঠার কয়েকটি ঠিকানা থাকলে Canonical লিংক মূল ঠিকানাটি জানায়।"],
    },
    {
      q: ["What are Open Graph tags, and how do they differ from the meta description?", "Open Graph Tag কী, আর Meta Description থেকে এটি কীভাবে আলাদা?"],
      a: ["Open Graph tags such as `og:title` and `og:image` control what people see when someone shares the page on social media. The meta description is meant for search results. A product page needs both, because customers can find it either way.", "`og:title` ও `og:image`-এর মতো Open Graph Tag ঠিক করে, সামাজিক যোগাযোগমাধ্যমে পৃষ্ঠাটি শেয়ার করলে কী দেখা যাবে। Meta Description সার্চের ফলাফলের জন্য। ক্রেতা দুই পথেই আসতে পারেন, তাই পণ্যের পৃষ্ঠায় দুটিই দরকার।"],
    },
  ],
  "details-and-summary": [
    {
      q: ["What do `<details>` and `<summary>` do?", "`<details>` ও `<summary>`-এর কাজ কী?"],
      a: ["`<details>` hides its content until the visitor opens it, and `<summary>` is the part that is always visible. A good example is a list of common questions. The visitor sees only the questions and opens the answer they need.", "`<details>` তার ভেতরের লেখা লুকিয়ে রাখে, পাঠক খুললে তবেই তা দেখা যায়। `<summary>` অংশটি সব সময় দৃশ্যমান থাকে। সাধারণ প্রশ্নের তালিকা এর ভালো উদাহরণ। পাঠক শুধু প্রশ্নগুলো দেখেন এবং দরকারি উত্তরটি খুলে নেন।"],
    },
    {
      q: ["Why is `<details>` often better than a box built with a `<div>` and JavaScript?", "`<div>` ও JavaScript দিয়ে বানানো বাক্সের চেয়ে `<details>` অনেক সময় ভালো কেন?"],
      a: ["The browser opens and closes it by itself and tells screen readers whether it is open. With a `<div>`, I would have to write and test all of that myself. It also keeps working when the JavaScript of the page fails to load.", "এটি খোলা ও বন্ধ করার কাজ ব্রাউজার নিজেই করে, আর খোলা আছে কি না তা স্ক্রিন রিডারকেও জানায়। `<div>` দিয়ে করলে সবকিছু আমাকেই লিখে পরীক্ষা করতে হতো। তা ছাড়া পৃষ্ঠার JavaScript লোড না হলেও এটি কাজ করে।"],
    },
  ],
  "dialog-and-popover": [
    {
      q: ["What is the difference between a modal dialog and a popover?", "Modal Dialog ও Popover-এর মধ্যে পার্থক্য কী?"],
      a: ["A modal dialog blocks the page behind it until it is closed, so I use it for questions that need an answer. I open it with `showModal()`. A popover leaves the page usable and closes when someone clicks elsewhere. That suits menus and extra details, and a button with `popovertarget` opens it without JavaScript.", "Modal Dialog বন্ধ না করা পর্যন্ত পেছনের পৃষ্ঠা আটকে রাখে, তাই যে প্রশ্নের উত্তর লাগবেই তার জন্য এটি ব্যবহার করি। খুলি `showModal()` দিয়ে। Popover খোলা থাকলেও পৃষ্ঠা ব্যবহার করা যায়, আর বাইরে ক্লিক করলে সেটি বন্ধ হয়। মেনু ও বাড়তি তথ্যের জন্য এটি মানানসই, আর `popovertarget` দেওয়া বোতামে JavaScript ছাড়াই খোলে।"],
    },
    {
      q: ["What does `<dialog>` do for you that a `<div>` window doesn't?", "`<div>` দিয়ে বানানো জানালায় যা নেই, `<dialog>` এমন কী কী করে দেয়?"],
      a: ["With `showModal()`, the browser moves the focus into the window and back to the button afterwards. Esc closes it, the page behind can't be used, and it lies above everything without a `z-index`. A screen reader also hears that a dialog has opened. With a `<div>`, I would have to write and test all of that myself.", "`showModal()` দিয়ে খুললে ব্রাউজার ফোকাস জানালার ভেতরে নেয়, বন্ধ হলে আগের বোতামে ফিরিয়ে আনে। Esc চাপলে জানালা বন্ধ হয়, পেছনের পৃষ্ঠা ব্যবহার করা যায় না, আর `z-index` ছাড়াই এটি সবকিছুর ওপরে থাকে। স্ক্রিন রিডারও জানায় যে একটি জানালা খুলেছে। `<div>` দিয়ে করলে সবকিছু আমাকেই লিখে পরীক্ষা করতে হতো।"],
    },
  ],
  "aria-widgets": [
    {
      q: ["Which parts does an accessible group of tabs need?", "সবার জন্য ব্যবহারযোগ্য ট্যাব বানাতে কী কী লাগে?"],
      a: ["It needs roles, a state and keys. The roles are `tablist`, `tab` and `tabpanel`, and `aria-controls` connects a tab with its panel. `aria-selected` says which tab is chosen, and my code changes it. With the Tab key you reach the chosen tab, and the left and right arrow keys move to the others.", "লাগে Role, State ও কিবোর্ডের ব্যবস্থা। Role হলো `tablist`, `tab` ও `tabpanel`, আর `aria-controls` ট্যাবকে তার অংশের সঙ্গে যুক্ত করে। কোন ট্যাব বাছাই করা, তা জানায় `aria-selected`, আর সেটি বদলায় আমার কোড। Tab চেপে বাছাই করা ট্যাবে পৌঁছানো যায়, তারপর ডান ও বাঁ তীরচিহ্ন দিয়ে অন্যগুলোতে যাওয়া যায়।"],
    },
    {
      q: ["What is a live region, and when do you use one?", "Live Region কী, আর কখন এটি ব্যবহার করবেন?"],
      a: ["It is a part of the page that a screen reader watches. When its text changes, the new text is read aloud, and the focus stays where it is. I use `role=\"status\"` for messages such as \"Added to cart\". `role=\"alert\"` interrupts the reader, so I keep it for real problems, such as a failed payment.", "এটি পৃষ্ঠার এমন একটি অংশ, যার দিকে স্ক্রিন রিডার নজর রাখে। লেখা বদলালেই নতুন লেখাটি পড়ে শোনায়, কিন্তু ফোকাস আগের জায়গাতেই থাকে। \"কার্টে যোগ হয়েছে\"-এর মতো বার্তার জন্য `role=\"status\"` ব্যবহার করি। `role=\"alert\"` পড়ার মাঝখানেই বাধা দেয়, তাই সেটি রাখি সত্যিকারের সমস্যার জন্য, যেমন টাকা দেওয়া ব্যর্থ হলে।"],
    },
  ],
  "custom-elements": [
    {
      q: ["What are web components made of?", "Web Component কী কী দিয়ে তৈরি?"],
      a: ["Of three parts. A custom element connects my own tag with a JavaScript class. A `<template>` holds the HTML that I copy for each card. The Shadow DOM keeps the inside separate, so that the styles of the page and of the card don't disturb each other. A `<slot>` shows the content that the page puts into the element.", "তিনটি অংশ দিয়ে। Custom Element আমার নিজের Tag-কে একটি JavaScript Class-এর সঙ্গে যুক্ত করে। প্রতিটি কার্ডের জন্য যে HTML কপি করি, তা থাকে `<template>`-এ। Shadow DOM ভেতরের অংশ আলাদা রাখে, তাই পৃষ্ঠা ও কার্ডের CSS একে অন্যের কাজে বাধা দেয় না। আর পৃষ্ঠা থেকে দেওয়া বিষয়টি দেখা যায় `<slot>`-এর জায়গায়।"],
    },
    {
      q: ["The Shadow DOM keeps the page's styles out. How can the shop still change the color of a card?", "Shadow DOM পৃষ্ঠার CSS ভেতরে ঢুকতে দেয় না। তাহলে দোকান কার্ডের রং বদলাবে কীভাবে?"],
      a: ["CSS Variables come through the border. Inside the card I write `color: var(--card-color, darkgreen)`, and the page sets `--card-color` on the element. Inherited properties such as `font-family` come in too. So the card decides which parts may change, and the rest is safe from the page.", "CSS Variable এই সীমানা পার হতে পারে। কার্ডের ভেতরে আমি লিখি `color: var(--card-color, darkgreen)`, আর পৃষ্ঠা ওই Element-এ `--card-color`-এর মান দেয়। `font-family`-এর মতো উত্তরাধিকার সূত্রে আসা Property-ও ভেতরে পৌঁছায়। তাই কোন অংশ বদলানো যাবে তা কার্ডই ঠিক করে, বাকিটা পৃষ্ঠার প্রভাব থেকে নিরাপদ থাকে।"],
    },
  ],
  "structured-data": [
    {
      q: ["What is JSON-LD, and what does a shop gain from it?", "JSON-LD কী, আর এতে একটি দোকানের লাভ কী?"],
      a: ["It is JSON in a script element that describes the page for programs, with words from schema.org. For a product, I give the name, picture, price, currency and stock. Google can then show the price or the stars in the search result. It doesn't promise this, but without the data it has to guess.", "এটি Script Element-এর ভেতরে লেখা JSON, যা schema.org-এর শব্দ দিয়ে প্রোগ্রামকে পৃষ্ঠার বর্ণনা দেয়। পণ্যের বেলায় আমি নাম, ছবি, দাম, মুদ্রা ও মজুতের তথ্য দিই। তখন Google সার্চের ফলাফলে দাম বা তারকা দেখাতে পারে। দেখাবেই এমন কথা নেই, তবে এই তথ্য না থাকলে তাকে অনুমান করতে হয়।"],
    },
    {
      q: ["Your server puts product names into the JSON-LD. What do you have to watch out for?", "আপনার সার্ভার JSON-LD-তে পণ্যের নাম বসায়। কোন বিষয়ে সাবধান থাকতে হবে?"],
      a: ["I never glue the JSON together by hand, because one quotation mark in a name would break it. I use `JSON.stringify`. It doesn't change `<`, so a name with `</script>` could end the element and run foreign code. I therefore replace every `<` with `\\u003c`, which means the same in JSON.", "আমি কখনো হাতে টুকরো জুড়ে JSON বানাই না, কারণ নামের ভেতরে একটি উদ্ধৃতিচিহ্ন থাকলেই তা ভেঙে যাবে। `JSON.stringify` ব্যবহার করি। তবে সেটি `<` বদলায় না। তাই নামের মধ্যে `</script>` থাকলে Element-টি সেখানেই শেষ হয়ে অন্যের কোড চলতে পারে। এ জন্য প্রতিটি `<`-এর জায়গায় `\\u003c` বসাই, JSON-এ দুটির অর্থ একই।"],
    },
  ],
  "resource-loading": [
    {
      q: ["What is the difference between `defer` and `async`?", "`defer` ও `async`-এর মধ্যে পার্থক্য কী?"],
      a: ["Both load the file while the browser goes on reading the HTML. A script with `defer` runs after all the HTML, and several run in the order in which I wrote them. A script with `async` runs as soon as it arrives. I use `defer` or modules for my own code and `async` for something independent, such as a visitor counter.", "দুটিতেই ব্রাউজার HTML পড়তে পড়তে ফাইলটি লোড করে। `defer` দেওয়া Script চলে পুরো HTML পড়ার পর, আর একাধিক থাকলে লেখার ক্রমেই চলে। `async` দেওয়া Script আসামাত্র চলে। নিজের কোডের জন্য আমি `defer` বা Module ব্যবহার করি, আর যা কিছুর ওপর নির্ভর করে না তার জন্য `async`, যেমন পাঠক গোনার Script।"],
    },
    {
      q: ["Why shouldn't you use `preload` for every file?", "সব ফাইলে `preload` দেওয়া উচিত নয় কেন?"],
      a: ["`preload` moves a file forward, but the connection stays the same. If everything is urgent, the files compete, and the CSS or the main photo may arrive later than before. I use it only for something that the browser finds late, for example a font that is mentioned only in the CSS. Then I compare the loading times in the Network panel.", "`preload` একটি ফাইলকে এগিয়ে আনে, কিন্তু ইন্টারনেটের গতি তো একই থাকে। সবই জরুরি হলে ফাইলগুলো একে অন্যের সঙ্গে পাল্লা দেয়, আর CSS বা মূল ছবি আগের চেয়েও দেরিতে আসতে পারে। ব্রাউজার যা দেরিতে খুঁজে পায়, শুধু তাতেই আমি এটি দিই, যেমন শুধু CSS-এ লেখা একটি ফন্ট। তারপর Network অংশে সময়গুলো তুলনা করি।"],
    },
  ],
};
