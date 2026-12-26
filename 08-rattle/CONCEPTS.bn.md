# Rattle-এর ধারণাসমূহ

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

Rattle হলো Anthropic-এর তৈরি একটি গবেষণামূলক ভাষা। দেখতে Rust-এর মতো, তবে কোড যে কথা রাখছে তা এখানে **প্রমাণ** করেও দেখানো যায়। এখানকার ধারণাগুলো একটি ছোট Crate থেকে নেওয়া হয়েছে, যা অর্ডারের মোট দাম ও মজুতের হিসাব করে। Rattle এখনো পরীক্ষামূলক, এর রক্ষণাবেক্ষণ করা হয় না এবং এটি শুধু x86-64 Linux-এ চলে। তাই এটি শেখার জন্য ব্যবহার করুন, সত্যিকারের দোকানের জন্য নয়।

<!-- contents -->
**প্রাথমিক স্তর:** [Crate-এর গঠন](#crate-এর-গঠন) · [Rust-এর মতো Syntax](#rust-এর-মতো-syntax) · [Borrow Checker](#borrow-checker) · [Linear, Drop ও Copy Type](#linear-drop-ও-copy-type) · [--unproved ও প্রমাণসহ Build](#--unproved-ও-প্রমাণসহ-build)

**মধ্যম স্তর:** [Function-এর Contract](#function-এর-contract) · [AnTT-তে Specification](#antt-তে-specification) · [AnTT-তে প্রমাণ ও Tactic](#antt-তে-প্রমাণ-ও-tactic) · [যা প্রমাণ করতেই হবে (Proof Obligation)](#যা-প্রমাণ-করতেই-হবে-proof-obligation) · [প্রমাণিত unsafe Block](#প্রমাণিত-unsafe-block) · [Trait-এর নিয়ম ও নামযুক্ত Impl](#trait-এর-নিয়ম-ও-নামযুক্ত-impl)

**উচ্চতর স্তর:** [Invariant ও Model](#invariant-ও-model) · [Loop Invariant](#loop-invariant) · [Function শেষ হওয়ার প্রমাণ](#function-শেষ-হওয়ার-প্রমাণ)
<!-- /contents -->

## Crate-এর গঠন
<!-- id: crate-structure; level: beginner -->

একটি Library বা একটি প্রোগ্রামকে **Crate** বলে। এতে কোড, প্রতিশ্রুতি ও প্রমাণ আলাদা আলাদা জায়গায় থাকে:

| জায়গা | যা থাকে |
|---|---|
| `src/` | কোড ও তার Contract, `.rt` ফাইলে |
| `specs/` | Contract-এ ব্যবহৃত সংজ্ঞা, AnTT ভাষায় |
| `proofs/` | প্রমাণ, AnTT ভাষায় |
| `BUILD.bazel` | Bazel কীভাবে Crate-টি তৈরি করবে |

**AnTT** হলো Rattle-এর সঙ্গে থাকা প্রমাণ যাচাইয়ের টুল। একটি Crate কী প্রতিশ্রুতি দিচ্ছে তা জানতে শুধু Contract ও `specs/` পড়াই যথেষ্ট। প্রমাণগুলো পড়তে হয় না, কারণ সেগুলো AnTT নিজেই যাচাই করে।

স্বাভাবিক নিয়মে এক ফোল্ডারের সব Rule একই `src/`, `specs/` ও `proofs/` ব্যবহার করে। তাই এই উদাহরণে মূল প্রোগ্রামটি রাখা হয়েছে আলাদা `app/` ফোল্ডারে।

<!-- example -->
### বাস্তব উদাহরণ: দোকানের Library

```starlark BUILD.bazel
# Takes src/, specs/ and proofs/. The build fails unless every proof checks.
rattle_library(
    name = "shop_math",
    deps = ["@rattle//library/std"],
)
```

Rule-এর নামই Crate-এর নাম। তাই অন্য কোডে লিখতে হয় `use shop_math::...`।

<!-- mistake -->
### সাধারণ ভুল: ভুল ফোল্ডারে সংজ্ঞা রাখা

Contract-এ যা কিছুর উল্লেখ আছে তা রাখতে হবে `specs/` ফোল্ডারে, কারণ পাঠকের সেটি জানা দরকার। যেসব তথ্য শুধু প্রমাণের কাজে লাগে, সেগুলো রাখুন `proofs/` ফোল্ডারে।

## Rust-এর মতো Syntax
<!-- id: rust-like-syntax; level: beginner -->

Rust জানা থাকলে Rattle-এর বেশির ভাগ কোডই চেনা লাগবে। এতে `struct`, `enum`, `match`, Generic, Trait ও Closure আছে। `let` দিয়ে এমন মান তৈরি হয় যা বদলানো যায় না, আর `let mut` দিয়ে তৈরি মান বদলানো যায়।

Function-এর শেষ অংশটিই তার ফলাফল, তাই সেখানে `return` লিখতে হয় না। `u32` হলো ০ থেকে প্রায় ৪২৯ কোটি পর্যন্ত পূর্ণসংখ্যা।

<!-- example -->
### বাস্তব উদাহরণ: দুটি ব্যাগ বিক্রি

```rattle app/src/main.rt
let mut bags = Stock::new(24);
let sold = bags.reserve(2).sell();

let total = discounted(line_total(850, sold), 10);
let order = Order { total, is_outside_dhaka: true };
```

দুটি ব্যাগের দাম ৳1,700। ১০ শতাংশ ছাড়ের পর `total` হয় ৳1,530।

<!-- mistake -->
### সাধারণ ভুল: Rust-এর মতো চলার সময় যাচাই হবে ভাবা

Rust-এ ভুল Index ব্যবহার করলে প্রোগ্রাম থেমে যায়। Rattle-এ এমন কোনো যাচাই নেই, কারণ সে আগেই প্রমাণ চায়। Rust-এর আচরণ চাইলে ফাইলের শুরুতে `#![dialect(Rust)]` লিখুন।

## Borrow Checker
<!-- id: borrow-checker; level: beginner -->

প্রতিটি মানের একজন **মালিক** থাকে। অন্যরা সেটি **ধার** নিতে পারে। `&` দিয়ে একসঙ্গে অনেকে পড়ার জন্য ধার নিতে পারে, আর `&mut` দিয়ে বদলানোর জন্য ধার নিতে পারে মাত্র একজন। কেউ একটি মান বদলানোর সময় অন্য কেউ যেন তা পড়ে না ফেলে, **Borrow Checker** সেটি নিশ্চিত করে।

Rattle-এর Borrow Checker তৈরি হয়েছে **Polonius** অনুসরণ করে, যা Rust প্রকল্পের একটি নতুন নকশা। এটি কোডের প্রতিটি পথ আলাদা করে দেখে। তাই এক শাখায় ধার নেওয়া মান ফেরত দিলেও অন্য শাখায় মূল মানটি ব্যবহার করা যায়।

<!-- example -->
### বাস্তব উদাহরণ: মজুত দেখা ও বদলানো

```rattle src/lib.rt
pub fn units(&self) -> u32
    ensures { result ≡ self.now }
{
    self.units
}

/// Puts units aside for a customer.
pub fn reserve(&mut self, quantity: u32) -> Reservation
```

`units` শুধু দেখে, তাই `&self` দিয়ে ধার নেয়। `reserve` সংখ্যাটি বদলায়, তাই তার লাগে `&mut self`।

<!-- mistake -->
### সাধারণ ভুল: বেশি সময় ধরে ধার রেখে দেওয়া

`&mut` দিয়ে ধার নেওয়া অবস্থায় মানটি অন্য কোনোভাবে ছোঁয়া যায় না। আগে বদলানোর কাজ শেষ করুন, তারপর মানটি আবার পড়ুন।

## Linear, Drop ও Copy Type
<!-- id: linear-drop-copy; level: beginner -->

একটি মানের কাজ ফুরিয়ে গেলে কী হবে? এর উত্তর অনুযায়ী Rattle-এ Type তিন ধরনের:

| ধরন | নিয়ম |
|---|---|
| Linear (কিছু না লিখলে) | ঠিক একবার ব্যবহার করে শেষ করতেই হবে। ভুলে গেলে ত্রুটি। |
| `Drop` | ফেলে রাখা যায়, Compiler নিজেই গুছিয়ে নেয়। |
| `Copy` | ফেলে রাখা যায়, আবার ইচ্ছেমতো কপিও করা যায়। |

Rust-এর Type-গুলো দ্বিতীয় বা তৃতীয় ধরনের মতো কাজ করে। প্রথমটি Rattle-এর বিশেষত্ব। যেসব কাজ কোনোভাবেই ভুলে যাওয়া চলবে না, সেগুলোর জন্য এটি খুব উপকারী।

<!-- example -->
### বাস্তব উদাহরণ: যে সংরক্ষণ ভুলে যাওয়া যায় না

```rattle src/lib.rt
/// Units that a customer has asked for. It has no `Drop`, so the compiler
/// refuses code that forgets to sell or cancel it.
pub struct Reservation {
    units: u32,
}
```

যার হাতে `Reservation` থাকবে, তাকে `sell` অথবা `cancel` চালাতেই হবে। তাই ভুল করে কোনো ব্যাগ চিরকাল আটকে থাকে না।

<!-- mistake -->
### সাধারণ ভুল: সাধারণ Type-এ `Drop` না লেখা

Compiler যদি বলে যে মানটি এভাবে ফেলে রাখা যাবে না, আগে ভাবুন ভুলে গেলে সত্যিই কোনো ক্ষতি হবে কি না। ক্ষতি না হলে Type-এর ওপরে `#[derive(Drop)]` লিখে দিন।

## --unproved ও প্রমাণসহ Build
<!-- id: unproved-vs-verified; level: beginner -->

**প্রমাণসহ Build** প্রতিটি প্রমাণ যাচাই করে। একটি প্রমাণও বাদ পড়লে Build ব্যর্থ হয়। তাই তৈরি হওয়া প্রোগ্রামের প্রতিটি Contract প্রমাণিত।

`rattle build --unproved` সব প্রমাণ বাদ দেয়। এটি দ্রুত, তাই পরীক্ষা-নিরীক্ষার সময় সুবিধা হয়। কিন্তু এতে কোনো কিছুরই নিশ্চয়তা নেই। Rattle চলার সময় কিছু যাচাই করে না, তাই `unsafe` ছাড়া লেখা কোডও তখন মেমোরি নষ্ট করতে পারে।

<!-- example -->
### বাস্তব উদাহরণ: দোকানের প্রোগ্রাম তৈরির দুটি উপায়

```bash Terminal
# Checks every proof, then runs the program
bazel run //app:shop

# Checks only the library's proofs again, for quick work on them
bazel run //:shop_math.dev
```

`--unproved`-এর লম্বা কমান্ডটি README ফাইলে আছে। তা থেকে তৈরি প্রোগ্রাম শুধু পরীক্ষার জন্য।

<!-- mistake -->
### সাধারণ ভুল: "Rattle-এ লেখা" বলেই প্রোগ্রামকে বিশ্বাস করা

শুধু প্রমাণসহ Build থেকেই নিশ্চয়তা পাওয়া যায়, তা-ও কেবল Contract-এ যতটুকু লেখা আছে ততটুকুর। তারপরও কিছু অংশকে বিশ্বাস করতেই হয়, যেমন প্রসেসর ও Compiler-এর প্রথম ধাপ।

## Function-এর Contract
<!-- id: function-contracts; level: intermediate -->

একটি Function-এর কী দরকার এবং সে কী ফেরত দেবে, তা লেখা থাকে তার **Contract**-এ:

- `requires`: Function চালানোর আগে যা সত্য হতে হবে। যে চালাচ্ছে, প্রমাণ করার দায়িত্ব তার।
- `ensures`: Function শেষ হলে যা সত্য হবে। প্রমাণ করার দায়িত্ব Function-এর নিজের।

`ensures`-এর ভেতরে `result` মানে ফেরত দেওয়া মান। `&mut self`-এর ক্ষেত্রে `self.old` হলো আগের মান আর `self.new` হলো পরের মান। `≡` মানে "সমান"। Contract কখনো চলে না, তাই এতে কোনো বাড়তি সময় লাগে না।

ফাইলের শুরুতে `#![total]` থাকলে আরেকটি প্রতিশ্রুতি যোগ হয়: প্রতিটি Function শেষ হবে এবং কখনো Panic হয়ে থেমে যাবে না।

<!-- example -->
### বাস্তব উদাহরণ: মূল্যছাড়

```rattle src/lib.rt
pub fn discounted(total: u32, percent: u32) -> u32
    requires fits { total * percent < 2 ^ 32 }
    requires percentage { percent ≤ 100 }
    ensures exact { result ≡ specs.after_discount total percent }
    ensures never_more { result ≤ total }
```

প্রতিটি শর্তের একটি নাম আছে, যেমন `never_more`। প্রমাণ লেখার সময় এই নাম ধরেই শর্তগুলোর কথা বলা হয়।

<!-- mistake -->
### সাধারণ ভুল: খুব কম প্রতিশ্রুতি দেওয়া Contract

`ensures`-এ শুধু `result ≤ total` থাকলে সব সময় ০ ফেরত দেওয়া Function-ও পাস করে যেত। তাই ভেবে দেখুন, কোনো ভুল Function-ও আপনার Contract মেনে চলতে পারে কি না।

## AnTT-তে Specification
<!-- id: antt-specifications; level: intermediate -->

সঠিক উত্তর কী হওয়া উচিত, গণিতের ভাষায় তার বর্ণনাই **Specification**। এটি AnTT-তে লেখা হয় এবং সাধারণত মূল কোডের চেয়ে সহজ হয়।

AnTT-তে Function চালাতে বন্ধনী লাগে না: `after_discount 1700 10`। `ℕ` হলো ০, ১, ২ এভাবে চলতে থাকা সংখ্যার Type, যার কোনো ঊর্ধ্বসীমা নেই। `abbrev` লিখলে প্রমাণের সময় সংজ্ঞার ভেতরটা দেখা যায়।

<!-- example -->
### বাস্তব উদাহরণ: মূল্যছাড়ের নিয়ম

```antt specs/Lib.antt
-- The discount is rounded down to a whole taka.
abbrev pub after_discount : (total percent : ℕ) → ℕ
after_discount total percent = total - total * percent / 100
```

প্রথম লাইনে আছে Type: দুটি সংখ্যা ঢোকে, একটি বের হয়। `discounted`-এর Contract-এ একেই `specs.after_discount` নামে ডাকা হয়েছে।

<!-- mistake -->
### সাধারণ ভুল: `ℕ`-এর ক্ষেত্রে `-` কীভাবে কাজ করে তা ভুলে যাওয়া

`ℕ`-এ ঋণাত্মক সংখ্যা নেই, তাই `3 - 5` হলো `0`। এ কারণে `-` থাকা Specification দেখতে ঠিক মনে হলেও তার অর্থ অন্য কিছু হতে পারে। `percent ≤ 100`-এর মতো একটি শর্ত যোগ করে দিন।

## AnTT-তে প্রমাণ ও Tactic
<!-- id: antt-proofs-and-tactics; level: intermediate -->

Compiler প্রতিটি Contract থেকে কিছু **Goal** তৈরি করে, অর্থাৎ যেসব কথা প্রমাণ করতে হবে। **Tactic** নিজে থেকেই প্রমাণ খুঁজে বের করে:

| Tactic | যে কাজে ভালো |
|---|---|
| `omega` | সংখ্যার যোগ, বিয়োগ ও তুলনা |
| `grind_qf` | জানা তথ্য থেকে সমীকরণ ও সহজ শাখার প্রমাণ |
| `grind` | একই কাজ, তবে আরও বিস্তৃত অনুসন্ধানসহ |

কোডে যেমন `match`, প্রমাণে তেমনি `elim` বিষয়টিকে কয়েকটি শাখায় ভাগ করে। `proofs/Lib.antt` ফাইলের একটি লাইনে একটি সাধারণ Tactic-ও ঠিক করা আছে। যেসব Goal-এর উত্তর লেখা হয়নি, সেগুলোর জন্য এটি চেষ্টা করে।

<!-- example -->
### বাস্তব উদাহরণ: `if`-এর প্রতিটি শাখার জন্য একটি প্রমাণ

```antt proofs/Lib.antt
-- One arm for each branch of the `if`.
pub delivery_charge {𝓁} : needs.delivery_charge-needs {𝓁}
delivery_charge = record {
  returns = λ known. elim known.if-total-free_from.branch [ inl way ↦ grind_qf | inr way ↦ grind_qf ];
}
```

কোডের ওই জায়গায় যা যা জানা আছে, তা থাকে `known`-এ। শর্তটি সত্য হলে `inl` শাখা, আর মিথ্যা হলে `inr` শাখা।

<!-- mistake -->
### সাধারণ ভুল: প্রমাণের নামগুলো আন্দাজে লেখা

`if-total-free_from`-এর মতো নাম Compiler নিজে তৈরি করে। এগুলো আন্দাজ করবেন না। প্রমাণের জায়গায় `?` লিখুন, তাহলে Build করার সময় Goal ও জানা তথ্যগুলো দেখা যাবে।

## যা প্রমাণ করতেই হবে (Proof Obligation)
<!-- id: proof-obligations; level: intermediate -->

কিছু কাজে ভুল হওয়ার সুযোগ থাকে। যেমন যোগফল Type-এর সীমা ছাড়িয়ে যেতে পারে, অথবা Index তালিকার বাইরে চলে যেতে পারে। Rattle চলার সময় এসবের কিছুই যাচাই করে না। এর বদলে প্রতিটি কাজের জন্য আপনাকে একটি কথা প্রমাণ করতে হয়, যাকে বলে **Proof Obligation**:

| যা লিখবেন | যা প্রমাণ করবেন |
|---|---|
| `a + b`, `a - b`, `a * b` | ফলাফল Type-এর সীমার মধ্যে থাকে |
| `a / b`, `a % b` | `b` শূন্য নয় |
| `items[i]` | `i` তালিকার ভেতরেই আছে |

একবার প্রমাণ হয়ে গেলে প্রোগ্রামে আর কোনো যাচাই লাগে না। তাই প্রোগ্রাম একই সঙ্গে নিরাপদ ও দ্রুত হয়।

<!-- example -->
### বাস্তব উদাহরণ: দাম যেন শূন্যের নিচে না নামে

```antt proofs/Lib.antt
-- A discount of at most 100 percent is at most the whole price.
discount_fits : (total percent : ℕ) → percent ≤ 100 → total * percent / 100 ≤ total
discount_fits total percent small =
    let most : total * percent ≤ total * 100 = mul-le-mul_left total small in
    omega only most
```

`total - discount` লেখার জন্য এই তথ্যটি দরকার। প্রথম ধাপে `percent ≤ 100`-এর দুই পাশকে `total` দিয়ে গুণ করা হয়েছে, বাকিটা করে দেয় `omega`।

<!-- mistake -->
### সাধারণ ভুল: প্রমাণ শেষ করতে `requires` কঠিন করে ফেলা

`requires { total < 10 }` লিখলে অনেক প্রমাণ সহজ হয়ে যেত, কিন্তু সত্যিকারের অর্ডারে Function-টি আর কাজে লাগত না। তাই শর্ত বাড়ানোর আগে কোন তথ্যটি বাদ পড়েছে তা খুঁজুন।

## প্রমাণিত unsafe Block
<!-- id: verified-unsafe; level: intermediate -->

যে কোড নিরাপদ কি না Borrow Checker একা বুঝতে পারে না, তা `unsafe` দিয়ে চিহ্নিত করা হয়। Rust-এ মন্তব্য লিখে কথা দিতে হয় যে কোডটি ঠিক আছে। Rattle-এ অন্য সবকিছুর মতো এটিও **প্রমাণ** করতে হয়।

এখানকার মতো সহজ ক্ষেত্রে একটি Contract-ই যথেষ্ট। Raw Pointer ব্যবহার করলে কোন মেমোরি কার দখলে, তা নিয়ে হাতে লেখা লম্বা প্রমাণ লাগে।

<!-- example -->
### বাস্তব উদাহরণ: যাচাই ছাড়াই পণ্যের সংখ্যা কমানো

```rattle src/lib.rt
// The contract makes this safe, so nothing is checked at run time.
self.units = unsafe { self.units.unchecked_sub(quantity) };
```

`unchecked_sub`-এর শর্ত হলো `quantity` যেন `self.units`-এর চেয়ে বেশি না হয়। আমাদের Function নিজেও একই শর্ত দিয়ে রেখেছে, তাই প্রমাণটি হয়ে যায়।

<!-- mistake -->
### সাধারণ ভুল: গতি বাড়াতে `unsafe` ব্যবহার করা

Rattle-এ সাধারণ `-` চিহ্নও চলার সময় যাচাই হয় না, তাই এখানে `unsafe` লিখে গতি বাড়ে না। এই উদাহরণ শুধু বিষয়টি বোঝানোর জন্য। নিরাপদ কোনো উপায় না থাকলে তবেই এটি ব্যবহার করুন।

## Trait-এর নিয়ম ও নামযুক্ত Impl
<!-- id: trait-laws-and-named-impls; level: intermediate -->

বিভিন্ন Type যেসব সাধারণ কাজ করতে পারে, তার তালিকা থাকে **Trait**-এ। Rattle-এ Trait-এর সঙ্গে একটি **নিয়ম** বা Law-ও থাকতে পারে, যা প্রতিটি Impl-কে প্রমাণ করতে হয়। তাই Trait ব্যবহার করা কোড সেই নিয়মের ওপর ভরসা করতে পারে।

একটি Type একই Trait একাধিকভাবেও বাস্তবায়ন করতে পারে। বাড়তি প্রতিটির নাম দিতে হয় `as` লিখে, আর যেখানে দরকার সেখানে নাম ধরে বেছে নেওয়া যায়।

<!-- example -->
### বাস্তব উদাহরণ: ডেলিভারির খরচ সব সময় ন্যায্য

```rattle src/lib.rt
/// A way to charge for delivery. The law keeps every charge fair.
pub trait DeliveryRate {
    ghost amount: { Self → ℕ };
    ghost is_fair: { (order : Self) → amount order ≤ 200 };

    fn charge(&self) -> u32
        ensures { result ≡ amount self.now };
}
```

`ghost` অংশগুলো শুধু প্রমাণের জন্য। সাধারণ খরচ ৳60 বা ৳120। নামযুক্ত `EidOffer`-এ কোনো খরচ নেই, আর প্রোগ্রাম সেটি বেছে নেয় `grand_total::<EidOffer>(...)` লিখে।

<!-- mistake -->
### সাধারণ ভুল: এমন নিয়ম লেখা যা কারও কাজে লাগে না

যাঁরা Trait-টি বাস্তবায়ন করবেন, প্রতিটি নিয়ম তাঁদের কাজ বাড়ায়। তাই অন্য কোডের দরকার হলে তবেই নিয়ম যোগ করুন। এখানে `grand_total`-এর এটি দরকার: কোনো খরচ ২০০-এর বেশি নয় বলেই সে প্রমাণ করতে পারে যে যোগফল সীমার মধ্যে থাকবে।

## Invariant ও Model
<!-- id: invariants-and-models; level: advanced -->

Function-এর যেমন Contract থাকে, Type-ও তেমনি প্রতিশ্রুতি দিতে পারে। সেগুলো দুই রকম:

| | যা বলে | যেভাবে লেখা হয় |
|---|---|---|
| **Invariant** | এমন একটি কথা, যা ওই Type-এর প্রতিটি মানের জন্য সত্য | Type-এর ভেতরে একটি `ghost` Field |
| **Model** | Field-গুলোর বদলে Contract যা দেখে | Type-টির জন্য একটি `impl Model` |

**Ghost** মানে জিনিসটি আছে শুধু প্রমাণের জন্য। তৈরি প্রোগ্রামে সেটি থাকে না।

যে কোড একটি মান তৈরি করে বা বদলায়, Invariant প্রমাণ করার দায়িত্ব তার। যে কোড মানটি হাতে পায়, সে এর ওপর ভরসা করতে পারে। Model একটি Type-এর ভেতরটা আড়াল করে রাখে। Contract কথা বলে একটি সংখ্যা বা তালিকা নিয়ে, তাই পরে Field বদলানোর সুযোগ থেকে যায়।

<!-- example -->
### বাস্তব উদাহরণ: কানের দুল ও ব্যাগ

ব্যাগ বিক্রি হয় একটি একটি করে। `Stock`-এর Model বলে, Contract একে দেখবে একটি সংখ্যা হিসেবে, যা আছে তার `units` Field-এ:

```rattle src/lib.rt
impl Model for Stock {
    ghost Value = { ℕ };
    ghost Stock = { λ units. units };
}
```

`λ units. units` হলো Rust-এর `|units| units`-এর মতো। এটি আছে বলেই `reserve` কথা দিতে পারে `self.new + quantity ≡ self.old`।

কানের দুল বিক্রি হয় শুধু জোড়ায় জোড়ায়, তাই তার একটি Invariant দরকার। এই খসড়াটি Rattle-এর নির্দেশিকার একটি উদাহরণ অনুসরণ করে লেখা। এটি আমাদের Crate-এর অংশ নয়, আর এটি Compile করে দেখা হয়নি:

```rattle Sketch, not compiled
#[derive(Drop)]
pub struct Earrings {
    count: u32,
    ghost in_pairs: { count % 2 ≡ 0 },
}
```

কোনো Method মাত্র একটি দুল যোগ করলে সে আর `in_pairs` প্রমাণ করতে পারে না, তাই প্রমাণসহ Build ব্যর্থ হয়।

<!-- mistake -->
### সাধারণ ভুল: প্রতিটি Function-এ একই `requires` লেখা

পাঁচটি Function-এর জোড় সংখ্যা দরকার হলে পাঁচবার `requires` লেখা যায়, কিন্তু তখন যে-ই ডাকুক, তাকে বারবার একই কথা প্রমাণ করতে হয়। Invariant হিসেবে লিখলে একবারই যথেষ্ট। তবে সেখানে শুধু এমন কথা রাখুন, যা সব সময় সত্য। "অন্তত এক জোড়া বাকি আছে" তেমন কথা নয়।

## Loop Invariant
<!-- id: loop-invariants; level: advanced -->

একটি তালিকা যেকোনো দৈর্ঘ্যের হতে পারে, তাই প্রমাণে লুপের প্রতিটি ধাপ একে একে দেখা সম্ভব নয়। এর বদলে এমন একটি কথা বলতে হয়, যা পুরো সময় সত্য থাকে। একে বলে **Loop Invariant**। তখন প্রমাণ করতে হয় তিনটি জিনিস:

1. প্রথম ধাপের আগে কথাটি সত্য।
2. কোনো ধাপের আগে সত্য হলে সেই ধাপের পরেও সত্য।
3. লুপ শেষ হলে এটি থেকেই Function-এর প্রতিশ্রুতি পাওয়া যায়।

Rattle-এ Invariant কোডের ভেতরে থাকে না। এটি থাকে `proofs/Invariants.antt` ফাইলে, লুপের Variable-এর নামে। সেখানে `now`-এর মধ্যে থাকে একটি ধাপের শুরুর সব মান, আর `total-iterator` হলো তালিকার যে অংশ এখনো বাকি।

<!-- example -->
### বাস্তব উদাহরণ: বড় অর্ডার গোনা

আমাদের Crate-এ কোনো লুপ নেই। এই খসড়াটি Rattle-এর Reference-এ থাকা `count_above` উদাহরণটি অনুসরণ করে লেখা, শুধু নামগুলো আলাদা। এটি Compile করে দেখা হয়নি:

```rattle Sketch, not compiled
#[total]
fn count_large(totals: &[u32], limit: u32) -> usize
    ensures { result ≡ specs.above limit totals.now }
{
    let mut count = 0;
    for &total in totals {
        if total > limit {
            count += 1;
        }
    }
    count
}
```

```antt Sketch, not compiled
loop-total = λ now.
    (now.count + above now.limit now.total-iterator ≡ above now.limit now.totals.now)
    × (now.count + length now.total-iterator ≤ length now.totals.now);
```

তালিকার কয়টি সংখ্যা একটি সীমার চেয়ে বড়, তা গোনে `above`। `×` মানে "এবং"। প্রথম লাইনের অর্থ: এ পর্যন্ত যা গোনা হয়েছে, তার সঙ্গে বাকি অংশের বড় অর্ডার যোগ করলে চূড়ান্ত উত্তর পাওয়া যায়। শেষে আর কিছু বাকি থাকে না, তাই `count`-ই তখন উত্তর। দ্বিতীয় লাইনটি দেখায় যে `count += 1` তার Type-এর সীমার মধ্যেই থাকে।

<!-- mistake -->
### সাধারণ ভুল: সত্য কিন্তু দুর্বল Invariant

`now.count ≤ length now.totals.now` প্রতিটি ধাপেই সত্য। কিন্তু কোন অর্ডারগুলো গোনা হয়েছে, তা এতে বলা নেই। তাই এটি থেকে `ensures` পাওয়া যায় না। ভেবে দেখুন, একেবারে শেষে যখন কিছুই বাকি থাকে না, তখন Invariant-টি কী বলে।

## Function শেষ হওয়ার প্রমাণ
<!-- id: termination; level: advanced -->

একটি Function যে একসময় শেষ হবে, তাকে বলে **Termination**। Rattle-এ এটি আলাদা একটি প্রতিশ্রুতি। `ensures` শুধু বলে, Function শেষ *হলে* কী সত্য হবে।

`#[total]` এই প্রতিশ্রুতি যোগ করে একটি Function-এ, আর `#![total]` যোগ করে পুরো Crate-এ, যেমন আমাদেরটিতে:

```rattle src/lib.rt
//! A shop's order totals and stock. All amounts are in whole taka.
#![total]
```

তালিকার ওপর `for` লুপ চালালে বাড়তি কিছু লাগে না, কারণ প্রতি ধাপে একটি করে জিনিস কমে। `while` লুপের জন্য একটি **Measure** দিতে হয়। এটি `ℕ`-এর এমন একটি সংখ্যা, যা প্রতি ধাপে ছোট হয়। এমন সংখ্যা চিরকাল কমতে পারে না, তাই লুপটিকে থামতেই হয়। যে Function নিজেকেই ডাকে, তার জন্যও এমন একটি সংখ্যা দিতে হয়, যাকে বলে তার Size।

<!-- example -->
### বাস্তব উদাহরণ: প্রতি জোড়ার জন্য জুতা

এই খসড়াটি Rattle-এর Repository-তে থাকা পরীক্ষিত উদাহরণ `double` অনুসরণ করে লেখা। এটি আমাদের Crate-এর অংশ নয়, আর এটি Compile করে দেখা হয়নি:

```rattle Sketch, not compiled
#[total]
pub fn shoes(pairs: u8) -> u16
    ensures { result ≡ 2 * pairs }
{
    let (mut left, mut sum) = (pairs, 0);
    while left > 0 {
        left -= 1;
        sum += 2;
    }
    sum
}
```

```antt Sketch, not compiled
loop-left = λ now. now.sum + 2 * now.left ≡ 2 * now.args.pairs;
loop-left-measure = λ now. now.left;
```

প্রথম লাইনটি আগের পাঠের মতোই একটি Loop Invariant, আর দ্বিতীয়টি Measure। `left` প্রতি ধাপে ১ কমে, আর ০ হলে লুপ থামে। `left -= 1` না থাকলে Measure একই থাকত, আর প্রমাণটি হতো না।

<!-- mistake -->
### সাধারণ ভুল: শুধু `ensures`-এর ওপর ভরসা করা

যে Function-এ শুধু `loop {}` আছে, সেটি কখনো শেষ হয় না। তাই সে যেকোনো ফলাফলের কথা দিতে পারে, এমনকি `result ≡ 1000`-ও, আর কেউ তা ভুল দেখাতে পারবে না। যে ডাকছে তার উত্তর দরকার হলে Function-টিকে `#[total]`-ও হতে হবে।
