export default {
  selectors: {
    q: ['Which selector picks every element with `class="card"`?', '`class="card"` আছে এমন সব Element কোন Selector দিয়ে ধরা যায়?'],
    a: ["`.card`", "`#card`", "`card`"],
    why: ["A dot stands for a class, `#` for an id, and a bare word for an element.", "ডট দিয়ে Class, `#` দিয়ে id, আর শুধু শব্দ দিয়ে Element বোঝায়।"],
  },
  "modern-reset": {
    q: ["Which line should you never put in a reset?", "Reset-এ কোন লাইনটি কখনো রাখা উচিত নয়?"],
    a: ["`:focus { outline: none; }`", "`* { box-sizing: border-box; }`", "`img { max-width: 100%; }`"],
    why: ["Without the outline, people who use a keyboard can't see where they are.", "Outline না থাকলে কিবোর্ড ব্যবহারকারীরা বুঝতে পারেন না, তাঁরা কোথায় আছেন।"],
  },
  "box-model": {
    q: ["A box has `width: 200px`, `padding: 20px` and a `5px` border. How wide is it by default?", "একটি বাক্সে `width: 200px`, `padding: 20px` ও `5px` Border আছে। সাধারণভাবে এটি কত চওড়া হবে?"],
    a: ["250px", "200px", "225px"],
    why: ["Padding and border are added on both sides: 200 + 40 + 10. With `box-sizing: border-box`, it stays 200px.", "Padding ও Border দুই পাশেই যোগ হয়: ২০০ + ৪০ + ১০। `box-sizing: border-box` দিলে ২০০px-ই থাকে।"],
  },
  "specificity-and-cascade": {
    q: ["Two rules set the colour of the same button: `#order` and `.button.large`. Which one wins?", "একই বোতামের রং দুটি নিয়মে দেওয়া আছে: `#order` ও `.button.large`। কোনটি জিতবে?"],
    a: ["`#order`", "`.button.large`", ["The one written later", "যেটি পরে লেখা"]],
    why: ["An id beats any number of classes. The order counts only when both are equally specific.", "যত Class-ই থাকুক, id তার চেয়ে শক্তিশালী। দুটির শক্তি সমান হলে তবেই ক্রম দেখা হয়।"],
  },
  units: {
    q: ["Which unit lets text grow with the reader's own font size setting?", "পাঠকের নিজের অক্ষরের মাপের সেটিং অনুযায়ী লেখা বড় হয় কোন একক দিলে?"],
    a: ["`rem`", "`px`", "`vw`"],
    why: ["`rem` is measured from the page's base font size, which follows that setting.", "`rem` মাপা হয় পৃষ্ঠার মূল অক্ষরের মাপ থেকে, যা ওই সেটিং মেনে চলে।"],
  },
  typography: {
    q: ["Bangla letters touch the line above. What do you change?", "বাংলা অক্ষর ওপরের লাইনে গিয়ে লাগছে। কী বদলাবেন?"],
    a: ["`line-height`", "`font-weight`", "`max-width`"],
    why: ["Bangla has marks above and below the letters. About `1.8` gives them enough room.", "বাংলা অক্ষরের ওপরে ও নিচে চিহ্ন থাকে। `1.8`-এর মতো দিলে যথেষ্ট জায়গা পাওয়া যায়।"],
  },
  positioning: {
    q: ["A badge with `position: absolute` should sit in the corner of its card. What does the card need?", "`position: absolute` দেওয়া একটি ব্যাজ কার্ডের কোনায় বসাতে চান। কার্ডে কী লাগবে?"],
    a: ["`position: relative`", "`position: static`", "`display: block`"],
    why: ["An absolute element is placed from its nearest positioned parent. `static` doesn't count as positioned.", "Absolute Element বসে সবচেয়ে কাছের Positioned Parent থেকে মেপে। `static` তার মধ্যে পড়ে না।"],
  },
  "css-variables": {
    q: ["How do you use the variable `--color-primary`?", "`--color-primary` Variable-টি কীভাবে ব্যবহার করবেন?"],
    a: ["`color: var(--color-primary)`", "`color: --color-primary`", "`color: $color-primary`"],
    why: ["`var()` reads the value of a custom property.", "Custom Property-র মান পড়তে `var()` লাগে।"],
  },
  flexbox: {
    q: ["With `flex-direction: column`, which property moves items up and down?", "`flex-direction: column` দেওয়া থাকলে কোনটি দিয়ে ওপর-নিচে সরানো যায়?"],
    a: ["`justify-content`", "`align-items`", "`flex-wrap`"],
    why: ["`justify-content` always follows the direction. In a column, that is from top to bottom.", "`justify-content` সব সময় মূল দিক ধরে কাজ করে। Column-এ সেটি ওপর থেকে নিচে।"],
  },
  "css-grid": {
    q: ["What does `grid-template-columns: 2fr 1fr` make?", "`grid-template-columns: 2fr 1fr` লিখলে কী তৈরি হয়?"],
    a: [["Two columns, the first twice as wide", "দুটি কলাম, প্রথমটি দ্বিগুণ চওড়া"], ["Two rows and one column", "দুটি সারি ও একটি কলাম"], ["Three equal columns", "সমান তিনটি কলাম"]],
    why: ["`fr` is a share of the free space: here two shares and one share.", "`fr` মানে খালি জায়গার একটি ভাগ। এখানে প্রথমটি পায় দুই ভাগ, পরেরটি এক ভাগ।"],
  },
  "mobile-first-media-queries": {
    q: ["In mobile-first CSS, where do the phone styles go?", "Mobile-First পদ্ধতিতে ফোনের Style কোথায় লেখা হয়?"],
    a: [["Outside any media query", "সব Media Query-র বাইরে"], ["In `@media (max-width: 480px)`", "`@media (max-width: 480px)`-এর ভেতরে"], ["In a second CSS file", "আলাদা একটি CSS ফাইলে"]],
    why: ["The simple phone layout comes first. `min-width` queries then add changes for larger screens.", "আগে লেখা হয় ফোনের সরল বিন্যাস। এরপর `min-width` দিয়ে বড় পর্দার বদলগুলো যোগ হয়।"],
  },
  "pseudo-classes-and-elements": {
    q: ["Which one styles a button that was reached with the keyboard?", "কিবোর্ড দিয়ে পৌঁছানো বোতামের চেহারা বদলায় কোনটি?"],
    a: ["`:focus-visible`", "`:hover`", "`::before`"],
    why: ["`:focus-visible` applies when the reader needs to see the selected element, usually with the keyboard.", "নির্বাচিত Element-টি দেখানো দরকার হলে `:focus-visible` কার্যকর হয়, সাধারণত কিবোর্ড ব্যবহারের সময়।"],
  },
  "transitions-and-animations": {
    q: ["Which properties move most smoothly?", "কোন Property বদলালে নড়াচড়া সবচেয়ে মসৃণ হয়?"],
    a: [["`transform` and `opacity`", "`transform` ও `opacity`"], ["`width` and `height`", "`width` ও `height`"], ["`top` and `left`", "`top` ও `left`"]],
    why: ["The browser can change these two without working out the layout again.", "এই দুটি বদলাতে ব্রাউজারকে নতুন করে বিন্যাস হিসাব করতে হয় না।"],
  },
  "dark-mode": {
    q: ["How does CSS find out that the reader's device uses a dark theme?", "পাঠকের ডিভাইসে গাঢ় থিম চালু আছে কি না, CSS তা জানে কীভাবে?"],
    a: ["`@media (prefers-color-scheme: dark)`", "`@media (min-width: dark)`", "`:root:dark`"],
    why: ["Inside that query, give your colour variables new values.", "এই Query-র ভেতরে রঙের Variable-গুলোর নতুন মান দিন।"],
  },
};
