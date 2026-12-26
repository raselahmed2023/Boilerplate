# ত্রুটির বার্তা পড়বেন যেভাবে, তারপর যা করবেন
<!-- date: 2026-12-26; tutorials: javascript, python, postgresql, go -->

JavaScript, Python, SQL ও Go-র ত্রুটির বার্তা থেকে কাজের অংশটুকু বের করে নিন। তারপর ইন্টারনেটে খুঁজুন, অথবা গুছিয়ে প্রশ্ন করুন, যাতে অন্যরা উত্তর দিতে পারেন।

## প্রতিটি বার্তা তিনটি প্রশ্নের উত্তর দেয়

ত্রুটির বার্তা প্রথম দেখায় হিজিবিজি মনে হতে পারে। কিন্তু বেশির ভাগ বার্তায় একই তিনটি অংশ থাকে:

- **কী হয়েছে?** ত্রুটির ধরন আর একটি বাক্য।
- **কোথায়?** ফাইলের নাম ও লাইন নম্বর।
- **প্রোগ্রাম সেখানে পৌঁছাল কীভাবে?** কোন Function কোনটিকে ডেকেছে, তার তালিকা। একে বলে **Stack Trace**।

আগে বাক্যটি শব্দ ধরে ধরে পড়ুন। অনেকে এটি না পড়েই কোড বদলাতে শুরু করেন। নিচের সব বার্তা সত্যিকারের প্রোগ্রাম চালিয়ে পাওয়া, Node.js 24, Python 3.12, PostgreSQL 19 ও Go 1.27 দিয়ে। এখানে সেগুলো একটু ছোট করা হয়েছে, যেমন ফোল্ডারের নাম বাদ দেওয়া হয়েছে।

## JavaScript: নিজের কোডের প্রথম লাইনটি খুঁজুন

এই প্রোগ্রামটির একটি অর্ডারের দামগুলো যোগ করার কথা:

```js total.js
const order = { id: 42, items: [{ name: "Tote bag", price: 850 }] };

function getTotal(order) {
  return order.lines.reduce((sum, line) => sum + line.price, 0);
}

console.log(getTotal(order));
```

```text
TypeError: Cannot read properties of undefined (reading 'reduce')
    at getTotal (total.js:4:22)
    at Object.<anonymous> (total.js:7:13)
    at Module._compile (node:internal/modules/cjs/loader:1872:14)
```

**কী হয়েছে:** কোড `reduce` পড়তে চেয়েছিল, কিন্তু ডটের আগের জিনিসটি ছিল `undefined`। ডটের আগে আছে `order.lines`। **কোথায়:** ৪ নম্বর লাইনের ২২তম অক্ষরে। **কীভাবে:** ৭ নম্বর লাইন `getTotal`-কে ডেকেছে। যেসব লাইনে `node:internal` লেখা, সেগুলো Node.js-এর নিজের কোড, তাই বাদ দিয়ে পড়ুন।

অর্ডারে আছে `items`, `lines` নয়। চোখে না পড়লে লাইনটির ঠিক ওপরে `console.log(order)` লিখে দেখুন, ভেতরে আসলে কী আছে। [এই বার্তাটির](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/No_properties) এবং আরও অনেক বার্তার ব্যাখ্যা MDN-এ পাবেন।

## Python: নিচ থেকে পড়া শুরু করুন

```python total.py
def get_total(prices):
    total = 0
    for price in prices:
        total = total + price
    return total


prices = [850, "320"]
print(get_total(prices))
```

```text
Traceback (most recent call last):
  File "total.py", line 9, in <module>
    print(get_total(prices))
          ^^^^^^^^^^^^^^^^^
  File "total.py", line 4, in get_total
    total = total + price
            ~~~~~~^~~~~~~
TypeError: unsupported operand type(s) for +: 'int' and 'str'
```

কোন Function কোনটিকে ডেকেছে, Python তা উল্টো দিক থেকে দেখায়। তাই সবচেয়ে জরুরি লাইনটি থাকে সবার নিচে। `+` পেয়েছে একটি সংখ্যা (`int`) আর একটি লেখা (`str`)। ৪ নম্বর লাইনের নিচের চিহ্নগুলো দেখাচ্ছে, কোন `+`-এ সমস্যা।

তবে ভুলটি ৪ নম্বর লাইনে নয়। `"320"` লেখাটি এসেছে ৮ নম্বর লাইন থেকে। এমনটা প্রায়ই হয়: প্রোগ্রাম সমস্যাটি যেখানে *টের পায়*, বার্তা সেই জায়গা দেখায়, কিন্তু কারণ থাকে তার আগে। মানটি কোথা থেকে এসেছে, তা ধরে পেছনে যান, যতক্ষণ না ভুল হওয়ার জায়গাটি পান।

## SQL: উত্তর অনেক সময় ডেটাবেসই বলে দেয়

```sql
SELECT name, prise FROM products;
```

```text
ERROR: column "prise" does not exist
HINT: Perhaps you meant to reference the column "products.price".
```

বানানের ভুলটি PostgreSQL নিজেই ধরিয়ে দিয়েছে। পরের বার্তাটি নতুনদের অনেককে ধাঁধায় ফেলে:

```sql
SELECT price FROM products WHERE name = "Floor rug";
```

```text
ERROR: column "Floor rug" does not exist
```

