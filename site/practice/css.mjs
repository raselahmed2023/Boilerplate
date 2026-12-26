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
};
