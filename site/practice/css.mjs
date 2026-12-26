export default {
  selectors: [
    {
      q: ['Which selector picks every element with `class="card"`?', '`class="card"` আছে এমন সব Element কোন Selector দিয়ে ধরা যায়?'],
      a: ["`.card`", "`#card`", "`card`"],
      why: ["A dot stands for a class, `#` for an id, and a bare word for an element.", "ডট দিয়ে Class, `#` দিয়ে id, আর শুধু শব্দ দিয়ে Element বোঝায়।"],
    },
    {
      q: ["Which links does `.panel > a` pick?", "`.panel > a` কোন লিংকগুলো বেছে নেয়?"],
      a: [["Only links directly inside `.panel`", "শুধু সরাসরি `.panel`-এর ভেতরে থাকা লিংক"], ["All links anywhere inside `.panel`", "`.panel`-এর ভেতরের যেকোনো লিংক"], ["Only the first link after `.panel`", "`.panel`-এর পরের প্রথম লিংকটি"]],
      why: ["`>` means a direct child. A space, as in `.panel a`, picks links at any depth.", "`>` মানে সরাসরি ভেতরের Element। `.panel a`-এর মতো শুধু ফাঁকা জায়গা দিলে যত ভেতরেই থাকুক, সব লিংক ধরা পড়ে।"],
    },
    {
      q: ["Why is `main div ul li div h2` a poor selector?", "`main div ul li div h2` ভালো Selector নয় কেন?"],
      a: [["It stops working when one of these wrappers is removed", "মাঝের একটি Element বাদ দিলেই এটি আর কাজ করে না"], ["CSS allows only three element names in one selector", "একটি Selector-এ সর্বোচ্চ তিনটি Element-এর নাম লেখা যায়"], ["It picks only the first heading and skips all the others", "এটি শুধু প্রথম শিরোনামটি ধরে, বাকিগুলো বাদ দেয়"]],
      why: ["It copies the structure of the HTML. Give the element a class and select that.", "এটি HTML-এর কাঠামো হুবহু নকল করে। তার বদলে Element-টিকে একটি Class দিন এবং সেটি ধরে নিয়ম লিখুন।"],
    },
  ],
  "modern-reset": [
    {
      q: ["Which line should you never put in a reset?", "Reset-এ কোন লাইনটি কখনো রাখা উচিত নয়?"],
      a: ["`:focus { outline: none; }`", "`* { box-sizing: border-box; }`", "`img { max-width: 100%; }`"],
      why: ["Without the outline, people who use a keyboard can't see where they are.", "Outline না থাকলে কিবোর্ড ব্যবহারকারীরা বুঝতে পারেন না, তাঁরা কোথায় আছেন।"],
    },
    {
      q: ["A large photo sticks out of its card. Which line fixes this?", "বড় একটি ছবি কার্ডের বাইরে বেরিয়ে যাচ্ছে। কোন লাইনটি এটি ঠিক করে?"],
      a: ["`max-width: 100%`", "`display: block`", "`outline: none`"],
      why: ["The photo can then never be wider than the box it sits in.", "তখন ছবিটি তার বাইরের বাক্সের চেয়ে বেশি চওড়া হতে পারে না।"],
    },
    {
      q: ["Why does the reset load before your other CSS files?", "অন্য CSS ফাইলগুলোর আগে Reset লোড করা হয় কেন?"],
      a: [["So that your own styles start from the same point in every browser", "যাতে সব ব্রাউজারে আপনার নিয়মগুলো একই জায়গা থেকে শুরু হয়"], ["So that your own styles can't change anything in the reset later", "যাতে আপনার নিয়মগুলো পরে Reset-এর কিছু বদলাতে না পারে"], ["So that the browser skips the CSS files that come after the reset", "যাতে ব্রাউজার Reset-এর পরের CSS ফাইলগুলো বাদ দেয়"]],
      why: ["Browsers have different default styles. The reset evens them out, and your rules then build on that.", "একেক ব্রাউজারের নিজস্ব সাজসজ্জা একেক রকম। Reset সেগুলো সমান করে, আর আপনার নিয়ম তার ওপর গড়ে ওঠে।"],
    },
  ],
  "box-model": [
    {
      q: ["A box has `width: 200px`, `padding: 20px` and a `5px` border. How wide is it by default?", "একটি বাক্সে `width: 200px`, `padding: 20px` ও `5px` Border আছে। সাধারণভাবে এটি কত চওড়া হবে?"],
      a: ["250px", "200px", "225px"],
      why: ["Padding and border are added on both sides: 200 + 40 + 10. With `box-sizing: border-box`, it stays 200px.", "Padding ও Border দুই পাশেই যোগ হয়: ২০০ + ৪০ + ১০। `box-sizing: border-box` দিলে ২০০px-ই থাকে।"],
    },
    {
      q: ["The text in a box touches its border. What do you change?", "একটি বাক্সের লেখা তার Border-এ লেগে আছে। কী বদলাবেন?"],
      a: ["`padding`", "`margin`", "`gap`"],
      why: ["Padding is the space between the content and the border. Margin is outside the border.", "Content ও Border-এর মাঝের ফাঁকা জায়গা হলো Padding। Margin থাকে Border-এর বাইরে।"],
    },
    {
      q: ["What does `box-sizing: border-box` change?", "`box-sizing: border-box` দিলে কী বদলায়?"],
      a: [["`width` then includes padding and border", "`width`-এর মধ্যে তখন Padding ও Border ধরা হয়"], ["`width` then includes the margin as well", "`width`-এর মধ্যে তখন Margin-ও ধরা হয়"], ["`width` then sets only the content", "`width` তখন শুধু Content-এর মাপ ঠিক করে"]],
      why: ["The box stays as wide as you asked for. The margin is never part of `width`.", "বাক্সটি তখন আপনার চাওয়া মাপেই থাকে। Margin কখনো `width`-এর অংশ নয়।"],
    },
  ],
  "specificity-and-cascade": [
    {
      q: ["Two rules set the color of the same button: `#order` and `.button.large`. Which one wins?", "একই বোতামের রং দুটি নিয়মে দেওয়া আছে: `#order` ও `.button.large`। কোনটি জিতবে?"],
      a: ["`#order`", "`.button.large`", ["The one written later", "যেটি পরে লেখা"]],
      why: ["An id beats any number of classes. The order counts only when both are equally specific.", "যত Class-ই থাকুক, id তার চেয়ে শক্তিশালী। দুটির শক্তি সমান হলে তবেই ক্রম দেখা হয়।"],
    },
    {
      q: ["`.button` is in the layer `components`, `#pay` is in the earlier layer `base`. Both set the color of the same button. Which rule wins?", "`.button` আছে `components` স্তরে, আর `#pay` আছে তার আগের স্তর `base`-এ। দুটিই একই বোতামের রং ঠিক করে। কোন নিয়মটি জেতে?"],
      a: [["`.button`, because its layer comes later", "`.button`, কারণ এর স্তরটি পরে আসে"], ["`#pay`, because an id beats a class", "`#pay`, কারণ id একটি Class-কে হারায়"], ["Neither, they cancel each other out", "কোনোটিই নয়, একটি অন্যটিকে বাতিল করে"]],
      why: ["The browser compares the layers first. It looks at the selectors only when the layer is the same.", "ব্রাউজার আগে স্তর মিলিয়ে দেখে। স্তর একই হলে তবেই Selector কতটা নির্দিষ্ট, তা দেখে।"],
    },
    {
      q: ["Your rule has no effect, because another one wins. What do you do first?", "আপনার নিয়মটি কাজ করছে না, কারণ আরেকটি নিয়ম জিতছে। প্রথমে কী করবেন?"],
      a: [["Look in the developer tools to see why it loses", "ডেভেলপার টুলে দেখবেন নিয়মটি কেন হারছে"], ["Add `!important`, so that it always wins", "`!important` দেবেন, যাতে এটি সব সময় জেতে"], ["Repeat the declaration, so that it counts twice", "একই Declaration দুবার লিখবেন, যাতে জোর বাড়ে"]],
      why: ["The tools show the losing rules crossed out. `!important` only makes the next change harder.", "সেখানে হেরে যাওয়া নিয়মগুলো কাটা দাগসহ দেখা যায়। `!important` দিলে পরের বদলটি আরও কঠিন হয়।"],
    },
  ],
  units: [
    {
      q: ["Which unit lets text grow with the reader's own font size setting?", "পাঠকের নিজের অক্ষরের মাপের সেটিং অনুযায়ী লেখা বড় হয় কোন একক দিলে?"],
      a: ["`rem`", "`px`", "`vw`"],
      why: ["`rem` is measured from the page's base font size, which follows that setting.", "`rem` মাপা হয় পৃষ্ঠার মূল অক্ষরের মাপ থেকে, যা ওই সেটিং মেনে চলে।"],
    },
    {
      q: ["A box has `width: min(100% - 2rem, 72rem)`. What happens on a very large monitor?", "একটি বাক্সে `width: min(100% - 2rem, 72rem)` আছে। খুব বড় মনিটরে কী হবে?"],
      a: [["It stops growing at 72rem", "72rem-এ গিয়ে আর বাড়বে না"], ["It fills the whole screen", "পুরো পর্দা জুড়ে থাকবে"], ["It shrinks to 2rem", "ছোট হয়ে 2rem হয়ে যাবে"]],
      why: ["`min()` uses the smaller of the two values, and on a large screen that is 72rem.", "`min()` দুটি মানের মধ্যে ছোটটি নেয়। বড় পর্দায় সেটি 72rem।"],
    },
    {
      q: ["What is the difference between `em` and `rem`?", "`em` ও `rem`-এর পার্থক্য কী?"],
      a: [["`em` follows the element's font size, `rem` the page's", "`em` মাপা হয় Element-এর অক্ষরের মাপ থেকে, `rem` পৃষ্ঠার"], ["`rem` follows the element's font size, `em` the page's", "`rem` মাপা হয় Element-এর অক্ষরের মাপ থেকে, `em` পৃষ্ঠার"], ["`em` is a fixed size, `rem` a share of the screen width", "`em` একটি নির্দিষ্ট মাপ, `rem` পর্দার প্রস্থের একটি অংশ"]],
      why: ["So `em` suits things that grow with their own text, and `rem` suits text and spacing on the whole page.", "তাই নিজের লেখার সঙ্গে যা বড়-ছোট হবে, তার জন্য `em` মানায়। পুরো পৃষ্ঠার লেখা ও ফাঁকা জায়গার জন্য মানায় `rem`।"],
    },
  ],
  typography: [
    {
      q: ["Bangla letters touch the line above. What do you change?", "বাংলা অক্ষর ওপরের লাইনে গিয়ে লাগছে। কী বদলাবেন?"],
      a: ["`line-height`", "`font-weight`", "`max-width`"],
      why: ["Bangla has marks above and below the letters. About `1.8` gives them enough room.", "বাংলা অক্ষরের ওপরে ও নিচে চিহ্ন থাকে। `1.8`-এর মতো দিলে যথেষ্ট জায়গা পাওয়া যায়।"],
    },
    {
      q: ["A title has `font-size: clamp(1rem, 4vw, 2rem)`. How large can it get on a huge screen?", "একটি শিরোনামে `font-size: clamp(1rem, 4vw, 2rem)` আছে। বিশাল পর্দায় এটি সর্বোচ্চ কত বড় হবে?"],
      a: ["`2rem`", "`4vw`", "`1rem`"],
      why: ["`clamp()` takes a minimum, a preferred size and a maximum. The last value is the limit.", "`clamp()` নেয় সর্বনিম্ন, পছন্দের ও সর্বোচ্চ মান। শেষ মানটিই ওপরের সীমা।"],
    },
    {
      q: ["Why does a `font-family` list end with `sans-serif`?", "`font-family`-এর তালিকার শেষে `sans-serif` লেখা হয় কেন?"],
      a: [["So that every device has a font to fall back on", "যাতে সব যন্ত্রেই একটি বিকল্প ফন্ট থাকে"], ["So that the browser downloads the missing fonts", "যাতে ব্রাউজার না থাকা ফন্টগুলো নামিয়ে নেয়"], ["So that all the fonts in the list are mixed", "যাতে তালিকার সব ফন্ট একসঙ্গে মিশে যায়"]],
      why: ["It is a general name, and every device has some font for it.", "এটি একটি সাধারণ নাম, যার জন্য প্রতিটি যন্ত্রেই কোনো না কোনো ফন্ট থাকে।"],
    },
  ],
  positioning: [
    {
      q: ["A badge with `position: absolute` should sit in the corner of its card. What does the card need?", "`position: absolute` দেওয়া একটি ব্যাজ কার্ডের কোনায় বসাতে চান। কার্ডে কী লাগবে?"],
      a: ["`position: relative`", "`position: static`", "`display: block`"],
      why: ["An absolute element is placed from its nearest positioned parent. `static` doesn't count as positioned.", "Absolute Element বসে সবচেয়ে কাছের Positioned Parent থেকে মেপে। `static` তার মধ্যে পড়ে না।"],
    },
    {
      q: ["A menu should scroll with the page and then stay at the top edge. What do you write?", "মেনুটি পৃষ্ঠার সঙ্গে সরবে, তারপর ওপরের কিনারায় গিয়ে আটকে থাকবে। কী লিখবেন?"],
      a: ["`position: sticky; top: 0`", "`position: absolute; top: 0`", "`position: relative; top: 0`"],
      why: ["`sticky` scrolls normally until it reaches the edge you name, here `top: 0`.", "`sticky` স্বাভাবিকভাবে সরতে থাকে, তারপর আপনার বলে দেওয়া কিনারায় আটকে যায়। এখানে সেটি `top: 0`।"],
    },
    {
      q: ["What is the difference between `fixed` and `absolute`?", "`fixed` ও `absolute`-এর পার্থক্য কী?"],
      a: [["`fixed` stays on the screen, `absolute` scrolls with the page", "`fixed` পর্দায় একই জায়গায় থাকে, `absolute` পৃষ্ঠার সঙ্গে সরে"], ["`absolute` stays on the screen, `fixed` scrolls with the page", "`absolute` পর্দায় একই জায়গায় থাকে, `fixed` পৃষ্ঠার সঙ্গে সরে"], ["`fixed` keeps its place in the flow, `absolute` leaves it", "`fixed` স্বাভাবিক ক্রমেই থাকে, `absolute` বেরিয়ে যায়"]],
      why: ["`fixed` is placed from the screen, `absolute` from its nearest positioned parent.", "`fixed` বসে পর্দা থেকে মেপে, আর `absolute` বসে সবচেয়ে কাছের অবস্থান-নির্ধারিত বাইরের Element থেকে মেপে।"],
    },
  ],
  "css-variables": [
    {
      q: ["How do you use the variable `--color-primary`?", "`--color-primary` Variable-টি কীভাবে ব্যবহার করবেন?"],
      a: ["`color: var(--color-primary)`", "`color: --color-primary`", "`color: $color-primary`"],
      why: ["`var()` reads the value of a custom property.", "Custom Property-র মান পড়তে `var()` লাগে।"],
    },
    {
      q: ["`:root` sets `--accent: blue`, and `.sale` sets `--accent: red`. Which color does `var(--accent)` give inside `.sale`?", "`:root`-এ আছে `--accent: blue`, আর `.sale`-এ `--accent: red`। `.sale`-এর ভেতরে `var(--accent)` কোন রং দেবে?"],
      a: [["Red", "লাল"], ["Blue", "নীল"], ["Purple", "বেগুনি"]],
      why: ["Variables inherit. A new value on one part of the page applies to everything inside that part.", "Variable উত্তরাধিকার সূত্রে আসে। পৃষ্ঠার একটি অংশে নতুন মান দিলে তা ওই অংশের ভেতরের সবকিছুতে কাজ করে।"],
    },
    {
      q: ["Why is `--color-sale` a better name than `--red`?", "`--red`-এর চেয়ে `--color-sale` নামটি ভালো কেন?"],
      a: [["It is still right when the color changes", "রং বদলালেও নামটি ঠিক থাকে"], ["The browser finds longer names faster", "লম্বা নাম ব্রাউজার তাড়াতাড়ি খুঁজে পায়"], ["Names of colors aren't allowed here", "এখানে রঙের নাম লেখা নিষেধ"]],
      why: ["Name a variable by its job. If `--red` later becomes orange, the name is wrong everywhere.", "কাজ অনুযায়ী নাম দিন। `--red` পরে কমলা হয়ে গেলে নামটি সব জায়গায় ভুল হয়ে যায়।"],
    },
  ],
  flexbox: [
    {
      q: ["With `flex-direction: column`, which property moves items up and down?", "`flex-direction: column` দেওয়া থাকলে কোনটি দিয়ে ওপর-নিচে সরানো যায়?"],
      a: ["`justify-content`", "`align-items`", "`flex-wrap`"],
      why: ["`justify-content` always follows the direction. In a column, that is from top to bottom.", "`justify-content` সব সময় মূল দিক ধরে কাজ করে। Column-এ সেটি ওপর থেকে নিচে।"],
    },
    {
      q: ["The shop name should sit on the left and the menu on the right. What do you add to the parent with `display: flex`?", "দোকানের নাম থাকবে বাঁয়ে, মেনু ডানে। `display: flex` দেওয়া বাইরের Element-এ কী যোগ করবেন?"],
      a: ["`justify-content: space-between`", "`align-items: center`", "`flex-direction: column`"],
      why: ["`space-between` puts the free space between the items and pushes them to the two ends.", "`space-between` খালি জায়গাটুকু জিনিসগুলোর মাঝখানে রাখে, তাই সেগুলো দুই প্রান্তে চলে যায়।"],
    },
    {
      q: ["You put `display: flex` on a `<ul>`. Which elements become flexible items?", "একটি `<ul>`-এ `display: flex` দিলেন। কোন Element-গুলো নমনীয় হবে?"],
      a: [["The `<li>` elements directly inside it", "সরাসরি এর ভেতরের `<li>`-গুলো"], ["Every element at any depth inside it", "এর ভেতরে যত Element আছে, সব"], ["The `<ul>` itself and the lists next to it", "`<ul>` নিজে এবং তার পাশের তালিকাগুলো"]],
      why: ["Flexbox works only on the direct children. Links inside the `<li>` elements are not affected.", "Flexbox শুধু সরাসরি ভেতরের Element-গুলোর ওপর কাজ করে। `<li>`-এর ভেতরের লিংকে এর প্রভাব পড়ে না।"],
    },
  ],
  "css-grid": [
    {
      q: ["What does `grid-template-columns: 2fr 1fr` make?", "`grid-template-columns: 2fr 1fr` লিখলে কী তৈরি হয়?"],
      a: [["Two columns, the first twice as wide", "দুটি কলাম, প্রথমটি দ্বিগুণ চওড়া"], ["Two rows and one column", "দুটি সারি ও একটি কলাম"], ["Three equal columns", "সমান তিনটি কলাম"]],
      why: ["`fr` is a share of the free space: here two shares and one share.", "`fr` মানে খালি জায়গার একটি ভাগ। এখানে প্রথমটি পায় দুই ভাগ, পরেরটি এক ভাগ।"],
    },
    {
      q: ["A product list uses `repeat(auto-fill, minmax(15rem, 1fr))`. What happens when the screen gets wider?", "পণ্যের তালিকায় `repeat(auto-fill, minmax(15rem, 1fr))` আছে। পর্দা চওড়া হলে কী হয়?"],
      a: [["A new column appears as soon as it fits", "জায়গা হলেই নতুন একটি কলাম যোগ হয়"], ["The number of columns always stays the same", "কলামের সংখ্যা সব সময় একই থাকে"], ["Every column stays exactly 15rem wide", "প্রতিটি কলাম ঠিক 15rem চওড়াই থাকে"]],
      why: ["`auto-fill` makes as many columns as fit. `1fr` lets each one grow beyond 15rem.", "যতগুলোর জায়গা হয়, `auto-fill` ততগুলো কলাম তৈরি করে। আর `1fr` থাকায় প্রতিটি 15rem-এর চেয়ে চওড়া হতে পারে।"],
    },
    {
      q: ["When do you choose Grid and not Flexbox?", "কখন Flexbox না নিয়ে Grid বেছে নেবেন?"],
      a: [["When rows and columns must line up", "যখন সারি ও কলাম দুটিই মেলাতে হবে"], ["When all the items sit in one row", "যখন সব জিনিস একটি সারিতে থাকবে"], ["When there must be space between items", "যখন জিনিসগুলোর মাঝে ফাঁকা জায়গা লাগবে"]],
      why: ["Flexbox works in one direction, Grid in rows and columns at once. `gap` works in both.", "Flexbox কাজ করে একটি দিকে, Grid একসঙ্গে সারি ও কলামে। `gap` দুটিতেই চলে।"],
    },
  ],
  "mobile-first-media-queries": [
    {
      q: ["In mobile-first CSS, where do the phone styles go?", "Mobile-First পদ্ধতিতে ফোনের Style কোথায় লেখা হয়?"],
      a: [["Outside any media query", "সব Media Query-র বাইরে"], ["In `@media (max-width: 480px)`", "`@media (max-width: 480px)`-এর ভেতরে"], ["In a second CSS file", "আলাদা একটি CSS ফাইলে"]],
      why: ["The simple phone layout comes first. `min-width` queries then add changes for larger screens.", "আগে লেখা হয় ফোনের সরল বিন্যাস। এরপর `min-width` দিয়ে বড় পর্দার বদলগুলো যোগ হয়।"],
    },
    {
      q: ["A rule for two columns is inside `@media (min-width: 64rem)`. Who sees two columns?", "দুই কলামের একটি নিয়ম আছে `@media (min-width: 64rem)`-এর ভেতরে। কারা দুটি কলাম দেখবেন?"],
      a: [["People with a screen of 64rem or wider", "যাঁদের পর্দা 64rem বা তার বেশি চওড়া"], ["People with a screen of 64rem or narrower", "যাঁদের পর্দা 64rem বা তার কম চওড়া"], ["Everyone, because the rule comes last", "সবাই, কারণ নিয়মটি সবার শেষে আছে"]],
      why: ["`min-width` is the smallest width at which the rules apply. Phones keep the simple layout.", "নিয়মগুলো কমপক্ষে কত চওড়া পর্দায় চলবে, `min-width` তা বলে দেয়। ফোনে সরল বিন্যাসটিই থাকে।"],
    },
    {
      q: ["How do you find a good breakpoint?", "ভালো একটি Breakpoint কীভাবে ঠিক করবেন?"],
      a: [["Where the content starts to look cramped or stretched", "যেখানে লেখা বা ছবি বেশি ঠাসা কিংবা বেশি ছড়ানো দেখায়"], ["At the exact screen width of the most popular phone", "সবচেয়ে জনপ্রিয় ফোনের পর্দা ঠিক যতটা চওড়া, সেখানে"], ["At equal steps of 100 pixels, from small to large", "ছোট থেকে বড়, প্রতি ১০০ পিক্সেল পরপর"]],
      why: ["Phone models change every year. Your content shows you where the layout has to change.", "ফোনের মডেল প্রতিবছর বদলায়। বিন্যাস কোথায় বদলাতে হবে, তা আপনার লেখা ও ছবি দেখেই বোঝা যায়।"],
    },
  ],
  "pseudo-classes-and-elements": [
    {
      q: ["Which one styles a button that was reached with the keyboard?", "কিবোর্ড দিয়ে পৌঁছানো বোতামের চেহারা বদলায় কোনটি?"],
      a: ["`:focus-visible`", "`:hover`", "`::before`"],
      why: ["`:focus-visible` applies when the reader needs to see the selected element, usually with the keyboard.", "নির্বাচিত Element-টি দেখানো দরকার হলে `:focus-visible` কার্যকর হয়, সাধারণত কিবোর্ড ব্যবহারের সময়।"],
    },
    {
      q: ["`.status::before` has a size, a background and `display: inline-block`, but no dot appears. What is missing?", "`.status::before`-এ মাপ, পটভূমির রং ও `display: inline-block` দেওয়া আছে, তবু গোল চিহ্নটি দেখা যায় না। কী বাদ পড়েছে?"],
      a: ['`content: ""`', "`position: absolute`", "`color: black`"],
      why: ["`::before` and `::after` appear only when they have a `content` value, even an empty one.", "`content` মান থাকলে তবেই `::before` ও `::after` দেখা যায়, সেটি ফাঁকা হলেও চলে।"],
    },
    {
      q: ['Why shouldn\'t you add the words "Sold out" with `content`?', '"Sold out" লেখাটি `content` দিয়ে যোগ করা উচিত নয় কেন?'],
      a: [["The browser's search can't find them", "ব্রাউজারের সার্চ দিয়ে এটি খুঁজে পাওয়া যায় না"], ["`content` can hold only a single letter", "`content`-এ শুধু একটি অক্ষর রাখা যায়"], ["They disappear when the page is reloaded", "পৃষ্ঠা আবার লোড করলে এটি মুছে যায়"]],
      why: ["The text can't be selected or translated with the page either. Keep real information in the HTML.", "এই লেখা কপি করা যায় না, পৃষ্ঠার সঙ্গে অনুবাদও হয় না। জরুরি তথ্য HTML-এই রাখুন।"],
    },
  ],
  "transitions-and-animations": [
    {
      q: ["Which properties move most smoothly?", "কোন Property বদলালে নড়াচড়া সবচেয়ে মসৃণ হয়?"],
      a: [["`transform` and `opacity`", "`transform` ও `opacity`"], ["`width` and `height`", "`width` ও `height`"], ["`top` and `left`", "`top` ও `left`"]],
      why: ["The browser can change these two without working out the layout again.", "এই দুটি বদলাতে ব্রাউজারকে নতুন করে বিন্যাস হিসাব করতে হয় না।"],
    },
    {
      q: ["A photo has `transition: transform 300ms`, and its `:hover` rule sets `transform: scale(1.1)`. What do you see when the mouse moves over it?", "একটি ছবিতে `transition: transform 300ms` আছে, আর এর `:hover` নিয়মে আছে `transform: scale(1.1)`। ছবিটির ওপর মাউস নিলে কী দেখবেন?"],
      a: [["It grows smoothly in 0.3 seconds", "০.৩ সেকেন্ড ধরে মসৃণভাবে বড় হয়"], ["It waits 0.3 seconds, then jumps", "০.৩ সেকেন্ড থেমে হঠাৎ বড় হয়"], ["It grows and shrinks again and again", "বারবার বড় ও ছোট হতে থাকে"]],
      why: ["The time in `transition` is how long the change takes. It is not a delay.", "`transition`-এর সময়টি বলে দেয় পরিবর্তন হতে কতক্ষণ লাগবে। এটি অপেক্ষার সময় নয়।"],
    },
    {
      q: ["Why do good websites use `@media (prefers-reduced-motion: reduce)`?", "ভালো ওয়েবসাইটে `@media (prefers-reduced-motion: reduce)` ব্যবহার করা হয় কেন?"],
      a: [["Movement makes some people dizzy or sick", "নড়াচড়া দেখলে কারও কারও মাথা ঘোরে বা অসুস্থ লাগে"], ["Phones can't show any CSS animations", "ফোনে কোনো CSS Animation দেখানো যায় না"], ["Animations work only inside this query", "শুধু এই Query-র ভেতরেই Animation চলে"]],
      why: ["These people can turn movement off in their device settings, and your page should respect that.", "তাঁরা যন্ত্রের সেটিং থেকে নড়াচড়া বন্ধ রাখতে পারেন। আপনার পৃষ্ঠারও সেই পছন্দ মেনে চলা উচিত।"],
    },
  ],
  "dark-mode": [
    {
      q: ["How does CSS find out that the reader's device uses a dark theme?", "পাঠকের ডিভাইসে গাঢ় থিম চালু আছে কি না, CSS তা জানে কীভাবে?"],
      a: ["`@media (prefers-color-scheme: dark)`", "`@media (min-width: dark)`", "`:root:dark`"],
      why: ["Inside that query, give your color variables new values.", "এই Query-র ভেতরে রঙের Variable-গুলোর নতুন মান দিন।"],
    },
    {
      q: ["Your page is dark, but the scroll bar and the form fields are still white. Which line is missing?", "আপনার পৃষ্ঠা গাঢ় রঙের, কিন্তু স্ক্রলবার ও ফর্মের ঘরগুলো এখনো সাদা। কোন লাইনটি বাদ পড়েছে?"],
      a: ["`color-scheme: light dark`", "`background: var(--color-page)`", "`border-color: currentcolor`"],
      why: ["It tells the browser that the page supports both themes, so the browser's own parts match too.", "এটি ব্রাউজারকে জানায় যে পৃষ্ঠাটি দুই থিমেই চলে। তখন ব্রাউজারের নিজের অংশগুলোর রংও মিলে যায়।"],
    },
    {
      q: ["Links are dark blue on a white page. Why do they need another blue in dark mode?", "সাদা পৃষ্ঠায় লিংকের রং গাঢ় নীল। Dark Mode-এ অন্য একটি নীল লাগে কেন?"],
      a: [["Dark blue is hard to read on a dark page", "গাঢ় পটভূমিতে গাঢ় নীল লেখা পড়া কঠিন"], ["Links always turn white in a dark theme", "গাঢ় থিমে লিংক সব সময় সাদা হয়ে যায়"], ["A variable can't hold the same value twice", "একটি Variable-এ একই মান দুবার রাখা যায় না"]],
      why: ["The contrast is too low. A lighter blue stands out clearly from the dark background.", "লেখা ও পটভূমির রঙের পার্থক্য খুব কম হয়ে যায়। হালকা নীল গাঢ় পটভূমিতে স্পষ্ট দেখা যায়।"],
    },
  ],
  "stacking-contexts": [
    {
      q: ["A menu has `z-index: 9999`, but it's inside a header with `z-index: 1`. A banner next to the header has `z-index: 2`. Which one is on top?", "একটি মেনুতে `z-index: 9999`, কিন্তু সেটি আছে `z-index: 1` দেওয়া Header-এর ভেতরে। পাশের একটি ব্যানারে আছে `z-index: 2`। কোনটি ওপরে থাকবে?"],
      a: [["The banner", "ব্যানারটি"], ["The menu", "মেনুটি"], ["The one written later", "যেটি পরে লেখা"]],
      why: ["The menu counts only inside the header. From outside, the header with everything in it is layer 1, and 2 is higher.", "মেনুর সংখ্যাটি শুধু Header-এর ভেতরেই গোনা হয়। বাইরে থেকে সবকিছু মিলিয়ে Header-টি ১ নম্বর স্তর, আর ২ তার চেয়ে বড়।"],
    },
    {
      q: ["What does `isolation: isolate` do to a card?", "কার্ডে `isolation: isolate` দিলে কী হয়?"],
      a: [["The card forms a stacking context", "কার্ডটি একটি Stacking Context তৈরি করে"], ["The card moves above all others", "কার্ডটি সবার ওপরে উঠে যায়"], ["The card ignores inherited colors", "কার্ডটি বাইরে থেকে আসা রং নেয় না"]],
      why: ["The `z-index` values inside then count only inside the card. Nothing else about the card changes.", "তখন ভেতরের `z-index`-গুলো শুধু কার্ডের ভেতরেই গোনা হয়। কার্ডের আর কিছুই বদলায় না।"],
    },
    {
      q: ["Which of these rules creates a stacking context?", "এর মধ্যে কোন নিয়মটি Stacking Context তৈরি করে?"],
      a: ["`opacity: 0.9`", "`color: gray`", "`position: relative`"],
      why: ["`opacity` below 1 always does. `position: relative` does so only together with a number as `z-index`.", "`opacity` ১-এর কম হলেই তৈরি হয়। `position: relative`-এর সঙ্গে `z-index`-এ একটি সংখ্যাও থাকলে তবেই হয়।"],
    },
  ],
  "container-queries": [
    {
      q: ["The same card should look different in a wide column and in a narrow sidebar. What do you use?", "একই কার্ড চওড়া কলামে একরকম, আর পাশের সরু কলামে আরেকরকম দেখাতে হবে। কী ব্যবহার করবেন?"],
      a: ["`@container (min-width: 25rem)`", "`@media (min-width: 25rem)`", "`@supports (min-width: 25rem)`"],
      why: ["Both places are on the same screen, so a media query gives the same answer for both.", "দুটি জায়গাই একই পর্দায়, তাই Media Query দুটির জন্য একই উত্তর দেয়।"],
    },
    {
      q: ["`.card { container-type: inline-size; }` and `@container (min-width: 25rem) { .card { display: flex; } }`. Why doesn't the card change?", "`.card { container-type: inline-size; }` ও `@container (min-width: 25rem) { .card { display: flex; } }` লেখা আছে। কার্ডটি বদলায় না কেন?"],
      a: [["A container can't style itself", "Container নিজেকে সাজাতে পারে না"], ["`display` isn't allowed there", "সেখানে `display` লেখা যায় না"], ["`25rem` has to be in pixels", "`25rem` পিক্সেলে লিখতে হয়"]],
      why: ["The rules reach only elements inside the container. Put an element around the card and make that the container.", "নিয়মগুলো শুধু Container-এর ভেতরের Element-এ পৌঁছায়। কার্ডের বাইরে আরেকটি Element দিয়ে সেটিকে Container বানান।"],
    },
    {
      q: ["The container is 400px wide, and the screen 1200px. How much is `10cqi` inside it?", "Container-টি ৪০০ পিক্সেল চওড়া, আর পর্দা ১২০০ পিক্সেল। এর ভেতরে `10cqi` কত?"],
      a: [["40 pixels", "৪০ পিক্সেল"], ["120 pixels", "১২০ পিক্সেল"], ["10 pixels", "১০ পিক্সেল"]],
      why: ["`1cqi` is 1% of the container's width. The unit for the screen is `vw`.", "`1cqi` মানে Container-এর প্রস্থের ১ শতাংশ। পর্দার জন্য একক হলো `vw`।"],
    },
  ],
  "cascade-layers": [
    {
      q: ["`@layer library, shop;` A rule in `library` uses `#buy`, a rule in `shop` uses `button`. Both style the same button. Which one wins?", "`@layer library, shop;` লেখা আছে। `library`-র নিয়মে `#buy`, আর `shop`-এর নিয়মে `button`। দুটিই একই বোতামের জন্য। কোনটি জিতবে?"],
      a: [["The rule in `shop`", "`shop`-এর নিয়মটি"], ["The rule in `library`", "`library`-র নিয়মটি"], ["The rule that loads later", "যেটি পরে লোড হয়"]],
      why: ["The browser compares the layers first. The selectors matter only inside the same layer.", "ব্রাউজার আগে স্তর তুলনা করে। একই স্তরের ভেতরে হলে তবেই Selector দেখা হয়।"],
    },
    {
      q: ["Now both rules have `!important`. Which layer of `@layer library, shop;` wins?", "এবার দুটি নিয়মেই `!important` আছে। `@layer library, shop;`-এর কোন স্তর জিতবে?"],
      a: ["`library`", "`shop`", ["Neither of them", "কোনোটিই না"]],
      why: ["`!important` reverses the order of the layers. So a basic layer can protect a rule that nobody should change.", "`!important` স্তরের ক্রম উল্টে দেয়। তাই যে নিয়ম কারও বদলানো উচিত নয়, নিচের একটি স্তর থেকেই সেটি রক্ষা করা যায়।"],
    },
    {
      q: ["What does `color: revert-layer` do inside the layer `shop`?", "`shop` স্তরের ভেতরে `color: revert-layer` লিখলে কী হয়?"],
      a: [["The color from the earlier layers applies", "আগের স্তরগুলোর রং কার্যকর হয়"], ["The whole layer `shop` is switched off", "পুরো `shop` স্তরটি বন্ধ হয়ে যায়"], ["The color of the later layers applies", "পরের স্তরগুলোর রং কার্যকর হয়"]],
      why: ["For this property and this element, the browser acts as if `shop` had no rule.", "এই Element-এর এই Property-র বেলায় ব্রাউজার ধরে নেয়, `shop`-এ কোনো নিয়মই নেই।"],
    },
  ],
  "has-and-nesting": [
    {
      q: ["Which selector picks a card that contains a picture?", "যে কার্ডের ভেতরে ছবি আছে, সেটি বেছে নেয় কোন Selector?"],
      a: ["`.card:has(img)`", "`.card img`", "`img:has(.card)`"],
      why: ["`.card img` picks the picture. With `:has()`, the card itself is chosen.", "`.card img` বেছে নেয় ছবিটি। `:has()` দিলে বেছে নেওয়া হয় কার্ডটিকেই।"],
    },
    {
      q: ["`.card { &.sale { color: red; } }` Which element turns red?", "`.card { &.sale { color: red; } }` নিয়মে কোন Element লাল হবে?"],
      a: ["`<div class=\"card sale\">`", ["A `.sale` inside a `.card`", "`.card`-এর ভেতরের `.sale`"], ["A `.card` inside a `.sale`", "`.sale`-এর ভেতরের `.card`"]],
      why: ["`&.sale` means the same element with both classes. Without `&`, it would be a `.sale` inside the card.", "`&.sale` মানে দুটি Class-ই আছে এমন একই Element। `&` না থাকলে তা হতো কার্ডের ভেতরের `.sale`।"],
    },
    {
      q: ["Inside `.card` you write `&__title { color: green; }`. What does the browser make of it?", "`.card`-এর ভেতরে `&__title { color: green; }` লিখলেন। ব্রাউজার এটি দিয়ে কী করে?"],
      a: [["It ignores the rule", "নিয়মটি উপেক্ষা করে"], ["It styles `.card__title`", "`.card__title` সাজায়"], ["It styles every title", "সব শিরোনাম সাজায়"]],
      why: ["Only tools such as Sass glue names together. In plain CSS, write `.card__title`.", "নাম জোড়া দেয় শুধু Sass-এর মতো টুল। সাধারণ CSS-এ পুরো `.card__title` লিখুন।"],
    },
  ],
  subgrid: [
    {
      q: ["The cards in a product grid have titles of different length. Why don't their prices line up?", "পণ্যের তালিকার কার্ডগুলোতে শিরোনাম ছোট-বড়। দামগুলো এক রেখায় থাকে না কেন?"],
      a: [["Each card arranges its own rows", "প্রতিটি কার্ড নিজের সারি নিজে সাজায়"], ["A Grid can't hold any text", "Grid-এর ভেতরে লেখা রাখা যায় না"], ["The `gap` is too small for the text", "লেখার তুলনায় `gap` খুব ছোট রাখা হয়েছে"]],
      why: ["The outer Grid only arranges the cards. With `subgrid`, the parts inside share its rows.", "বাইরের Grid শুধু কার্ডগুলো সাজায়। `subgrid` দিলে ভেতরের অংশগুলোও তার সারি ভাগ করে নেয়।"],
    },
    {
      q: ["A card has a picture, a title, a text and a price. What goes with `grid-template-rows: subgrid`?", "একটি কার্ডে আছে ছবি, শিরোনাম, লেখা ও দাম। `grid-template-rows: subgrid`-এর সঙ্গে কী লাগবে?"],
      a: ["`grid-row: span 4`", "`grid-column: span 4`", "`grid-row: 4`"],
      why: ["The card must cover one row of the outer Grid for each of its four parts.", "চারটি অংশের প্রতিটির জন্য কার্ডকে বাইরের Grid-এর একটি করে সারি জুড়ে থাকতে হয়।"],
    },
    {
      q: ["The title, text and price of each card suddenly lie on top of each other. What is the likely reason?", "হঠাৎ প্রতিটি কার্ডের শিরোনাম, লেখা ও দাম একটির ওপর আরেকটি এসে পড়েছে। সম্ভাব্য কারণ কী?"],
      a: [["The card with `subgrid` covers only one row", "`subgrid` দেওয়া কার্ড একটি মাত্র সারি পেয়েছে"], ["The outer Grid has more than one column", "বাইরের Grid-এ একটির বেশি কলাম রাখা হয়েছে"], ["The card has a smaller `gap` than the Grid", "কার্ডের `gap` বাইরের Grid-এর `gap`-এর চেয়ে ছোট"]],
      why: ["A subgrid can't add rows, so all parts share the only one. `grid-row: span 3` fixes it.", "Subgrid নতুন সারি যোগ করতে পারে না, তাই সব অংশ ওই একটিতেই জমা হয়। `grid-row: span 3` দিলে ঠিক হয়ে যায়।"],
    },
  ],
};