কলামের কথা এল কেন? PostgreSQL-এ এবং SQL-এর মূল নিয়মে নামের জন্য লাগে জোড়া উদ্ধৃতিচিহ্ন (`"`), আর লেখার জন্য একক উদ্ধৃতিচিহ্ন (`'`)। তাই লিখুন `'Floor rug'`।

কিছু বার্তার সঙ্গে বানান ভুলের কোনো সম্পর্কই নেই:

```sql
UPDATE products SET stock = stock - 5 WHERE id = 'floor-rug';
```

```text
ERROR: new row for relation "products" violates check constraint "products_stock_check"
DETAIL: Failing row contains (floor-rug, Floor rug, 2400, -2).
```

এখানে একটি [Constraint](../../14-postgresql/CONCEPTS.bn.md#constraint) ঠিক তার কাজটিই করেছে। কার্পেট ছিল মাত্র তিনটি, আর `DETAIL` দেখাচ্ছে মজুত হয়ে যেত -২। নিয়মটি মুছবেন না। যে প্রোগ্রাম পাঁচটি চেয়েছে, সেটি ঠিক করুন।

## Go: দুই রকমের ত্রুটি, আর ধাপে ধাপে জোড়া লাগা বার্তা

প্রোগ্রাম চালু হওয়ার আগেই Go-র Compiler পুরোটা যাচাই করে নেয়:

```text
./main.go:9:3: undefined: totl
```

ফাইলের ৯ নম্বর লাইনের ৩ নম্বর অক্ষর: `totl` নামে কিছু নেই, কারণ নামটি আসলে `total`। লম্বা তালিকা এলে শুধু প্রথম ত্রুটিটি ঠিক করে আবার Compile করুন। বাকিগুলো অনেক সময় প্রথমটির কারণেই আসে।

অন্য ত্রুটিগুলো দেখা দেয় প্রোগ্রাম চলার সময়। এখানে দুটি দামের একটি তালিকা থেকে `prices[2]` চাওয়া হয়েছে:

```text
panic: runtime error: index out of range [2] with length 2

goroutine 1 [running]:
main.main()
	main.go:7 +0x9
```

গোনা শুরু হয় ০ থেকে, তাই শেষ দামটি হলো `prices[1]`। এখানেও নিজের ফাইলের প্রথম লাইনটি খুঁজুন: `main.go`-র ৭ নম্বর লাইন।

Go-র Function ত্রুটিকে সাধারণ মানের মতো ফেরতও দেয়, আর প্রতিটি স্তর সামনে নিজের কথা জুড়ে দেয়:

```text
Can't read the quantity: strconv.Atoi: parsing "two": invalid syntax
```

বাঁ থেকে ডানে পড়ুন: প্রথমে বড় কাজটি, শেষে একেবারে আসল কারণ। এমন বার্তা কীভাবে তৈরি করে, তা আছে [Error সামলানো](../../23-go/CONCEPTS.bn.md#error-সামলানো) পাঠে।

## আগে খুঁজুন, তারপর প্রশ্ন করুন

খোঁজার জন্য পুরো Stack Trace নয়, শুধু বাক্যটি কপি করুন। ফাইল বা Variable-এর নামের মতো যা শুধু আপনার কোডেই আছে, তা বাদ দিন, আর ভাষার নাম যোগ করুন:

```text
javascript "Cannot read properties of undefined"
```

অফিশিয়াল ডকুমেন্টেশনকে আগে রাখুন, আর পুরোনো উত্তরের তারিখ দেখে নিন। একটি সমাধান কেন কাজ করে তা বলতে না পারা পর্যন্ত সেটি নিজের কোডে বসাবেন না।

প্রশ্ন করার সময় এমন সবকিছু দিন, যা দিয়ে অন্যরা নিজের কম্পিউটারে সমস্যাটি দেখতে পারেন। Stack Overflow একে বলে [Minimal, Reproducible Example](https://stackoverflow.com/help/minimal-reproducible-example):

```text
I want to add up the prices of an order (Node.js 24).

const order = { items: [{ price: 850 }] };
console.log(order.lines.reduce((sum, line) => sum + line.price, 0));

Expected: 850
Result: TypeError: Cannot read properties of undefined (reading 'reduce')

I printed "order", and it isn't undefined. What else can it be?
```

এতে আছে কাজের উদ্দেশ্য, সংস্করণ, সমস্যা হয় এমন সবচেয়ে ছোট কোড, প্রত্যাশিত ফল, আসল বার্তা (ছবি নয়, লেখা হিসেবে), আর কী চেষ্টা করা হয়েছে। কোড এতটা ছোট করতে গিয়ে প্রশ্ন পাঠানোর আগেই অনেক সময় উত্তর পেয়ে যাবেন।

চর্চার জন্য কাজ করে এমন একটি প্রোগ্রাম ইচ্ছা করে নষ্ট করুন। একটি নামের বানান বদলান, একটি বন্ধনী মুছুন, বা সংখ্যার তালিকায় লেখা বসান, তারপর পড়ুন কী বার্তা আসে। ত্রুটিগুলো চেনা হয়ে গেলে প্রত্যাশিত ত্রুটি সামলাতে শিখুন, JavaScript-এ [`try/catch`](../../03-javascript/CONCEPTS.bn.md#trycatch-দিয়ে-ত্রুটি-সামলানো) আর Python-এ [Exception](../../05-python/CONCEPTS.bn.md#exception-handling) দিয়ে।
