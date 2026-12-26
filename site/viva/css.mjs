// Oral exam questions for each lesson, with an answer to say aloud: [English, Bangla].
export default {
  selectors: [
    {
      q: ["What are the two parts of a CSS rule?", "CSS-এর একটি নিয়মের দুটি অংশ কী কী?"],
      a: ["The selector picks the elements, and the declarations say how they should look. In `.card { color: green; }`, the selector is `.card` and the declaration is `color: green`. The rule then applies to every element with the class card.", "Selector ঠিক করে কোন Element-এ নিয়মটি কাজ করবে, আর Declaration বলে দেয় সেটি দেখতে কেমন হবে। `.card { color: green; }` নিয়মে Selector হলো `.card`, আর Declaration হলো `color: green`। যেসব Element-এ card নামের Class আছে, সবগুলোতেই এটি কাজ করে।"],
    },
    {
      q: ["Why do most people style with classes and not with ids?", "সাজসজ্জার জন্য বেশির ভাগ মানুষ id-এর বদলে Class ব্যবহার করেন কেন?"],
      a: ["A class can be used on many elements, but an id may appear only once on a page. An id is also so strong that its styles are hard to override later. So I use classes for styling and keep ids for links to a part of the page and for form labels.", "একটি Class অনেক Element-এ ব্যবহার করা যায়, কিন্তু একটি id পৃষ্ঠায় একবারই থাকতে পারে। id এত শক্তিশালী যে পরে তার নিয়ম বদলানোও কঠিন। তাই সাজসজ্জার জন্য Class ব্যবহার করি, আর id রাখি পৃষ্ঠার কোনো অংশের লিংক ও ফর্মের লেবেলের জন্য।"],
    },
  ],
  "modern-reset": [
    {
      q: ["What is a CSS reset, and why do we use one?", "CSS Reset কী এবং আমরা এটি কেন ব্যবহার করি?"],
      a: ["Browsers add their own default styles, such as space around headings, and some of these are surprising. A reset is a small file, loaded first, that gives every browser the same simple starting point. After that, my design looks more alike everywhere.", "ব্রাউজার নিজে থেকেই কিছু সাজসজ্জা যোগ করে, যেমন শিরোনামের চারপাশে ফাঁকা জায়গা। এর কিছু কিছু বেশ অপ্রত্যাশিত। Reset হলো সবার আগে লোড হওয়া একটি ছোট ফাইল, যা সব ব্রাউজারে একই রকম সরল সূচনা দেয়। ফলে আমার নকশা সবখানে প্রায় একই রকম দেখায়।"],
    },
    {
      q: ["Why do we write `height: auto` together with `max-width: 100%` for images?", "ছবির জন্য `max-width: 100%`-এর সঙ্গে `height: auto` লেখা হয় কেন?"],
      a: ["`max-width: 100%` makes a large photo narrower, so that it fits its box. If the HTML gives the photo a fixed height, only the width would shrink and the photo would look squeezed. `height: auto` keeps the proportions right.", "`max-width: 100%` বড় ছবিকে সরু করে, যাতে সেটি তার বাক্সে এঁটে যায়। HTML-এ ছবির উচ্চতা নির্দিষ্ট করা থাকলে তখন শুধু প্রস্থ কমত, আর ছবিটি চাপা দেখাত। `height: auto` ছবির অনুপাত ঠিক রাখে।"],
    },
  ],
  "box-model": [
    {
      q: ["Can you explain the four layers of the box model?", "Box Model-এর চারটি স্তর বুঝিয়ে বলুন।"],
      a: ["From inside to outside they are content, padding, border and margin. Padding is the space inside the border, and the background covers it. Margin is the empty space outside the border that keeps the box away from others.", "ভেতর থেকে বাইরের দিকে স্তরগুলো হলো Content, Padding, Border ও Margin। Padding হলো Border-এর ভেতরের ফাঁকা জায়গা, যেখানে পটভূমির রং দেখা যায়। Margin হলো Border-এর বাইরের ফাঁকা জায়গা, যা অন্য বাক্স থেকে দূরত্ব রাখে।"],
    },
    {
      q: ["Two boxes with `width: 50%` and some padding don't fit side by side. Why, and what do you do?", "`width: 50%` ও কিছু Padding দেওয়া দুটি বাক্স পাশাপাশি আঁটছে না। কেন, আর কী করবেন?"],
      a: ["By default, `width` sets only the content. The padding is added to it, so the two boxes together are wider than their parent. I set `box-sizing: border-box`, and then the padding is part of the 50%.", "সাধারণ নিয়মে `width` শুধু Content-এর মাপ ঠিক করে। তার সঙ্গে Padding যোগ হয়, তাই দুটি বাক্স মিলে বাইরের Element-এর চেয়ে চওড়া হয়ে যায়। আমি `box-sizing: border-box` দিই, তখন Padding ওই ৫০ শতাংশের ভেতরেই থাকে।"],
    },
  ],
  "specificity-and-cascade": [
    {
      q: ["What does the word cascade mean in CSS?", "CSS-এ Cascade বলতে কী বোঝায়?"],
      a: ["The cascade is how the browser decides which rule wins when several rules style the same element. It looks at `!important` first, then at the layers, then at how specific the selectors are. If all of that is equal, the rule written later wins.", "কয়েকটি নিয়ম একই Element-এ কাজ করতে চাইলে কোনটি জিতবে, ব্রাউজার যেভাবে তা ঠিক করে, সেটিই Cascade। এটি প্রথমে `!important`, তারপর স্তর, তারপর Selector কতটা নির্দিষ্ট তা দেখে। সবই সমান হলে যে নিয়ম পরে লেখা, সেটি জেতে।"],
    },
    {
      q: ["What is inheritance, and which properties inherit?", "Inheritance কী, আর কোন Property-গুলো এভাবে আসে?"],
      a: ["Children take some values from their parent unless they have their own. Text properties such as `color` and `font-family` inherit, so I set them once on the body. Box properties such as `padding` and `border` don't, or every child would get its own border.", "ভেতরের Element-এর নিজের মান না থাকলে সে কিছু মান বাইরের Element থেকে পায়। `color` ও `font-family`-এর মতো লেখার Property এভাবে আসে, তাই body-তে একবার লিখলেই চলে। `padding` ও `border` আসে না, নইলে ভেতরের প্রতিটি Element-এ আলাদা Border বসে যেত।"],
    },
  ],
  units: [
    {
      q: ["What is the difference between `px` and `rem`?", "`px` ও `rem`-এর মধ্যে পার্থক্য কী?"],
      a: ["`px` is a fixed size, while `rem` is measured from the page's base font size, usually 16 pixels. I use `rem` for text and spacing, because it grows when a reader chooses larger letters in the browser settings. `px` is fine for thin borders.", "`px` একটি নির্দিষ্ট মাপ, আর `rem` মাপা হয় পৃষ্ঠার মূল অক্ষরের মাপ থেকে, যা সাধারণত ১৬ পিক্সেল। লেখা ও ফাঁকা জায়গায় আমি `rem` ব্যবহার করি, কারণ পাঠক ব্রাউজারে বড় অক্ষর বেছে নিলে এটিও বড় হয়। সরু রেখার জন্য `px` ঠিক আছে।"],
    },
    {
      q: ["What is the difference between `50%` and `50vw` as a width?", "প্রস্থ হিসেবে `50%` ও `50vw`-এর মধ্যে পার্থক্য কী?"],
      a: ["`50%` is half of the parent, and `50vw` is half of the screen. Inside a narrow card, a box with `50vw` can therefore stick out of the card. I use percent inside other elements and `vw` for sections that depend on the whole screen.", "`50%` মানে বাইরের Element-এর অর্ধেক, আর `50vw` মানে পর্দার অর্ধেক। তাই সরু একটি কার্ডের ভেতরে `50vw` চওড়া বাক্স বাইরে বেরিয়ে যেতে পারে। অন্য Element-এর ভেতরে আমি শতাংশ ব্যবহার করি, আর পুরো পর্দার ওপর নির্ভর করা অংশে `vw`।"],
    },
  ],
  typography: [
    {
      q: ["Which CSS settings make a long text easy to read?", "লম্বা লেখা সহজে পড়ার মতো করতে CSS-এর কোন সেটিংগুলো কাজে লাগে?"],
      a: ["The size of the letters, the space between the lines and the length of the lines matter most. I set `line-height` to about 1.5, and to about 1.8 for Bangla. With `max-width: 65ch`, the lines stay short enough to read comfortably.", "অক্ষরের মাপ, দুই লাইনের মাঝের দূরত্ব ও লাইনের দৈর্ঘ্য সবচেয়ে গুরুত্বপূর্ণ। আমি `line-height` রাখি প্রায় ১.৫, আর বাংলা লেখায় প্রায় ১.৮। `max-width: 65ch` দিলে লাইনগুলো আরামে পড়ার মতো ছোট থাকে।"],
    },
    {
      q: ["Why should the middle value of `clamp()` include `rem` and not only `vw`?", "`clamp()`-এর মাঝের মানে শুধু `vw` না দিয়ে `rem`-ও রাখা উচিত কেন?"],
      a: ["The middle value is the preferred size, and with `vw` it grows with the screen. But `vw` alone hardly reacts when the reader zooms in, so the text would stay small. With a part in `rem`, as in `1.4rem + 1.75vw`, zooming still works.", "মাঝের মানটি হলো পছন্দের মাপ, আর `vw` থাকলে তা পর্দার সঙ্গে বড় হয়। কিন্তু শুধু `vw` থাকলে পাঠক পৃষ্ঠা বড় করে দেখলেও লেখা প্রায় একই থাকে। `1.4rem + 1.75vw`-এর মতো `rem` যোগ করলে বড় করে দেখার সুবিধাটি ঠিকমতো কাজ করে।"],
    },
  ],
  positioning: [
    {
      q: ["Which values can `position` have, and what do they do?", "`position`-এর কী কী মান হয় এবং সেগুলোর কাজ কী?"],
      a: ["`static` is the default, and `relative` keeps its place but becomes the reference point for `absolute` children. `absolute` leaves the flow, and `fixed` stays in place on the screen. `sticky` scrolls along until it reaches an edge and then stays there.", "`static` হলো সাধারণ অবস্থা। `relative` নিজের জায়গায় থাকে, তবে ভেতরের `absolute` Element-এর জন্য মাপের ভিত্তি হয়। `absolute` স্বাভাবিক ক্রম থেকে বেরিয়ে যায়, আর `fixed` পর্দার একই জায়গায় থাকে। `sticky` পৃষ্ঠার সঙ্গে সরে, তারপর কিনারায় পৌঁছে আটকে যায়।"],
    },
    {
      q: ["What happens to the other elements when one gets `position: absolute`?", "একটি Element-এ `position: absolute` দিলে অন্য Element-গুলোর কী হয়?"],
      a: ["It leaves the normal flow, so the others move up as if it weren't there. It can then cover them, as a sale badge covers a corner of a photo. If two elements overlap, `z-index` decides which one is on top.", "এটি স্বাভাবিক ক্রম থেকে বেরিয়ে যায়, তাই অন্যগুলো এমনভাবে সরে আসে যেন এটি সেখানে নেই। তখন এটি অন্যদের ঢেকে দিতে পারে, যেমন মূল্যছাড়ের চিহ্ন ছবির কোনা ঢেকে রাখে। একটির ওপর আরেকটি এলে কোনটি ওপরে থাকবে, তা ঠিক করে `z-index`।"],
    },
  ],
  "css-variables": [
    {
      q: ["What are CSS variables, and what are they good for?", "CSS Variable কী এবং এটি কী কাজে লাগে?"],
      a: ["They store a value under a name, for example `--color-primary: #2f4288`. I then use it with `var(--color-primary)`. When I change the value once on `:root`, every button and link that uses it changes too.", "এটি একটি মানকে নাম দিয়ে জমা রাখে, যেমন `--color-primary: #2f4288`। এরপর `var(--color-primary)` লিখে সেটি ব্যবহার করি। `:root`-এ একবার মান বদলালে তা ব্যবহার করা সব বোতাম ও লিংক একসঙ্গে বদলে যায়।"],
    },
    {
      q: ["What does the second value in `var(--level, 0%)` do?", "`var(--level, 0%)`-এর দ্বিতীয় মানটির কাজ কী?"],
      a: ["It is the fallback, which the browser uses when `--level` isn't set. In a dashboard, each product sets its own stock level in the HTML. If one product forgets it, its bar is simply empty and the page doesn't break.", "এটি বিকল্প মান। `--level` দেওয়া না থাকলে ব্রাউজার এটি ব্যবহার করে। ড্যাশবোর্ডে প্রতিটি পণ্য HTML থেকে নিজের মজুতের পরিমাণ জানায়। কোনো পণ্যে তা বাদ পড়লে দণ্ডটি শুধু ফাঁকা দেখায়, পৃষ্ঠা ভেঙে যায় না।"],
    },
  ],
  flexbox: [
    {
      q: ["What is flexbox, and when would you use it?", "Flexbox কী এবং কখন এটি ব্যবহার করবেন?"],
      a: ["Flexbox arranges items in one direction, in a row or in a column. I write `display: flex` on the parent, and its direct children become flexible items. It suits menus, toolbars and the inside of a card.", "Flexbox জিনিসগুলোকে একটি দিকে সাজায়, পাশাপাশি অথবা ওপর-নিচে। বাইরের Element-এ `display: flex` লিখলে তার সরাসরি ভেতরের Element-গুলো নমনীয় হয়ে যায়। মেনু, বোতামের সারি ও কার্ডের ভেতরের অংশ সাজাতে এটি মানানসই।"],
    },
    {
      q: ["What is the difference between `justify-content` and `align-items`?", "`justify-content` ও `align-items`-এর মধ্যে পার্থক্য কী?"],
      a: ["`justify-content` spaces the items along the main direction, and `align-items` lines them up across it. In a row, the first works from side to side and the second from top to bottom. If an alignment seems to do nothing, I check `flex-direction` first.", "`justify-content` সাজানোর দিক বরাবর জায়গা ভাগ করে, আর `align-items` তার আড়াআড়ি দিকে জিনিসগুলো মেলায়। পাশাপাশি সাজালে প্রথমটি কাজ করে পাশাপাশি, দ্বিতীয়টি ওপর-নিচে। কোনোটি কাজ করছে না মনে হলে আমি আগে `flex-direction` দেখি।"],
    },
  ],
  "css-grid": [
    {
      q: ["What is CSS Grid?", "CSS Grid কী?"],
      a: ["Grid arranges items in rows and columns at the same time. The parent defines the columns, for example `grid-template-columns: repeat(3, 1fr)` for three equal ones, and the children fill them in order. With `grid-column: span 2`, one item can be two columns wide.", "Grid একই সঙ্গে সারি ও কলামে জিনিস সাজায়। বাইরের Element কলাম ঠিক করে, যেমন সমান তিনটির জন্য `grid-template-columns: repeat(3, 1fr)`, আর ভেতরের Element-গুলো ক্রম অনুসারে বসে। `grid-column: span 2` দিলে একটি জিনিস দুই কলাম চওড়া হয়।"],
    },
    {
      q: ["A wide table in a grid pushes the whole page sideways on a phone. How do you fix it?", "Grid-এর ভেতরের চওড়া টেবিল ফোনে পুরো পৃষ্ঠাকে পাশে ঠেলে দিচ্ছে। কীভাবে ঠিক করবেন?"],
      a: ["By default, a grid item doesn't shrink below the width of its content, so the table stretches the grid. I give the item `min-width: 0`. Then I put the table in a box with `overflow-x: auto`, so that only the table scrolls and not the page.", "সাধারণ নিয়মে Grid-এর কোনো অংশ তার ভেতরের জিনিসের চেয়ে সরু হয় না, তাই টেবিলটি Grid-কে বড় করে ফেলে। আমি ওই অংশে `min-width: 0` দিই। এরপর টেবিলটিকে `overflow-x: auto` দেওয়া একটি বাক্সে রাখি, যাতে পৃষ্ঠা নয়, শুধু টেবিলটি পাশে সরে।"],
    },
  ],
  "mobile-first-media-queries": [
    {
      q: ["What does mobile-first mean?", "Mobile-First মানে কী?"],
      a: ["I write the phone layout first, outside any media query. Then I add changes for larger screens with `min-width`, for example two columns from 64rem. That keeps the CSS simple, because a phone layout is usually just one column.", "আগে ফোনের বিন্যাস লিখি, কোনো Media Query ছাড়াই। এরপর `min-width` দিয়ে বড় পর্দার জন্য পরিবর্তন যোগ করি, যেমন 64rem থেকে দুটি কলাম। ফোনের বিন্যাস সাধারণত এক কলামের হয়, তাই CSS সহজ থাকে।"],
    },
    {
      q: ["Why is it a bad idea to hide content on phones with `display: none`?", "ফোনে `display: none` দিয়ে তথ্য লুকিয়ে ফেলা ভালো নয় কেন?"],
      a: ["People on a phone need the same information as everyone else, for example the delivery cost. Many customers use only a phone, so they would never see it. I rearrange the content, for example one part below the other, but I don't remove it.", "ফোন ব্যবহারকারীরও অন্য সবার মতো একই তথ্য দরকার, যেমন পণ্য পৌঁছানোর খরচ। অনেক ক্রেতা শুধু ফোনই ব্যবহার করেন, তাঁরা এটি কখনো দেখতেই পেতেন না। আমি তথ্য বাদ না দিয়ে নতুন করে সাজাই, যেমন একটির নিচে আরেকটি।"],
    },
  ],
  "pseudo-classes-and-elements": [
    {
      q: ["What is the difference between a pseudo-class and a pseudo-element?", "Pseudo-class ও Pseudo-element-এর মধ্যে পার্থক্য কী?"],
      a: ["A pseudo-class has one colon and selects an element in a certain state or position, such as `:hover` or `:last-child`. A pseudo-element has two colons and styles a part of an element or adds a decorative part, such as `::before`.", "Pseudo-class একটি কোলন দিয়ে লেখা হয় এবং বিশেষ অবস্থা বা অবস্থানে থাকা Element বেছে নেয়, যেমন `:hover` বা `:last-child`। Pseudo-element দুটি কোলন দিয়ে লেখা হয়। এটি Element-এর একটি অংশ সাজায় বা সাজসজ্জার জন্য নতুন অংশ যোগ করে, যেমন `::before`।"],
    },
    {
      q: ["Is it enough to style a button only with `:hover`?", "বোতামে শুধু `:hover`-এর নিয়ম দিলেই কি যথেষ্ট?"],
      a: ["No, because `:hover` is made for a mouse. Someone who uses the keyboard needs `:focus-visible` to see which button is selected. I also style `:active` for the moment of pressing and `:disabled` for a button that can't be used.", "না, কারণ `:hover` মূলত মাউসের জন্য। যিনি কিবোর্ড ব্যবহার করেন, কোন বোতামটি বাছাই করা আছে তা দেখতে তাঁর `:focus-visible` দরকার। চাপ দেওয়ার মুহূর্তের জন্য `:active` এবং ব্যবহার করা যাবে না এমন বোতামের জন্য `:disabled`-ও সাজাই।"],
    },
  ],
  "transitions-and-animations": [
    {
      q: ["What is the difference between a transition and an animation?", "Transition ও Animation-এর মধ্যে পার্থক্য কী?"],
      a: ["A transition smooths the change between two states, for example when the mouse moves over a button. An animation runs by itself and follows the steps in `@keyframes`. For a simple hover effect I use a transition, for new data that lights up an animation.", "Transition দুটি অবস্থার মাঝের পরিবর্তন মসৃণ করে, যেমন বোতামের ওপর মাউস নিলে। Animation নিজে থেকেই চলে এবং `@keyframes`-এ লেখা ধাপগুলো অনুসরণ করে। মাউস নেওয়ার সাধারণ প্রভাবে আমি Transition ব্যবহার করি, আর নতুন তথ্য এসে জ্বলে উঠলে Animation।"],
    },
    {
      q: ["What happens if `@keyframes` has a `from` step but no `to` step?", "`@keyframes`-এ `from` ধাপ আছে কিন্তু `to` ধাপ নেই, তাহলে কী হয়?"],
      a: ["The browser uses the element's normal style as the last step. If `from` sets a bright background, the row lights up and then fades back to its usual color. I don't have to repeat that color, so it also works in dark mode.", "ব্রাউজার তখন Element-টির স্বাভাবিক চেহারাকেই শেষ ধাপ ধরে নেয়। `from`-এ উজ্জ্বল পটভূমি দিলে সারিটি জ্বলে উঠে ধীরে ধীরে নিজের রঙে ফিরে যায়। রংটি আবার লিখতে হয় না, তাই Dark Mode-এও এটি ঠিকমতো চলে।"],
    },
  ],
  "dark-mode": [
    {
      q: ["How do you add a dark mode to a website?", "একটি ওয়েবসাইটে Dark Mode কীভাবে যোগ করবেন?"],
      a: ["I keep all colors in CSS variables. Inside `@media (prefers-color-scheme: dark)` I give these variables new values. The buttons, cards and tables then change by themselves, because their rules only use the variables.", "সব রং আমি CSS Variable-এ রাখি। `@media (prefers-color-scheme: dark)`-এর ভেতরে সেই Variable-গুলোর নতুন মান দিই। বোতাম, কার্ড ও টেবিলের নিয়মে শুধু Variable ব্যবহার করা থাকে, তাই সেগুলো নিজে থেকেই বদলে যায়।"],
    },
    {
      q: ["Why isn't it enough to swap black and white for a dark mode?", "Dark Mode-এর জন্য শুধু সাদা ও কালো অদলবদল করলেই যথেষ্ট নয় কেন?"],
      a: ["The other colors matter too, and some that are clear on white are too dim on a dark background. So I check the contrast in both themes. Normal text needs a ratio of at least 4.5 to 1, which the browser's developer tools show.", "অন্য রংগুলোর কথাও ভাবতে হয়। সাদা পটভূমিতে স্পষ্ট কিছু রং গাঢ় পটভূমিতে অস্পষ্ট দেখায়। তাই দুই থিমেই লেখা ও পটভূমির রঙের পার্থক্য যাচাই করি। সাধারণ লেখার জন্য অনুপাতটি অন্তত ৪.৫:১ হওয়া দরকার, যা ব্রাউজারের ডেভেলপার টুলে দেখা যায়।"],
    },
  ],
  "stacking-contexts": [
    {
      q: ["What is a stacking context?", "Stacking Context কী?"],
      a: ["It is a group of elements that are sorted among themselves. Inside it, `z-index` decides which part is on top, but from outside the whole group counts as one layer. That is why a child with a very high `z-index` can still lie below another element. A positioned parent with a `z-index`, `opacity` or `transform` often creates one.", "এটি এমন একটি দল, যার ভেতরের Element-গুলোকে নিজেদের মধ্যেই ওপর-নিচে সাজানো হয়। ভেতরে কে ওপরে থাকবে তা ঠিক করে `z-index`, কিন্তু বাইরে থেকে পুরো দলটি একটিই স্তর। তাই ভেতরের Element-এ খুব বড় `z-index` থাকলেও সেটি অন্য কিছুর নিচে পড়তে পারে। `z-index` দেওয়া Positioned Parent, `opacity` বা `transform` থেকে প্রায়ই এমন দল তৈরি হয়।"],
    },
    {
      q: ["A menu stays behind a photo although you raised its `z-index`. What do you do?", "`z-index` বাড়ানোর পরও একটি মেনু ছবির পেছনেই থেকে যাচ্ছে। কী করবেন?"],
      a: ["I don't raise the number again. I go up from the menu, parent by parent, and look for the one that creates a stacking context, for example with `transform`. Then I set the `z-index` on that parent, or I give the photo's card `isolation: isolate`. If the menu is a popover, the problem disappears, because the browser shows it above everything.", "সংখ্যাটি আর বাড়াই না। মেনু থেকে এক ধাপ করে বাইরের দিকে যাই, আর খুঁজি কোন Element Stacking Context তৈরি করছে, যেমন `transform` দিয়ে। তারপর `z-index` দিই সেই Element-এ, অথবা ছবির কার্ডে দিই `isolation: isolate`। মেনুটি Popover হলে সমস্যাই থাকে না, কারণ ব্রাউজার সেটিকে সবকিছুর ওপরে দেখায়।"],
    },
  ],
  "container-queries": [
    {
      q: ["When do you use a container query, and when a media query?", "কখন Container Query আর কখন Media Query ব্যবহার করবেন?"],
      a: ["I use a media query for the layout of the whole page, for example one column on a phone and two on a large screen. For a component that appears in several places, I use a container query, because it asks for the room the component really has. Media queries also know things that a container doesn't, such as dark mode.", "পুরো পৃষ্ঠার বিন্যাসের জন্য Media Query ব্যবহার করি, যেমন ফোনে একটি কলাম আর বড় পর্দায় দুটি। যে অংশ কয়েক জায়গায় ব্যবহার হয়, তার জন্য Container Query, কারণ সেটি দেখে অংশটি আসলে কতটা জায়গা পেয়েছে। তা ছাড়া Media Query এমন কিছু জানতে পারে, যা Container জানে না, যেমন Dark Mode।"],
    },
    {
      q: ["You add `container-type: inline-size` to a box in a Flexbox row, and its width becomes 0. Why?", "Flexbox-এর সারিতে থাকা একটি বাক্সে `container-type: inline-size` দিতেই তার প্রস্থ শূন্য হয়ে গেল। কেন?"],
      a: ["A container must not get its width from its content. Otherwise, the rules inside could change the width, and the width could change the rules again, in an endless circle. In a row, a box normally takes its width from its content, so nothing is left. I give the box a width from outside, for example with `flex: 1`.", "Container তার ভেতরের জিনিস থেকে নিজের প্রস্থ নিতে পারে না। নিতে পারলে ভেতরের নিয়ম প্রস্থ বদলাত, প্রস্থ আবার নিয়ম বদলাত, আর তা কখনো শেষ হতো না। সারিতে একটি বাক্স সাধারণত ভেতরের জিনিস থেকেই প্রস্থ পায়, তাই এখানে কিছুই থাকে না। আমি বাইরে থেকে প্রস্থ ঠিক করে দিই, যেমন `flex: 1` দিয়ে।"],
    },
  ],
  "cascade-layers": [
    {
      q: ["Which problem do cascade layers solve?", "Cascade Layer কোন সমস্যার সমাধান করে?"],
      a: ["Without them, the more specific selector wins, so people write longer and longer selectors or `!important`. With layers, I name the order once, for example `@layer library, shop`. Then every rule of the shop beats every rule of the library, even with a short selector. Inside one layer, the usual rules still apply.", "এটি না থাকলে বেশি নির্দিষ্ট Selector জিতে যায়, তাই মানুষ দিন দিন লম্বা Selector বা `!important` লেখেন। স্তর থাকলে আমি একবার ক্রম ঠিক করে দিই, যেমন `@layer library, shop`। তখন Selector ছোট হলেও দোকানের সব নিয়ম লাইব্রেরির সব নিয়মকে হারায়। একই স্তরের ভেতরে অবশ্য আগের নিয়মই চলে।"],
    },
    {
      q: ["What is the difference between `revert-layer` and `unset`?", "`revert-layer` ও `unset`-এর মধ্যে পার্থক্য কী?"],
      a: ["`unset` forgets all rules for the property. The value then comes from the parent, or it is the first value that CSS defines. `revert-layer` forgets only the rules of the current layer, so a value from an earlier layer returns. In a shop, I use it where a library should keep its own look.", "`unset` ওই Property-র সব নিয়ম ভুলে যায়। তখন মান আসে উত্তরাধিকার সূত্রে, অথবা CSS-এর নির্ধারিত প্রাথমিক মানটি বসে। `revert-layer` ভুলে যায় শুধু বর্তমান স্তরের নিয়ম, তাই আগের স্তরের মান ফিরে আসে। দোকানের যে অংশে লাইব্রেরির নিজের চেহারা রাখতে চাই, সেখানে আমি এটি ব্যবহার করি।"],
    },
  ],
  "has-and-nesting": [
    {
      q: ["Why is `:has()` called the parent selector, and what else can it do?", "`:has()`-কে Parent Selector বলা হয় কেন, আর এটি আর কী করতে পারে?"],
      a: ["Because it can choose a parent by what is inside it, for example `label:has(:checked)`. Before, CSS could only go from the parent to the child, and I needed JavaScript for this. It can also look at what follows: `h2:has(+ p)` is a heading directly before a paragraph. And `form:has(:invalid)` reacts to a wrong field.", "কারণ ভেতরে কী আছে তা দেখে এটি বাইরের Element-কে বেছে নিতে পারে, যেমন `label:has(:checked)`। আগে CSS শুধু বাইরে থেকে ভেতরের দিকে যেতে পারত, এ কাজে JavaScript লাগত। এটি পরে কী আছে তা-ও দেখতে পারে: `h2:has(+ p)` মানে ঠিক অনুচ্ছেদের আগের শিরোনাম। আর `form:has(:invalid)` দিয়ে ভুল ঘর থাকা ফর্ম ধরা যায়।"],
    },
    {
      q: ["What do you have to watch out for with CSS nesting?", "CSS Nesting ব্যবহারে কোন বিষয়গুলো খেয়াল রাখতে হয়?"],
      a: ["For the same element I must write `&`, as in `&:hover`. Without it, the rule means something inside. Names can't be glued together as in Sass. I also stay at one or two levels, because each level makes the selector more specific and ties it to the structure of the HTML.", "একই Element বোঝাতে `&` লিখতেই হয়, যেমন `&:hover`। না লিখলে নিয়মটি ভেতরের কোনো কিছু বোঝায়। Sass-এর মতো নাম জোড়া দেওয়া যায় না। আমি এক বা দুই ধাপের বেশি ভেতরে যাই না, কারণ প্রতি ধাপে Selector আরও নির্দিষ্ট হয় এবং HTML-এর কাঠামোর সঙ্গে বাঁধা পড়ে।"],
    },
  ],
  subgrid: [
    {
      q: ["What is subgrid good for?", "Subgrid কী কাজে লাগে?"],
      a: ["It lines up parts that are inside different elements. In a product grid, each card is a box of its own, so titles of different length push the prices to different heights. With `grid-template-rows: subgrid`, the cards share the rows of the outer Grid. The tallest title then sets the height for its whole row.", "আলাদা আলাদা Element-এর ভেতরের অংশগুলোকে এটি এক রেখায় আনে। পণ্যের তালিকায় প্রতিটি কার্ড আলাদা বাক্স, তাই শিরোনাম ছোট-বড় হলে দামগুলো ওপরে-নিচে সরে যায়। `grid-template-rows: subgrid` দিলে কার্ডগুলো বাইরের Grid-এর সারি ভাগ করে নেয়। তখন সবচেয়ে উঁচু শিরোনামটিই পুরো সারির উচ্চতা ঠিক করে।"],
    },
    {
      q: ["You could give all titles a fixed height instead. Why is subgrid better?", "সব শিরোনামে নির্দিষ্ট উচ্চতা দিলেও তো চলত। Subgrid তার চেয়ে ভালো কেন?"],
      a: ["A fixed height is a guess. A longer title, a translation into Bangla or larger letters in the browser would run over it, and short titles would leave an empty space. With subgrid, the browser measures the real content. If all titles in a row are short, the row is low.", "নির্দিষ্ট উচ্চতা আসলে একটি অনুমান। শিরোনাম আরও লম্বা হলে, বাংলায় অনুবাদ করলে বা ব্রাউজারে বড় অক্ষর বেছে নিলে লেখা বাইরে বেরিয়ে যেত। আবার ছোট শিরোনামের নিচে ফাঁকা জায়গা পড়ে থাকত। Subgrid-এ ব্রাউজার আসল লেখাটি মেপে নেয়। একটি সারির সব শিরোনাম ছোট হলে সারিটিও নিচু থাকে।"],
    },
  ],
};
