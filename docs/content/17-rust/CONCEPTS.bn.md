# Rust-এর ধারণাসমূহ

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

Rust-এ লেখা প্রোগ্রাম C-এর প্রোগ্রামের মতোই দ্রুত চলে। তার ওপর, অনেক ভুল Compiler ধরে ফেলে প্রোগ্রাম চলার আগেই। এখানকার ধারণাগুলো একটি টিকিট কাউন্টারের প্রোগ্রাম থেকে নেওয়া। এটি ঢাকা থেকে খুলনার একটি বাসের আসন বিক্রি করে, আর এক আসন কখনো দুবার বিক্রি করে না।

<!-- contents -->
**প্রাথমিক স্তর:** [Cargo ও Crate](#cargo-ও-crate) · [Variable ও পরিবর্তনের নিয়ম](#variable-ও-পরিবর্তনের-নিয়ম) · [Data Type](#data-type) · [Function ও Expression](#function-ও-expression) · [Ownership](#ownership) · [Borrowing ও Reference](#borrowing-ও-reference) · [String](#string) · [Struct ও Method](#struct-ও-method) · [Enum ও match](#enum-ও-match) · [Vector ও Map](#vector-ও-map)

**মধ্যম স্তর:** [Option ও Result](#option-ও-result) · [Error সামলানো](#error-সামলানো) · [Trait ও Generics](#trait-ও-generics) · [Closure ও Iterator](#closure-ও-iterator) · [Lifetime](#lifetime) · [Module ও Visibility](#module-ও-visibility) · [পরীক্ষা (Testing)](#পরীক্ষা-testing) · [Thread ও ভাগ করা তথ্য](#thread-ও-ভাগ-করা-তথ্য)

**উচ্চতর স্তর:** [Smart Pointer](#smart-pointer) · [Trait Object](#trait-object) · [Channel](#channel) · [Macro](#macro) · [Async ও Future](#async-ও-future) · [Unsafe Rust](#unsafe-rust)
<!-- /contents -->

## Cargo ও Crate
<!-- id: cargo-and-crates; level: beginner -->

**Cargo** হলো সেই টুল, যা আপনি সারাক্ষণ ব্যবহার করবেন। এটি প্রোগ্রাম তৈরি করে, চালায়, পরীক্ষা করে এবং দরকারি Package নামায়। Rust কোডের একটি Package-কে বলে **Crate**।

| কমান্ড | যা করে |
|---|---|
| `cargo new bus-counter` | নতুন প্রকল্প শুরু করে |
| `cargo run` | প্রোগ্রাম তৈরি করে চালায় |
| `cargo check` | প্রোগ্রাম তৈরি না করে শুধু ভুল খোঁজে, তাই সময় কম লাগে |
| `cargo test` | পরীক্ষাগুলো চালায় |
| `cargo clippy` | কোড আরও ভালোভাবে লেখার পরামর্শ দেয় |

প্রকল্পের বর্ণনা থাকে `Cargo.toml` ফাইলে। একটি Crate-এ থাকতে পারে একটি প্রোগ্রাম (`src/main.rs`), একটি লাইব্রেরি (`src/lib.rs`), অথবা দুটিই।

<!-- example -->
### বাস্তব উদাহরণ: এই প্রকল্পের বর্ণনা

```toml Cargo.toml
[package]
name = "bus-counter"
version = "0.1.0"
edition = "2024"
rust-version = "1.85"
```

ভাষাটির কোন সংস্করণের নিয়ম চলবে, তা ঠিক করে **Edition**। পুরোনো প্রকল্প তার নিজের Edition-ই রাখে, তাই নতুন Compiler এলেও সেটি নষ্ট হয় না।

<!-- mistake -->
### সাধারণ ভুল: `target` ফোল্ডার Git-এ জমা দেওয়া

Cargo যা কিছু তৈরি করে, সব `target/` ফোল্ডারে রাখে। এটি কয়েক গিগাবাইট পর্যন্ত বড় হতে পারে, তাই নামটি `.gitignore` ফাইলে লিখে রাখুন। তবে `Cargo.lock` অবশ্যই জমা দিন, কারণ প্রোগ্রামের প্রতিটি Package-এর সঠিক সংস্করণ সেখানেই লেখা থাকে।

## Variable ও পরিবর্তনের নিয়ম
<!-- id: variables-and-mutability; level: beginner -->

আপনি না বললে কোনো Variable-এর মান বদলানো যায় না। `let` দিয়ে লিখলে মান একই থাকে, আর `let mut` দিয়ে লিখলে বদলানো যায়। তাই `mut` দেখলেই বোঝা যায়, এই মানটির দিকে খেয়াল রাখতে হবে।

**Constant** (`const`) লিখতে হলে তার Type বলে দিতে হয়, আর মানটি প্রোগ্রাম চলার আগেই জানা থাকতে হয়। একই নামে আবার `let` লেখাও যায়। একে বলে **Shadowing**। নতুন মানটির Type আলাদাও হতে পারে।

<!-- example -->
### বাস্তব উদাহরণ: কতগুলো অনুরোধ ফিরিয়ে দেওয়া হলো

```rust src/counters.rs
let mut refused = 0;
for seat in Seat::all() {
```

এখানে বদলায় শুধু `refused`, তাই `mut` আছে শুধু সেটির সঙ্গে। `seat` প্রতিবার নতুন মান পায় `mut` ছাড়াই, কারণ লুপের প্রতিটি ধাপে নতুন একটি Variable তৈরি হয়।

<!-- mistake -->
### সাধারণ ভুল: সাবধানতার জন্য সবখানে `mut` লেখা

যেখানে `mut` লাগে না, সেখানে লিখলে Compiler সতর্ক করে। তাই শুরুতে শুধু `let` লিখুন, আর Compiler চাইলে তবেই `mut` যোগ করুন।

## Data Type
<!-- id: data-types; level: beginner -->

প্রতিটি মানের একটি নির্দিষ্ট Type থাকে। বেশির ভাগ সময় Compiler নিজেই তা বুঝে নেয়। তাই যেখানে অস্পষ্ট, শুধু সেখানে Type লিখতে হয়। তবে Function-এর বেলায় সব সময় লিখতে হয়।

| Type | যা রাখা যায় |
|---|---|
| `i32`, `i64` | পূর্ণ সংখ্যা, শূন্যের নিচেরও |
| `u8`, `u32`, `usize` | শূন্য থেকে শুরু করে পূর্ণ সংখ্যা। গোনা ও অবস্থান বোঝাতে `usize` লাগে |
| `f64` | দশমিক সংখ্যা |
| `bool`, `char` | `true` বা `false`, আর একটি অক্ষর |
| `(char, u8)` | Tuple: কয়েকটি মান একসঙ্গে |
| `[u32; 3]` | Array: মানের সংখ্যা সব সময় একই |

Rust কখনো নিজে থেকে এক ধরনের সংখ্যাকে অন্য ধরনে বদলায় না। আপনাকেই লিখতে হয় `f64::from(fare)` অথবা `fare as f64`।

<!-- example -->
### বাস্তব উদাহরণ: একটি আসনে যা যা থাকে

```rust src/ticket.rs
pub struct Seat {
    row: char,
    number: u8,
}
```

`u8`-এ ০ থেকে ২৫৫ পর্যন্ত রাখা যায়। এক সারির চারটি আসনের জন্য তা যথেষ্ট। ঋণাত্মক কোনো আসন নম্বর লেখাই সম্ভব নয়।

<!-- mistake -->
### সাধারণ ভুল: সংখ্যাকে সীমার বাইরে যেতে দেওয়া

`u8`-এ ২৫৫ থাকা অবস্থায় ১ যোগ করলে পরীক্ষার সময় প্রোগ্রাম ত্রুটি দেখিয়ে থেমে যায়। কিন্তু চূড়ান্ত সংস্করণে (`--release`) কিছু না জানিয়ে আবার ০ থেকে শুরু হয়। কোনো সংখ্যা সীমা ছাড়াতে পারে মনে হলে `checked_add` ব্যবহার করুন। তখন ভুল সংখ্যার বদলে `None` পাবেন।

## Function ও Expression
<!-- id: functions-and-expressions; level: beginner -->

Function লেখার সময় প্রতিটি ইনপুট ও ফলাফলের Type বলে দিতে হয়, যেমন `fn fare(self) -> u32`। শেষ লাইনে সেমিকোলন না থাকলে সেটিই ফলাফল। তাই `return` খুব কমই লাগে।

Rust-এ প্রায় সবকিছুই **Expression**, অর্থাৎ সেটি একটি মান ফেরত দেয়। `if`, `match`, এমনকি দ্বিতীয় বন্ধনীর ভেতরের একটি অংশও `let x =`-এর ডান পাশে বসতে পারে।

<!-- example -->
### বাস্তব উদাহরণ: খালি আসনগুলো

```rust src/coach.rs
pub fn free_seats(&self) -> impl Iterator<Item = Seat> {
    Seat::all().filter(|seat| !self.tickets.contains_key(seat))
}
```

মাঝের লাইনে সেমিকোলন নেই, তাই তার মানটিই এই Function-এর ফলাফল।

<!-- mistake -->
### সাধারণ ভুল: ফলাফলের পরে সেমিকোলন দেওয়া

সেমিকোলন দিলে মানটি ফেলে দেওয়া হয়। তখন Function ফেরত দেয় `()`, যার অর্থ "কিছুই না"। Compiler তখন বলে `expected u32, found ()`। শেষ লাইন থেকে সেমিকোলনটি তুলে দিন।

## Ownership
<!-- id: ownership; level: beginner -->

প্রতিটি মানের ঠিক একজন **মালিক** (Owner) থাকে। মালিক হতে পারে একটি Variable, অথবা বড় কোনো কিছুর ভেতরের একটি Field। মালিকের কাজ শেষ হলে Rust নিজেই মেমোরি খালি করে দেয়। এর জন্য আলাদা কোনো Garbage Collector চলে না, আপনাকেও কিছু করতে হয় না।

একটি মান অন্য Variable বা Function-কে দিয়ে দিলে সেটি সেখানে **চলে যায়** (Move)। আগের নামটি তখন আর ব্যবহার করা যায় না। তবে সংখ্যা, `bool` বা `char`-এর মতো ছোট মান চলে যায় না, সেগুলোর **কপি** হয়।

সত্যিই দুটি দরকার হলে `.clone()` লিখুন। এতে পুরো মানটির কপি হয়, তাই বড় মানের বেলায় সময় লাগে।

<!-- example -->
### বাস্তব উদাহরণ: টিকিটের মালিক এখন বাস

```rust src/coach.rs
pub fn book(&mut self, seat: Seat, ticket: Ticket) -> Result<(), BookingError> {
    if self.tickets.contains_key(&seat) {
        return Err(BookingError::SeatTaken(seat));
    }
    self.tickets.insert(seat, ticket);
    Ok(())
}
```

`ticket: Ticket`-এ কোনো `&` নেই, তাই টিকিটটি বাসের হয়ে যায়। যে কোড `book` ডেকেছে, সে একই টিকিট দিয়ে আরেকটি আসন নিতে পারে না। `cancel` ঠিক উল্টো কাজ করে, টিকিটটি ফিরিয়ে দেয়।

<!-- mistake -->
### সাধারণ ভুল: চলে যাওয়া মান আবার ব্যবহার করা

Compiler তখন বলে `borrow of moved value`, আর মানটি কোন লাইনে চলে গেছে তা-ও দেখায়। বেশির ভাগ সময় Function-টির শুধু মানটি দেখা দরকার। তাই ইনপুটের Type বদলে `&Ticket` করুন, আর ডাকার সময় `&ticket` দিন। দুই পক্ষেরই নিজের একটি করে লাগলে তবেই `.clone()` ব্যবহার করুন।

## Borrowing ও Reference
<!-- id: borrowing; level: beginner -->

**Reference** দিয়ে কোনো মান নিজের করে না নিয়েও ব্যবহার করা যায়। একে বলে **ধার নেওয়া** (Borrowing)। মালিক তখনো আগেরটিই থাকে।

- `&coach` মানে শুধু দেখার জন্য ধার নেওয়া। এমন Reference একসঙ্গে যত ইচ্ছা রাখা যায়।
- `&mut coach` মানে বদলানোর জন্য ধার নেওয়া। এটি যতক্ষণ কাজে লাগছে, ততক্ষণ আর কোনো Reference রাখা যায় না।

এই নিয়মের কারণে একজন একটি তালিকা পড়ার সময় অন্য কেউ সেটি বদলে ফেলতে পারে না। আবার কোনো Reference তার মানের চেয়ে বেশি সময় টিকে থাকে না। তাই খালি হয়ে যাওয়া মেমোরির দিকে সেটি কখনো ইশারা করে না।

<!-- example -->
### বাস্তব উদাহরণ: দেখা আর বদলানো

```rust src/coach.rs
pub fn cancel(&mut self, seat: Seat) -> Result<Ticket, BookingError> {
    self.tickets.remove(&seat).ok_or(BookingError::NotBooked(seat))
}

pub fn ticket(&self, seat: Seat) -> Option<&Ticket> {
    self.tickets.get(&seat)
}
```

`cancel` বাসের তথ্য বদলায়, তাই তার `&mut self` লাগে। `ticket` শুধু খুঁজে দেখে, তাই `&self`-ই যথেষ্ট।

<!-- mistake -->
### সাধারণ ভুল: Reference অনেকক্ষণ ধরে রাখা

ধরুন, `first` একটি তালিকা থেকে ধার নেওয়া। এটি শেষবার ব্যবহারের আগেই তালিকায় নতুন কিছু যোগ করতে চাইলে Compiler রাজি হবে না। কারণ, যোগ করতে গিয়ে পুরো তালিকাটি মেমোরির অন্য জায়গায় সরে যেতে পারে। আগে Reference-এর কাজ শেষ করুন, অথবা যেটুকু দরকার তার কপি নিন।

## String
<!-- id: strings; level: beginner -->

Rust-এ লেখা রাখার Type দুটি:

| Type | কী | কোথায় ব্যবহার করবেন |
|---|---|---|
| `String` | আপনার নিজের লেখা, যা বড় হতে পারে | Struct-এর Field, আর যে লেখা আপনি তৈরি করছেন |
| `&str` | অন্য কোনো লেখার ধার নেওয়া একটি অংশ | Function-এর ইনপুট, আর কোডের ভেতরে সরাসরি লেখা কথা |

যেখানে `&str` চাওয়া হয়, সেখানে `&String` দিলেও চলে। তাই ইনপুটে `name: &str` লিখুন, তাহলে দুই ধরনের লেখাই দেওয়া যাবে।

সব লেখা UTF-8-এ থাকে, তাই বাংলা সবখানেই কাজ করে। বাংলার একটি বর্ণ তিন বাইট জায়গা নেয়। এ কারণে `len()` দিয়ে পাওয়া যায় বাইটের সংখ্যা, আর অক্ষর গুনতে লাগে `chars().count()`।

<!-- example -->
### বাস্তব উদাহরণ: যাত্রীর নাম

```rust src/ticket.rs
pub fn new(passenger: &str, payment: Payment) -> Result<Self, BookingError> {
    let passenger = passenger.trim();
    if passenger.is_empty() || passenger.contains(',') {
        return Err(BookingError::BadName);
    }
    Ok(Ticket { passenger: passenger.to_string(), payment })
}
```

`trim` লেখাটির একটি অংশ শুধু ধার নেয়। এরপর `to_string` নতুন একটি `String` তৈরি করে, যা টিকিট নিজের কাছে রাখতে পারে।

<!-- mistake -->
### সাধারণ ভুল: অবস্থান ধরে লেখা কাটা

`&name[0..1]` লিখলে বাইট গোনা হয়। নামটি বাংলায় হলে একটি অক্ষরের মাঝখানে কাটা পড়ে, আর প্রোগ্রাম থেমে যায়। প্রথম অক্ষরটি পেতে `name.chars().next()` লিখুন।

## Struct ও Method
<!-- id: structs-and-methods; level: beginner -->

যে মানগুলো একসঙ্গে থাকা উচিত, সেগুলোকে **Struct** এক জায়গায় রাখে আর প্রতিটির একটি নাম দেয়। এর Function-গুলো লেখা হয় একটি `impl` অংশের ভেতরে:

- `&self` থাকলে Method-টি শুধু মান পড়ে, যেমন `ticket.is_paid()`।
- `&mut self` থাকলে মান বদলাতে পারে, যেমন `coach.book(…)`।
- `self` না থাকলে সরাসরি Type-এর নামে ডাকতে হয়, যেমন `Ticket::new(…)`। Rust-এ আলাদা কোনো Constructor নেই, `new` শুধু একটি প্রচলিত নাম।

`#[derive(…)]` লিখলে কিছু দরকারি ক্ষমতা Rust নিজেই লিখে দেয়। `Debug` থাকলে `{:?}` দিয়ে মান দেখানো যায়, `Clone` থাকলে কপি করা যায়, আর `PartialEq` থাকলে `==` দিয়ে তুলনা করা যায়।

<!-- example -->
### বাস্তব উদাহরণ: একটি টিকিট

```rust src/ticket.rs
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Ticket {
    passenger: String,
    payment: Payment,
}
```

Field-গুলোতে `pub` নেই। তাই প্রতিটি টিকিট `Ticket::new` দিয়েই বানাতে হয়, আর সেখানে নামটি যাচাই করা হয়।

<!-- mistake -->
### সাধারণ ভুল: সব Field সবার জন্য খুলে দেওয়া

তাহলে যেকোনো কোড টিকিটে ফাঁকা নাম বসিয়ে দিতে পারে, আর `new`-এর যাচাই কোনো কাজে আসে না। Field-গুলো আড়ালে রাখুন, আর পড়ার জন্য `passenger()`-এর মতো Method দিন।

## Enum ও match
<!-- id: enums-and-match; level: beginner -->

**Enum** এমন একটি Type, যার সম্ভাব্য মানের তালিকা নির্দিষ্ট। Rust-এ প্রতিটি মান নিজের সঙ্গে আলাদা তথ্যও রাখতে পারে। যেমন, মোবাইলে টাকা দিলে একটি নম্বর থাকে, নগদ টাকায় থাকে না।

মানটি দেখে কী করতে হবে, তা বেছে নেয় `match`। এতে প্রতিটি সম্ভাবনার কথা লিখতেই হয়। পরে নতুন একটি সম্ভাবনা যোগ করলে কোন কোন `match` বদলাতে হবে, Compiler তা দেখিয়ে দেয়। `_` মানে "বাকি সব"।

শুধু একটি সম্ভাবনা নিয়ে কাজ থাকলে `if let` লিখলে কোড ছোট হয়।

<!-- example -->
### বাস্তব উদাহরণ: টাকা দেওয়ার তিনটি উপায়

```rust src/ticket.rs
pub enum Payment {
    Cash,
    Mobile { number: String },
    Unpaid,
}
```

```rust src/ticket.rs
match self {
    Payment::Cash => write!(f, "cash"),
    Payment::Unpaid => write!(f, "unpaid"),
    Payment::Mobile { number } => write!(f, "{number}"),
}
```

`Payment::Mobile { number }` লিখলে ভেতরের নম্বরটি বের হয়ে আসে। তাই নগদ টাকার কাছে ভুল করে নম্বর চাওয়ার কোনো উপায়ই নেই।

<!-- mistake -->
### সাধারণ ভুল: আগেভাগেই `_` লেখা

`_ => …` থাকলে টাকা দেওয়ার নতুন কোনো উপায় যোগ করার পরও Compiler কিছু বলে না, আর সেটি ভুল জায়গায় গিয়ে পড়ে। নিজের Enum-এর প্রতিটি সম্ভাবনা আলাদা করে লিখুন।

## Vector ও Map
<!-- id: vectors-and-maps; level: beginner -->

| সংগ্রহ | যে কাজে লাগে | উদাহরণ |
|---|---|---|
| `Vec<T>` | এমন তালিকা, যা বড় হতে পারে | একটি ফাইলের লাইনগুলো |
| `HashMap<K, V>` | চাবি (Key) দিয়ে মান খোঁজা, তবে ক্রমের ঠিক নেই | কোন শ্রেণির কত আসন বিক্রি হলো |
| `BTreeMap<K, V>` | একই কাজ, কিন্তু চাবি অনুযায়ী সাজানো | A1 থেকে J4 পর্যন্ত টিকিট |

`list[10]` লিখলে ওই জায়গায় কিছু না থাকলে প্রোগ্রাম থেমে যায়। `list.get(10)` ফেরত দেয় একটি `Option`, তাই কিছু না থাকলে কী হবে তা আপনি ঠিক করতে পারেন।

<!-- example -->
### বাস্তব উদাহরণ: শ্রেণি অনুযায়ী আসন গোনা

```rust src/report.rs
let mut sold = HashMap::new();
for (seat, _) in self.coach.tickets() {
    *sold.entry(seat.class()).or_insert(0) += 1;
}
```

`entry(…).or_insert(0)` এই শ্রেণির গণনাটি খুঁজে বের করে, না থাকলে ০ থেকে শুরু করে। এটি একটি `&mut` Reference ফেরত দেয়, আর `*` দিয়ে তার পেছনের আসল সংখ্যাটি বদলানো হয়।

<!-- mistake -->
### সাধারণ ভুল: `HashMap`-এর ক্রমের ওপর ভরসা করা

প্রোগ্রাম প্রতিবার চালালে ক্রম বদলে যায়, তাই একই প্রতিবেদন একেকবার একেক রকম দেখাবে। `BTreeMap` ব্যবহার করুন, অথবা চাবিগুলো একটি তালিকায় নিয়ে সাজিয়ে নিন।

## Option ও Result
<!-- id: option-and-result; level: intermediate -->

Rust-এ `null` নেই। কোনো মান না-ও থাকতে পারে বোঝাতে লাগে `Option`, আর কোনো কাজ ব্যর্থ হতে পারে বোঝাতে লাগে `Result`:

- `Option<T>` হয় `Some(value)`, নয়তো `None`।
- `Result<T, E>` হয় `Ok(value)`, নয়তো `Err(error)`।

মান না থাকলে বা কাজটি ব্যর্থ হলে কী হবে, তা না বলে ভেতরের মানটি ব্যবহার করা যায় না। `match` দিয়ে সব সময়ই তা বলা যায়। আরও ছোট উপায়ও আছে:

| Method | যা করে |
|---|---|
| `unwrap_or(0)` | মান না থাকলে অন্য একটি মান নেয় |
| `map(…)` | ভেতরে মান থাকলে সেটি বদলে দেয় |
| `ok_or(error)` | `Option`-কে `Result` বানায় |

<!-- example -->
### বাস্তব উদাহরণ: যে বুকিং না-ও থাকতে পারে

```rust src/coach.rs
self.tickets.remove(&seat).ok_or(BookingError::NotBooked(seat))
```

আসনটি কেউ বুক না করে থাকলে `remove` ফেরত দেয় `None`। তখন `ok_or` সেটিকে এমন একটি ত্রুটিতে বদলে দেয়, যা থেকে কারণটি স্পষ্ট বোঝা যায়।

<!-- mistake -->
### সাধারণ ভুল: সবখানে `unwrap()` লেখা

মান না থাকলে `unwrap()` পুরো প্রোগ্রাম থামিয়ে দেয়। পরীক্ষার কোডে এতে সমস্যা নেই। আসল প্রোগ্রামে `?` বা `match` ব্যবহার করুন। যেখানে সত্যিই ব্যর্থ হওয়ার উপায় নেই, সেখানে `expect("the name is valid")` লিখলে অন্তত কারণটি লেখা থাকে।

## Error সামলানো
<!-- id: error-handling; level: intermediate -->

ত্রুটি সামলানোর সাধারণ উপায় হলো প্রশ্নবোধক চিহ্ন। `storage::load(file)?` লেখার অর্থ: ফলাফল `Ok` হলে মানটি নিয়ে এগিয়ে যাও। `Err` হলে এখনই এই Function থেকে বের হও, আর যে কোড এটি ডেকেছে, ত্রুটিটি তার হাতে দাও।

প্রোগ্রামের নিজের একটি Error Type রাখুন, যা সাধারণত একটি Enum। স্পষ্ট বার্তা দেখানোর জন্য তাতে `Display` যোগ করুন। `From` থাকলে প্রশ্নবোধক চিহ্নটি অন্য লাইব্রেরির ত্রুটিকেও আপনার নিজের ত্রুটিতে বদলে নিতে পারে।

`panic!` রাখুন প্রোগ্রামের নিজের ভুলের জন্য, ব্যবহারকারীর ভুলের জন্য নয়।

<!-- example -->
### বাস্তব উদাহরণ: কারণসহ ত্রুটি

```rust src/error.rs
impl From<io::Error> for BookingError {
    fn from(error: io::Error) -> Self {
        BookingError::File(error)
    }
}
```

```rust src/storage.rs
fs::write(path, lines.concat())?;
Ok(())
```

`fs::write` ব্যর্থ হলে একটি `io::Error` দেয়। `From` লেখা আছে বলে প্রশ্নবোধক চিহ্নটি সেটিকে `BookingError` বানিয়ে নেয়।

<!-- mistake -->
### সাধারণ ভুল: শুধু লেখা দিয়ে ত্রুটি বোঝানো

`Result<Ticket, String>` লিখতে সময় কম লাগে। কিন্তু তখন অন্য কোড শুধু লেখাটি দেখাতে পারে, আর কিছু নয়। `BookingError::SeatTaken(seat)` পেলে সে ব্যবস্থাও নিতে পারে, যেমন পরের খালি আসনটির কথা বলা।

## Trait ও Generics
<!-- id: traits-and-generics; level: intermediate -->

**Trait** হলো কিছু Method-এর তালিকা, যা একটি Type-এ থাকবে বলে কথা দেওয়া হয়। এটি TypeScript-এর Interface-এর মতো। একটি আসনকে কীভাবে লেখায় বদলাতে হবে, তা বলে দেয় `impl Display for Seat`। এরপর `println!("{seat}")` ও `seat.to_string()` দুটিই কাজ করে।

**Generics** দিয়ে একটি Function অনেক ধরনের Type নিয়ে কাজ করতে পারে। `fn cheapest<T: Priced>(items: &[T])` এমন যেকোনো কিছুর তালিকা নেয়, যার দাম আছে। আপনি যে যে Type ব্যবহার করেন, Compiler তার প্রতিটির জন্য আলাদা ও দ্রুত একটি সংস্করণ বানিয়ে নেয়।

একই তালিকায় আলাদা আলাদা Type রাখতে হলে `Box<dyn Priced>` লাগে। তখন সঠিক Method খুঁজে নেওয়া হয় প্রোগ্রাম চলার সময়।

<!-- example -->
### বাস্তব উদাহরণ: আসন যেভাবে লেখায় বদলায়

```rust src/ticket.rs
impl fmt::Display for Seat {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{}{}", self.row, self.number)
    }
}
```

`Display` ও `FromStr` দুটিই Rust-এর নিজস্ব লাইব্রেরির অংশ। `FromStr` উল্টো কাজটি করে, তাই `"C2".parse()` লেখা যায়।

<!-- mistake -->
### সাধারণ ভুল: মাত্র একটি Type-এর জন্য Trait বানানো

কয়েকটি Type-এর একই ক্ষমতা দরকার হলে, অথবা কোনো লাইব্রেরি চাইলে Trait কাজে আসে। একটিমাত্র Type-এর জন্য সাধারণ Method-ই পড়তে সহজ।

## Closure ও Iterator
<!-- id: closures-and-iterators; level: intermediate -->

**Closure** হলো নামহীন ছোট একটি Function, যেমন `|seat| seat.class()`। আশপাশের Variable-গুলো এটি ব্যবহার করতে পারে। `move` লিখলে সেগুলো ধার না নিয়ে নিজের করে নেয়।

**Iterator** একটির পর একটি মান দেয়। `filter` ও `map`-এর মতো ধাপ একটির পর একটি জুড়ে একটি শিকল বানানো হয়। শেষে `sum`, `count` বা `collect` ফলাফলটি নিয়ে আসে। তৈরি প্রোগ্রামটি হাতে লেখা লুপের মতোই দ্রুত চলে।

<!-- example -->
### বাস্তব উদাহরণ: এ পর্যন্ত আয়

```rust src/coach.rs
self.tickets
    .iter()
    .filter(|(_, ticket)| ticket.is_paid())
    .map(|(seat, _)| seat.class().fare())
    .sum()
```

ওপর থেকে নিচে পড়ুন: সব টিকিট নাও, যেগুলোর টাকা দেওয়া হয়েছে সেগুলো রাখো, প্রতিটির ভাড়া বের করো, তারপর যোগ করো।

<!-- mistake -->
### সাধারণ ভুল: যে শিকল কখনো চলেই না

Iterator অলস। কেউ মান না চাওয়া পর্যন্ত `tickets.iter().map(print)` কিছুই করে না, আর Compiler তা নিয়ে সতর্ক করে। দেখানোর মতো কোনো কাজ করতে চাইলে `for` লুপ লিখুন।

## Lifetime
<!-- id: lifetimes; level: intermediate -->

একটি Reference কতক্ষণ কাজে লাগানো যাবে, তা বোঝায় **Lifetime**। বেশির ভাগ সময় Compiler নিজেই এটি বুঝে নেয়। যেখানে বোঝার উপায় নেই, শুধু সেখানে লিখতে হয়। যেমন, কোনো Struct-এ Reference থাকলে, অথবা কোনো Function দুটি Reference নিয়ে একটি ফেরত দিলে।

`'a` শুধু একটি নাম। `struct Report<'a> { coach: &'a Coach }` লেখার অর্থ: প্রতিবেদনটি যে বাস থেকে ধার নিয়েছে, সেই বাসের চেয়ে বেশি সময় টিকতে পারবে না। Lifetime লিখলে কোনো মানের আয়ু বাড়ে না। যা এমনিতেই সত্যি, এটি শুধু তা জানায়।

`'static` মানে মানটি পুরো প্রোগ্রাম জুড়েই থাকে, যেমন কোডের ভেতরে সরাসরি লেখা কথা।

<!-- example -->
### বাস্তব উদাহরণ: যে প্রতিবেদন বাসের তথ্য ধার নেয়

```rust src/report.rs
pub struct Report<'a> {
    coach: &'a Coach,
}

impl<'a> Report<'a> {
    pub fn new(coach: &'a Coach) -> Self {
        Report { coach }
    }
```

শুধু দেখানোর জন্য ৪০টি টিকিটের কপি বানাতে হয় না। প্রতিবেদন থাকা অবস্থায় বাসটি মুছে ফেলতে চাইলে প্রোগ্রাম তৈরিই হবে না।

<!-- mistake -->
### সাধারণ ভুল: Function-এর ভেতরের Variable-এর Reference ফেরত দেওয়া

Function শেষ হলে তার ভেতরের Variable আর থাকে না। তাই সেটির Reference কোনো কিছুরই দিকে ইশারা করত না। কোনো Lifetime লিখে এর সমাধান হয় না। মানটিই ফেরত দিন, যেমন `&str`-এর বদলে `String`।

## Module ও Visibility
<!-- id: modules-and-visibility; level: intermediate -->

যে কোডগুলো একসঙ্গে থাকা উচিত, সেগুলো থাকে একটি **Module**-এ। `mod coach;` লিখলে `src/coach.rs` ফাইলটি যুক্ত হয়। আপনি `pub` না লেখা পর্যন্ত ভেতরের সবকিছু বাইরের কোডের আড়ালে থাকে।

`use` দিয়ে একটি নাম এই ফাইলে আনা যায়, আর `crate::` মানে আপনার নিজের Crate-এর একেবারে শুরু থেকে খোঁজা। অন্য প্রোগ্রাম কোন কোন নাম দেখবে, তা ঠিক করে `pub use`। নামটি কোন ফাইলে আছে, তাতে কিছু যায় আসে না।

<!-- example -->
### বাস্তব উদাহরণ: লাইব্রেরিটি বাইরে যা দেখায়

```rust src/lib.rs
mod coach;
pub mod counters;
mod error;
mod report;
pub mod storage;
mod ticket;

pub use coach::Coach;
pub use error::BookingError;
pub use report::Report;
pub use ticket::{Class, Payment, Seat, Ticket};
```

অন্য কোড শুধু `bus_counter::Ticket` লেখে। পরে `Ticket` অন্য ফাইলে সরালেও বাইরের কোথাও কিছু বদলাতে হয় না।

<!-- mistake -->
### সাধারণ ভুল: প্রতিটি ফাইলে `mod` লেখা

`mod coach;` লিখতে হয় এক জায়গায়, সাধারণত `lib.rs` বা `main.rs` ফাইলে। অন্য ফাইল থেকে Module-টি ব্যবহার করতে লিখুন `use crate::coach::Coach;`। দ্বিতীয়বার `mod coach;` লিখলে Compiler এমন একটি ফাইল খোঁজে, যা আসলে নেই।

## পরীক্ষা (Testing)
<!-- id: testing; level: intermediate -->

`#[test]` চিহ্ন দেওয়া প্রতিটি Function চালায় `cargo test`। ত্রুটির কারণে মাঝপথে থেমে গেলে পরীক্ষাটি ব্যর্থ হয়, যেমন কোনো `assert_eq!` সত্যি না হলে।

- **Unit Test** থাকে একই ফাইলে, `#[cfg(test)]` লেখা একটি Module-এর ভেতরে। এগুলো আড়ালে থাকা Function-ও ব্যবহার করতে পারে।
- **Integration Test** থাকে `tests/` ফোল্ডারে। এগুলো আপনার Crate ব্যবহার করে ঠিক অন্য কোনো প্রোগ্রামের মতো করে।

`///` দিয়ে লেখা মন্তব্যের ভেতরের উদাহরণও Rust চালিয়ে দেখে। তাই কোড বদলালে উদাহরণ পুরোনো হয়ে পড়ে থাকে না।

<!-- example -->
### বাস্তব উদাহরণ: এক আসন একবারই বিক্রি হয়

```rust tests/counter.rs
#[test]
fn a_seat_is_sold_only_once() {
    let mut coach = Coach::new("Dhaka to Khulna");
    coach.book(seat("C2"), ticket("Nusrat Jahan", Payment::Cash)).unwrap();

    let second = coach.book(seat("c2"), ticket("Rafi Islam", Payment::Cash));

    assert!(matches!(second, Err(BookingError::SeatTaken(_))));
```

কোন ত্রুটিটি এসেছে, শুধু তা-ই দেখে `matches!`। ভেতরের সবকিছু মিলিয়ে দেখতে হয় না।

<!-- mistake -->
### সাধারণ ভুল: যা ঠিকঠাক চলে, শুধু তা-ই পরীক্ষা করা

অনেক ভুল Compiler আগেই ধরে ফেলে, তাই পরীক্ষা করার জন্য বাকি থাকে আপনার প্রোগ্রামের নিয়মগুলো। বিক্রি হয়ে যাওয়া আসন, ফাঁকা নাম আর ফাইলের ভাঙা লাইন দিয়ে পরীক্ষা করুন।

## Thread ও ভাগ করা তথ্য
<!-- id: threads-and-shared-data; level: intermediate -->

প্রোগ্রামের বাকি অংশ চলার সময়ই পাশাপাশি আরেকটি কাজ করে **Thread**। `thread::spawn` একটি Thread শুরু করে, আর `join` তার ফলাফলের জন্য অপেক্ষা করে।

কয়েকটি Thread একই মান ব্যবহার করলে দুটি জিনিস লাগে:

- `Arc` থাকলে কয়েকটি Thread মিলে একটি মানের মালিক হতে পারে। শেষেরটির কাজ শেষ হলে মেমোরি খালি হয়।
- `Mutex` একবারে একটিমাত্র Thread-কে মান বদলাতে দেয়। নিজের পালা আসা পর্যন্ত `lock()` অপেক্ষা করে। ফলাফলটির কাজ শেষ হলে তালা নিজে থেকেই খুলে যায়।

এর কোনোটি ভুলে গেলে প্রোগ্রাম তৈরিই হয় না। বেশির ভাগ ভাষায় এই ভুল ধরা পড়ে কেবল ভিড়ের দিনে, যখন দুজন একই আসন পেয়ে যান।

<!-- example -->
### বাস্তব উদাহরণ: দুটি কাউন্টার, একটি বাস

```rust src/counters.rs
let coach = Arc::clone(&coach);
workers.push(thread::spawn(move || {
```

```rust src/counters.rs
// The lock opens again at the end of this line.
if coach.lock().unwrap().book(seat, ticket).is_err() {
```

`Arc::clone` বাসের কপি বানায় না, শুধু তার ঠিকানাটির কপি নেয়। দুটি কাউন্টারই ৪০টি আসনের সবগুলো বিক্রির চেষ্টা করে, আর ঠিক ৪০টি অনুরোধ ফিরিয়ে দেওয়া হয়।

<!-- mistake -->
### সাধারণ ভুল: তালা ধরে রেখে ধীর কাজ করা

আপনি যতক্ষণ তালা ধরে রাখেন, বাকি সব Thread ততক্ষণ বসে থাকে। যা দরকার তা নিয়ে তালা ছেড়ে দিন, তারপর ফাইল লিখুন বা বার্তা পাঠান।

## Smart Pointer
<!-- id: smart-pointers; level: advanced -->

**Smart Pointer** একটি মানের ঠিকানা রাখে, সঙ্গে মানটির দেখাশোনাও করে। এই তিনটি এমন কোডের জন্য, যা একটিমাত্র Thread-এ চলে:

| Type | যা করে | কখন লাগে |
|---|---|---|
| `Box<T>` | মালিক একজন। মানটি থাকে **Heap**-এ, অর্থাৎ মেমোরির সেই অংশে যেখানে যেকোনো আকারের মান রাখা যায় | যে Type নিজের ভেতরে নিজেকেই রাখে তার জন্য, অথবা `dyn` Trait-এর জন্য |
| `Rc<T>` | মালিক কয়েকজন। শেষজনের কাজ ফুরালে মেমোরি খালি করে | যে তথ্য প্রোগ্রামের কয়েকটি অংশ পড়ে |
| `RefCell<T>` | `&` দিয়েও মান বদলাতে দেয়, আর ধার নেওয়ার নিয়ম যাচাই করে প্রোগ্রাম চলার সময় | `Rc`-এর ভেতরে, তথ্যটি বদলানোরও দরকার হলে |

আগে সাধারণ মান বা Reference দিয়ে চেষ্টা করুন। কয়েকটি Thread থাকলে `Rc` ও `RefCell`-এর কাজ করে `Arc` ও `Mutex`।

<!-- example -->
### বাস্তব উদাহরণ: দুটি পর্দা, একটি সংখ্যা

```rust Playground
use std::cell::RefCell;
use std::rc::Rc;

struct Screen {
    free: Rc<RefCell<u32>>,
}

let free = Rc::new(RefCell::new(40));
let entrance = Screen { free: Rc::clone(&free) };
let counter = Screen { free: Rc::clone(&free) };

*counter.free.borrow_mut() -= 1;
println!("{}", entrance.free.borrow()); // 39
```

দুটি পর্দাই একই সংখ্যার মালিক। `Rc::clone` শুধু ঠিকানাটির কপি নেয়, আর মালিকের সংখ্যা এক বাড়ায়। `borrow_mut` দিয়ে সংখ্যাটি বদলানো যায় ওই লাইনের শেষ পর্যন্ত।

<!-- mistake -->
### সাধারণ ভুল: একই `RefCell` থেকে দুবার ধার নেওয়া

`borrow()`-এর কাজ শেষ হওয়ার আগেই `borrow_mut()` ডাকলে Compiler কিছু বলে না, কিন্তু চলার সময় প্রোগ্রাম `RefCell already borrowed` দেখিয়ে থেমে যায়। ধার নিন অল্প সময়ের জন্য, যেমন আলাদা দ্বিতীয় বন্ধনীর ভেতরে। ধার হাতে রেখে অন্য Function ডাকবেন না।

## Trait Object
<!-- id: trait-objects; level: advanced -->

একটি Function এমন যেকোনো Type নিতে পারে, যার নির্দিষ্ট একটি Trait আছে। এটি লেখার উপায় দুটি:

| | Generics: `&impl Discount` | Trait Object: `&dyn Discount` |
|---|---|---|
| সঠিক Method বেছে নেওয়া হয় | Compile করার সময় | প্রোগ্রাম চলার সময় |
| Compiler বানায় | প্রতিটি Type-এর জন্য আলাদা সংস্করণ | সব Type-এর জন্য একটিই সংস্করণ |
| এক তালিকায় রাখা যায় | একই Type-এর মান | আলাদা আলাদা Type-এর মান |

`&dyn Discount`-এ থাকে দুটি ঠিকানা। একটি মানটির, অন্যটি তার **Vtable**-এর। Vtable হলো ওই Type-এর Method-গুলোর একটি তালিকা। তাই প্রতিবার Method ডাকতে একটু ঘুরপথে যেতে হয়।

সাধারণত Generics-ই বেছে নিন। এক তালিকায় নানা Type রাখতে হলে, অথবা কোন Type আসবে তা কেবল প্রোগ্রাম চলার সময় জানা গেলে `dyn` লাগবে।

<!-- example -->
### বাস্তব উদাহরণ: এক তালিকায় নানা রকম ছাড়

```rust Playground
trait Discount {
    fn apply(&self, fare: u32) -> u32;
}

struct Student { percent: u32 }
struct EidOffer { taka: u32 }

impl Discount for Student {
    fn apply(&self, fare: u32) -> u32 { fare - fare * self.percent / 100 }
}

impl Discount for EidOffer {
    fn apply(&self, fare: u32) -> u32 { fare.saturating_sub(self.taka) }
}

let discounts: Vec<Box<dyn Discount>> =
    vec![Box::new(Student { percent: 10 }), Box::new(EidOffer { taka: 100 })];
let fare = discounts.iter().fold(850, |fare, discount| discount.apply(fare));
println!("৳{fare}"); // ৳665
```

দুটি Struct-এর আকার আলাদা হতে পারে, কিন্তু প্রতিটি `Box<dyn Discount>`-এর আকার সমান। তাই দুটিই এক তালিকায় রাখা যায়। `fold` একটি ছাড়ের পর পাওয়া ভাড়া পরের ছাড়টির হাতে তুলে দেয়।

<!-- mistake -->
### সাধারণ ভুল: যে Method `Self` ফেরত দেয়

Trait-এ `fn copy(&self) -> Self;` থাকলে Compiler বলে, `Discount` হলো `not dyn compatible`। Trait Object তার আসল Type আড়াল করে রাখে, তাই ফলাফলটি কত বড় হবে তা কারও জানা থাকে না। Generic Method থাকলেও একই ত্রুটি আসে। এমন Method-এর সঙ্গে `where Self: Sized` লিখুন। তখন Trait-টি আবার `dyn`-এর সঙ্গে চলে, শুধু ওই Method-টি ছাড়া।

## Channel
<!-- id: channels; level: advanced -->

**Channel** এক Thread থেকে আরেক Thread-এ মান পৌঁছে দেয়। Rust-এর নিজস্ব Channel আছে `std::sync::mpsc`-এ। নামটির পুরো রূপ "multiple producer, single consumer": পাঠাতে পারে অনেক Thread, কিন্তু নেয় একটি।

- `send` মানটি পুরোপুরি দিয়ে দেয়। যে পাঠাল সে আর সেটি ব্যবহার করতে পারে না, তাই কোনো তালা লাগে না।
- `recv` পরের মানটির জন্য অপেক্ষা করে। Receiver-এর ওপর `for` লুপ চালালেও তা-ই হয়, আর শেষ Sender-টি না থাকলে লুপ শেষ হয়।
- `mpsc::channel()` যত মান পাঠাবেন, সবই জমা রাখে। `mpsc::sync_channel(100)` লিখলে ১০০টি মান না পড়া অবস্থায় জমলে Sender-কে অপেক্ষা করতে হয়। তাই দ্রুত পাঠাতে থাকলেও মেমোরি ভরে যায় না।

কাজ বা ফলাফল অন্যের হাতে তুলে দিতে Channel ব্যবহার করুন। কয়েকটি Thread একই তথ্য নিয়ে কাজ করলে `Mutex` নিন।

<!-- example -->
### বাস্তব উদাহরণ: লেখার কাজ শুধু একটি Thread-এর

```rust Playground
use std::sync::mpsc;
use std::thread;

let (sender, receiver) = mpsc::channel();

for counter in 1..=2 {
    let sender = sender.clone();
    thread::spawn(move || {
        sender.send(format!("Counter {counter} sold a seat")).unwrap();
    });
}
drop(sender);

for line in receiver {
    println!("{line}"); // or write it to a file
}
```

প্রতিটি কাউন্টারের নিজের একটি Sender আছে। লাইনগুলো লেখা হয় এক জায়গা থেকে, তাই একটির সঙ্গে আরেকটি মিশে যায় না। তবে কোনটি আগে আসবে, তা প্রতিবার বদলাতে পারে।

<!-- mistake -->
### সাধারণ ভুল: প্রথম Sender-টি রেখে দেওয়া

`drop(sender)` না লিখলে দুটি কাউন্টারের কাজ শেষ হওয়ার পরও প্রথম Sender-টি থেকে যায়। লুপটি তখন চিরকাল অপেক্ষা করে, অথচ কোনো ত্রুটি দেখা যায় না। মনে হয় প্রোগ্রামটি আটকে গেছে। প্রথম Sender-টি `drop` করুন, অথবা শেষ Thread-কে দিয়ে দিন।

## Macro
<!-- id: macros; level: advanced -->

**Macro** প্রোগ্রাম Compile হওয়ার সময় আপনার হয়ে কোড লিখে দেয়। এটি ডাকতে `!` লাগে, যেমন `println!` বা `vec!`। নিজের Macro লেখা যায় `macro_rules!` দিয়ে। `match`-এর মতো এরও বাঁ পাশে থাকে একটি নকশা (Pattern), আর ডান পাশে থাকে যে কোড তার জায়গায় বসবে:

| Pattern-এ যা লেখেন | যা নেওয়া যায় |
|---|---|
| `$fare:expr` | একটি Expression, যেমন `850 + 50` |
| `$name:ident` | একটি নাম, যেমন `Business` |
| `$kind:ty` | একটি Type, যেমন `u32` |
| `$( … ),*` | এগুলোর যত খুশি, মাঝে কমা দিয়ে |

Function যা পারে না, Macro তা-ও পারে: যেকোনো সংখ্যক মান নেয়, আবার আস্ত Struct ও `impl` অংশও লিখে দেয়। Function দিয়ে কাজ চললে Function-ই লিখুন। সেটি পড়তে সহজ, আর ভুল হলে বার্তাও স্পষ্ট হয়।

<!-- example -->
### বাস্তব উদাহরণ: অল্প কথায় ভাড়ার তালিকা

```rust Playground
macro_rules! fares {
    ($($route:expr => $taka:expr),* $(,)?) => {
        std::collections::BTreeMap::from([$(($route, $taka)),*])
    };
}

let fares = fares! {
    "Khulna" => 850,
    "Sylhet" => 700,
};
println!("{}", fares["Sylhet"]); // 700
```

বাঁ পাশ প্রতিটি জোড়া খুঁজে নেয়, আর ডান পাশ লেখে `("Khulna", 850)`, এভাবে একটির পর একটি। `$(,)?` থাকায় শেষ জোড়ার পরেও কমা দেওয়া যায়। পুরো ঠিকানা `std::collections::BTreeMap` লেখা আছে বলে `use` লাইন ছাড়াও এটি সব ফাইলে কাজ করে।

<!-- mistake -->
### সাধারণ ভুল: একই ইনপুট দুবার লেখা

Macro ফলাফলের নয়, কোডের কপি বসায়। `($value:expr) => { $value + $value }` লিখলে `double!(next_ticket())` দুটি টিকিট নিয়ে ফেলে। আগে `let value = $value;` লিখে মানটি রাখুন, তারপর `value` ব্যবহার করুন।

## Async ও Future
<!-- id: async-and-futures; level: advanced -->

`async fn` ডাকলে তখনই কিছু হয় না। আপনি পান একটি **Future**, অর্থাৎ এমন একটি মান যা কাজটির বর্ণনা দেয়। JavaScript-এর Promise সঙ্গে সঙ্গে শুরু হয়ে যায়, কিন্তু Future চলে কেবল কেউ তাকে **Poll** করলে, অর্থাৎ এগিয়ে যেতে বললে। তার উত্তর হয় দুই রকম:

- `Poll::Ready(value)`: কাজ শেষ।
- `Poll::Pending`: এখনো অপেক্ষা করতে হবে, যেমন নেটওয়ার্কের জন্য। এগোনোর সময় হলে সে তার **Waker**-কে ডাকবে।

`.await` আরেকটি Future-কে Poll করে তার মানের জন্য অপেক্ষা করে। সবচেয়ে বাইরের Future-টিকে Poll করে একটি **Runtime**। কোনো Waker না ডাকা পর্যন্ত সেটি ঘুমিয়ে থাকে। Rust-এর নিজস্ব লাইব্রেরিতে কোনো Runtime নেই, তাই বেশির ভাগ প্রকল্পে Tokio নামের Crate ব্যবহার করা হয়। এভাবে অল্প কয়েকটি Thread হাজার হাজার সংযোগ সামলাতে পারে, যেগুলোর বেশির ভাগ সময় কাটে অপেক্ষায়।

<!-- example -->
### বাস্তব উদাহরণ: ডাকলেই কাজ শুরু হয় না

```rust Playground
async fn fare(seat: &str) -> u32 {
    println!("Looking up {seat}");
    850
}

let work = fare("C2"); // prints nothing
println!("Nothing has happened yet");
println!("৳{}", block_on(work)); // now it runs
```

`block_on` একটি Future শেষ না হওয়া পর্যন্ত সেটিকে Poll করে। এমন Function Runtime-এর সঙ্গেই আসে। Tokio-তে সাধারণত `async fn main()`-এর ওপরে `#[tokio::main]` লিখতে হয়, তারপর `fare("C2").await`।

<!-- mistake -->
### সাধারণ ভুল: Thread আটকে রাখা

`async fn`-এর ভেতরে `std::thread::sleep` বা লম্বা কোনো হিসাব থাকলে Thread-টি ছাড়া পায় না। ওই Thread-এর বাকি সব Future তখন থেমে থাকে। Tokio-তে `tokio::time::sleep(…).await` লিখুন, আর লম্বা হিসাব দিন `tokio::task::spawn_blocking`-কে।

## Unsafe Rust
<!-- id: unsafe-rust; level: advanced -->

Compiler সবকিছু যাচাই করতে পারে না, যেমন C-তে লেখা কোনো লাইব্রেরি থেকে আসা একটি ঠিকানা। `unsafe` লিখলে সেই যাচাইয়ের দায়িত্ব আপনার। এতে পাঁচটি কাজের অনুমতি মেলে:

- **Raw Pointer** (`*const T` বা `*mut T`) দিয়ে মান পড়া বা লেখা। এটি এমন একটি ঠিকানা, যার কোনো নিশ্চয়তা নেই
- `unsafe` চিহ্ন দেওয়া Function ডাকা
- `static mut` Variable ব্যবহার করা
- `union`-এর Field পড়া
- `unsafe` Trait বাস্তবায়ন করা, যেমন `Send`

বাকি সব যাচাই আগের মতোই চলে: Type, Borrow Checker এবং `list[i]`-এর সীমা।

`unsafe` অংশটি ছোট রাখুন, আর তার চারপাশে এমন একটি নিরাপদ Function দিন, যা সব শর্ত যাচাই করে। অংশটি কেন ঠিক আছে, তা লিখুন `// SAFETY:` মন্তব্যে।

<!-- example -->
### বাস্তব উদাহরণ: এক তালিকার দুই অংশ একসঙ্গে বদলানো

```rust Playground
fn split(seats: &mut [u32], middle: usize) -> (&mut [u32], &mut [u32]) {
    let length = seats.len();
    assert!(middle <= length);
    let start = seats.as_mut_ptr();

    // SAFETY: both parts lie inside the slice, and they don't overlap
    unsafe {
        (
            std::slice::from_raw_parts_mut(start, middle),
            std::slice::from_raw_parts_mut(start.add(middle), length - middle),
        )
    }
}
```

অংশ দুটি যে আলাদা, Borrow Checker তা বোঝে না। তাই একই তালিকার দুটি `&mut` সে মানে না। এখানে `assert!` সেটি নিশ্চিত করে, ফলে যে কোড এই Function ডাকে তার `unsafe` লাগে না। Rust-এর নিজস্ব লাইব্রেরিতে এই Function আগে থেকেই আছে: `split_at_mut`।

<!-- mistake -->
### সাধারণ ভুল: চলছে বলেই ঠিক ভাবা

`unsafe` অংশে নিয়ম ভাঙলে তাকে বলে **Undefined Behavior**। প্রোগ্রামটি আজ ঠিকঠাক চলতে পারে, আবার পরের পরিবর্তনে বা `--release` সংস্করণে তথ্য নষ্ট করতে পারে। সাধারণ পরীক্ষায় এটি প্রায়ই ধরা পড়ে না। `cargo +nightly miri test` লিখলে পরীক্ষাগুলো Miri দিয়ে চলে। এই টুল এমন অনেক ভুল খুঁজে বের করে।
