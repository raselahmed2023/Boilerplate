// Oral exam questions for each lesson, with an answer to say aloud.
export default {
  "crate-structure": [
    {
      q: ["What is a crate, and what are the main folders of a Rattle crate?", "Crate কী, আর একটি Rattle Crate-এর প্রধান ফোল্ডারগুলো কী কী?"],
      a: ["A crate is one library or one program. In Rattle, `src/` holds the code with its contracts, `specs/` holds the definitions that the contracts use, and `proofs/` holds the proofs. The file `BUILD.bazel` says how to build it.", "একটি Library বা একটি প্রোগ্রামকে Crate বলে। Rattle-এ `src/`-এ থাকে কোড ও তার Contract, `specs/`-এ থাকে Contract-এ ব্যবহৃত সংজ্ঞা, আর `proofs/`-এ থাকে প্রমাণ। Crate-টি কীভাবে তৈরি হবে, তা লেখা থাকে `BUILD.bazel` ফাইলে।"],
    },
    {
      q: ["Why is it useful to keep the promises and the proofs apart?", "প্রতিশ্রুতি ও প্রমাণ আলাদা রাখলে কী সুবিধা হয়?"],
      a: ["Somebody who uses the crate reads only the contracts and `specs/`, which are short. The proofs can be long and hard, but a machine checks them, so no reader has to. You can also rewrite a proof without changing what the crate promises.", "যিনি Crate-টি ব্যবহার করেন, তিনি শুধু Contract ও `specs/` পড়েন, আর এগুলো ছোট। প্রমাণ লম্বা ও কঠিন হতে পারে, কিন্তু তা যাচাই করে যন্ত্র, পাঠককে করতে হয় না। আবার Crate-এর প্রতিশ্রুতি না বদলেও প্রমাণ নতুন করে লেখা যায়।"],
    },
  ],
  "rust-like-syntax": [
    {
      q: ["What would a Rust programmer recognize in Rattle, and what is new?", "Rust জানা কেউ Rattle-এ কী কী চিনতে পারবেন, আর নতুন কী পাবেন?"],
      a: ["Most of the syntax is the same: `struct`, `enum`, `match`, traits and `let mut` look as they do in Rust. New are the contracts with `requires` and `ensures`, and the proofs behind them. So the code can show before it runs that it keeps its promises.", "বেশির ভাগ Syntax একই: `struct`, `enum`, `match`, Trait ও `let mut` দেখতে Rust-এর মতোই। নতুন হলো `requires` ও `ensures` দিয়ে লেখা Contract এবং তার প্রমাণ। তাই কোড চলার আগেই দেখানো যায় যে সেটি কথা রাখবে।"],
    },
    {
      q: ["What does `#![dialect(Rust)]` change, and when would you use it?", "`#![dialect(Rust)]` লিখলে কী বদলায়, আর কখন তা ব্যবহার করবেন?"],
      a: ["The file then behaves like Rust: a wrong index stops the program at run time, so I don't need a proof for it. That's an easy way to begin or to bring over existing Rust code. In return, such a mistake shows up only when the program runs.", "ফাইলটি তখন Rust-এর মতো আচরণ করে: ভুল Index হলে চলার সময় প্রোগ্রাম থেমে যায়, তাই তার জন্য প্রমাণ লাগে না। শেখা শুরু করতে বা আগের Rust কোড আনতে এটি সহজ উপায়। বিনিময়ে এমন ভুল ধরা পড়ে কেবল প্রোগ্রাম চলার সময়।"],
    },
  ],
  "borrow-checker": [
    {
      q: ["What does the borrow checker do?", "Borrow Checker কী করে?"],
      a: ["It makes sure that a value has either many readers or one writer, but never both at once. So nobody reads a value while somebody else changes it. It does this while the code is compiled, so it costs no time when the program runs.", "একটি মানের হয় অনেক পাঠক, নয়তো একজন লেখক থাকবে, দুটি একসঙ্গে কখনো নয়, এটি সে নিশ্চিত করে। তাই একজন মানটি বদলানোর সময় অন্য কেউ তা পড়ে না। কাজটি হয় কোড Compile করার সময়, তাই প্রোগ্রাম চলার সময় বাড়তি সময় লাগে না।"],
    },
    {
      q: ["What is Polonius, and what is better about it?", "Polonius কী, আর এর সুবিধা কোথায়?"],
      a: ["Polonius is a newer design for the borrow checker from the Rust project, and Rattle follows it. It looks at each path through the code separately. If one branch returns a borrow, the other branch can still use the value.", "Polonius হলো Rust প্রকল্পের Borrow Checker-এর একটি নতুন নকশা, আর Rattle এটিই অনুসরণ করে। এটি কোডের প্রতিটি পথ আলাদা করে দেখে। তাই এক শাখায় ধার নেওয়া মান ফেরত দিলেও অন্য শাখায় মূল মানটি ব্যবহার করা যায়।"],
    },
  ],
  "linear-drop-copy": [
    {
      q: ["What is a linear type?", "Linear Type কী?"],
      a: ["It's a type whose values must be used up exactly once. You can't copy them, and you can't forget them. For example, a `Reservation` in a shop has to end with `sell` or `cancel`, or the code doesn't compile.", "এটি এমন Type, যার প্রতিটি মান ঠিক একবার ব্যবহার করে শেষ করতে হয়। মানটি কপি করা যায় না, আবার ভুলেও যাওয়া যায় না। যেমন দোকানের একটি `Reservation`-এর শেষে `sell` অথবা `cancel` থাকতেই হবে, নইলে কোড Compile হয় না।"],
    },
    {
      q: ["How do types in Rust and in Rattle differ when a value is no longer used?", "একটি মানের কাজ ফুরিয়ে গেলে Rust ও Rattle-এর Type-এর আচরণে পার্থক্য কী?"],
      a: ["In Rust, you may simply forget a value, and the compiler cleans it up. In Rattle, that's allowed only if the type has `Drop` or `Copy`. Without them the type is linear, and forgetting the value is an error. So Rattle can make sure that a task is really finished.", "Rust-এ একটি মান এমনিই ফেলে রাখা যায়, Compiler তা গুছিয়ে নেয়। Rattle-এ তা করা যায় কেবল Type-টিতে `Drop` বা `Copy` থাকলে। না থাকলে Type-টি Linear, আর মান ভুলে যাওয়া ত্রুটি। তাই কোনো কাজ যে সত্যিই শেষ হয়েছে, Rattle তা নিশ্চিত করতে পারে।"],
    },
  ],
  "unproved-vs-verified": [
    {
      q: ["What is the difference between a verified build and a build with `--unproved`?", "প্রমাণসহ Build আর `--unproved` দিয়ে করা Build-এর পার্থক্য কী?"],
      a: ["A verified build checks every proof and fails if just one is missing. With `--unproved`, all proofs are skipped, so the build is fast but guarantees nothing. I'd use it only while I try things out.", "প্রমাণসহ Build প্রতিটি প্রমাণ যাচাই করে, আর একটি প্রমাণও বাদ পড়লে ব্যর্থ হয়। `--unproved` দিলে সব প্রমাণ বাদ যায়, তাই Build দ্রুত হয় কিন্তু কোনো নিশ্চয়তা থাকে না। আমি এটি শুধু পরীক্ষা-নিরীক্ষার সময় ব্যবহার করব।"],
    },
    {
      q: ["Why can code without `unsafe` still damage memory in an `--unproved` build?", "`--unproved` Build-এ `unsafe` ছাড়া লেখা কোডও মেমোরি নষ্ট করতে পারে কেন?"],
      a: ["In Rust, a check at run time stops a wrong index. Rattle leaves this check out, because a proof is supposed to show that the index is right. If the proof is skipped too, nothing protects the program, and it can write outside of a list.", "Rust-এ ভুল Index হলে চলার সময়ের যাচাই প্রোগ্রামকে থামায়। Rattle সেই যাচাই রাখে না, কারণ Index যে ঠিক তা প্রমাণ থেকেই জানা যাওয়ার কথা। প্রমাণও বাদ দিলে রক্ষা করার মতো কিছু থাকে না, আর প্রোগ্রাম তালিকার বাইরে লিখে ফেলতে পারে।"],
    },
  ],
  "function-contracts": [
    {
      q: ["What is a function contract?", "Function-এর Contract কী?"],
      a: ["It says what a function needs and what it gives back. `requires` has to be true before the call, and `ensures` is true afterwards. A discount, for example, can require `percent ≤ 100` and ensure `result ≤ total`.", "একটি Function-এর কী দরকার এবং সে কী ফেরত দেবে, তা লেখা থাকে Contract-এ। `requires` সত্য হতে হয় ডাকার আগে, আর `ensures` সত্য হয় কাজ শেষ হলে। যেমন ছাড় হিসাবের Function চাইতে পারে `percent ≤ 100`, আর কথা দিতে পারে `result ≤ total`।"],
    },
    {
      q: ["How do you notice that a contract promises too little?", "একটি Contract যে খুব কম প্রতিশ্রুতি দিচ্ছে, তা কীভাবে বুঝবেন?"],
      a: ["I ask whether a wrong function could also meet it. If a sort function only promises a sorted result, it could return an empty list. A better contract also says that the result holds the same items as before.", "ভেবে দেখি, কোনো ভুল Function-ও তা মেনে চলতে পারে কি না। তালিকা সাজানোর Function যদি শুধু সাজানো ফলাফলের কথা দেয়, তাহলে সে ফাঁকা তালিকাও ফেরত দিতে পারে। ভালো Contract এটাও বলে যে ফলাফলে আগের সব জিনিসই থাকবে।"],
    },
  ],
  "antt-specifications": [
    {
      q: ["What is a specification?", "Specification কী?"],
      a: ["It describes the right answer in the language of mathematics, and it's usually simpler than the code. In Rattle it's written in AnTT. For a discount it says `total - total * percent / 100`, and the contract promises that the code returns exactly that.", "এটি গণিতের ভাষায় সঠিক উত্তরের বর্ণনা, আর সাধারণত মূল কোডের চেয়ে সহজ। Rattle-এ তা লেখা হয় AnTT-তে। যেমন ছাড়ের জন্য এতে লেখা থাকে `total - total * percent / 100`, আর Contract কথা দেয় যে কোড ঠিক সেটিই ফেরত দেবে।"],
    },
    {
      q: ["Can a proven program still do the wrong thing?", "প্রমাণিত একটি প্রোগ্রামও কি ভুল কাজ করতে পারে?"],
      a: ["Yes, if the specification is wrong. The proof only shows that the code matches it. On `ℕ`, for example, a minus never goes below zero, so a formula can mean something else than you think. That's why people should read specifications carefully.", "হ্যাঁ, যদি Specification-ই ভুল হয়। প্রমাণ শুধু দেখায় যে কোড তার সঙ্গে মেলে। যেমন `ℕ`-এ বিয়োগফল কখনো শূন্যের নিচে নামে না, তাই একটি সূত্রের অর্থ আপনার ভাবনার চেয়ে আলাদা হতে পারে। এ জন্য Specification মন দিয়ে পড়া দরকার।"],
    },
  ],
  "antt-proofs-and-tactics": [
    {
      q: ["What is a goal, and what is a tactic?", "Goal কী, আর Tactic কী?"],
      a: ["A goal is a fact that has to be proven, and the compiler creates goals from every contract. A tactic is a tool that looks for the proof by itself. For example, `omega` handles goals about adding, subtracting and comparing numbers.", "যে কথাটি প্রমাণ করতে হবে, তা-ই Goal। Compiler প্রতিটি Contract থেকে Goal তৈরি করে। Tactic হলো এমন একটি টুল, যা নিজে থেকেই প্রমাণ খোঁজে। যেমন সংখ্যার যোগ, বিয়োগ ও তুলনার Goal সামলায় `omega`।"],
    },
    {
      q: ["How would you prove something about a function that contains an `if`?", "যে Function-এ `if` আছে, তার সম্পর্কে কিছু কীভাবে প্রমাণ করবেন?"],
      a: ["I'd split the proof into two cases with `elim`, one for each branch. In the first case the test is true, in the second it's false, and each case can use that fact. A tactic such as `grind_qf` can then often finish both.", "`elim` দিয়ে প্রমাণটি দুই ভাগ করব, কোডের প্রতিটি শাখার জন্য একটি। প্রথমটিতে শর্তটি সত্য, দ্বিতীয়টিতে মিথ্যা, আর প্রতিটি শাখায় সেই তথ্য কাজে লাগানো যায়। এরপর `grind_qf`-এর মতো Tactic প্রায়ই দুটিই শেষ করে দেয়।"],
    },
  ],
  "proof-obligations": [
    {
      q: ["What is a proof obligation?", "Proof Obligation কী?"],
      a: ["It's a fact that you must prove because an operation could go wrong. For `items[i]`, you prove that `i` is inside the list. For `a - b`, you prove that the result fits into the type, so it isn't below zero for a `u32`.", "কোনো কাজে ভুল হওয়ার সুযোগ থাকলে যে কথাটি প্রমাণ করতেই হয়, তা-ই Proof Obligation। যেমন `items[i]`-এর জন্য প্রমাণ করতে হয় `i` তালিকার ভেতরেই আছে। আর `a - b`-এর জন্য প্রমাণ করতে হয় ফলাফল Type-এর সীমার মধ্যে থাকে, অর্থাৎ `u32` হলে শূন্যের নিচে নামে না।"],
    },
    {
      q: ["What is the difference between a test, a check at run time and a proof?", "পরীক্ষা (Test), চলার সময়ের যাচাই ও প্রমাণের মধ্যে পার্থক্য কী?"],
      a: ["A test tries a few inputs. A check at run time finds a mistake only at the moment when it happens. A proof covers every possible input before the program starts, and it costs no time later. In return, it's much more work to write.", "পরীক্ষায় অল্প কয়েকটি মান দিয়ে দেখা হয়। চলার সময়ের যাচাই ভুল ধরে কেবল ভুলটি ঘটার মুহূর্তে। প্রমাণ প্রোগ্রাম চলার আগেই সম্ভাব্য সব মানের কথা বলে দেয়, পরে কোনো সময়ও নেয় না। তবে তা লিখতে অনেক বেশি পরিশ্রম লাগে।"],
    },
  ],
  "verified-unsafe": [
    {
      q: ["What does the keyword `unsafe` mean?", "`unsafe` শব্দটির অর্থ কী?"],
      a: ["It marks code whose safety the borrow checker can't see by itself, such as work with raw pointers. It doesn't mean that the code is wrong. It means that somebody else has to make sure: in Rust the programmer promises it, and in Rattle they prove it.", "যে কোড নিরাপদ কি না Borrow Checker একা বুঝতে পারে না, তা এটি দিয়ে চিহ্নিত করা হয়, যেমন Raw Pointer-এর কাজ। এর মানে এই নয় যে কোডটি ভুল। মানে হলো, নিশ্চয়তা অন্য কাউকে দিতে হবে: Rust-এ প্রোগ্রামার কথা দেন, আর Rattle-এ প্রমাণ করেন।"],
    },
    {
      q: ["Why is a proof better than a comment next to an `unsafe` block?", "`unsafe` ব্লকের পাশে মন্তব্য লেখার চেয়ে প্রমাণ ভালো কেন?"],
      a: ["A comment can be wrong, and nobody notices when the code around it changes. A proof is checked again with every verified build. If a later change breaks the rule, the build fails before the program can damage any memory.", "মন্তব্য ভুল হতে পারে, আর আশপাশের কোড বদলালেও কেউ তা খেয়াল করেন না। প্রমাণ কিন্তু প্রতিটি প্রমাণসহ Build-এ নতুন করে যাচাই হয়। পরে কোনো পরিবর্তনে নিয়ম ভাঙলে প্রোগ্রাম মেমোরি নষ্ট করার আগেই Build ব্যর্থ হয়।"],
    },
  ],
  "trait-laws-and-named-impls": [
    {
      q: ["What is a trait, and what does a law add to it?", "Trait কী, আর Law এতে কী যোগ করে?"],
      a: ["A trait lists functions that several types can offer, such as `charge` for a delivery rate. A law adds a fact that every implementation has to prove, for example that no charge is above 200. So the trait promises not only a name, but also a behavior.", "বিভিন্ন Type যেসব কাজ করতে পারে, তার তালিকা হলো Trait, যেমন ডেলিভারির খরচের জন্য `charge`। Law যোগ করে এমন একটি তথ্য, যা প্রতিটি Impl-কে প্রমাণ করতে হয়, যেমন কোনো খরচ ২০০-এর বেশি নয়। তাই Trait শুধু নাম নয়, আচরণেরও প্রতিশ্রুতি দেয়।"],
    },
    {
      q: ["Why does `grand_total` need the law about the delivery charge?", "`grand_total`-এর ডেলিভারি খরচের Law-টি দরকার হয় কেন?"],
      a: ["It adds the price and the charge, and it has to prove that the sum fits into `u32`. It works with every rate, so it can't know the exact charge. But the law says that no charge is above 200, and with a limit on the price that's enough.", "এটি দাম ও খরচ যোগ করে, আর যোগফল যে `u32`-এর সীমার মধ্যে থাকে তা প্রমাণ করতে হয়। এটি সব ধরনের খরচের নিয়ম নিয়ে কাজ করে, তাই ঠিক কত খরচ তা জানে না। কিন্তু Law বলে, কোনো খরচ ২০০-এর বেশি নয়। দামেরও একটি সীমা থাকায় এটুকুই যথেষ্ট।"],
    },
  ],
  "invariants-and-models": [
    {
      q: ["What is the invariant of a type, and what is it good for?", "একটি Type-এর Invariant কী, আর এটি কী কাজে লাগে?"],
      a: ["It's a fact that is true for every value of the type, for example that the number of earrings is even. In Rattle, I write it as a `ghost` field. Whoever creates or changes the value proves it. Everyone else can rely on it, so I don't have to repeat the same `requires` in many functions.", "এটি এমন একটি কথা, যা ওই Type-এর প্রতিটি মানের জন্য সত্য, যেমন কানের দুলের সংখ্যা জোড়। Rattle-এ আমি তা `ghost` Field হিসেবে লিখি। যে কোড মান তৈরি করে বা বদলায়, প্রমাণের দায়িত্ব তার। বাকি সবাই এর ওপর ভরসা করতে পারে, তাই অনেক Function-এ একই `requires` বারবার লিখতে হয় না।"],
    },
    {
      q: ["What is a model, and why don't contracts speak of the fields directly?", "Model কী, আর Contract সরাসরি Field-গুলোর কথা বলে না কেন?"],
      a: ["A model is the mathematical value that stands for a type in contracts. A `Stock` appears as a number there, although it's a struct in the code. If contracts used the fields, every caller would depend on them. With a model, I can change the inside of the type later, and the promises to the callers stay the same.", "Contract-এ একটি Type-এর জায়গায় যে গাণিতিক মান বসে, সেটিই তার Model। কোডে `Stock` একটি Struct, কিন্তু Contract-এ সেটি একটি সংখ্যা। Contract সরাসরি Field ব্যবহার করলে যারা Type-টি ব্যবহার করে, তারা সবাই সেই Field-গুলোর ওপর নির্ভর করত। Model থাকলে পরে Type-এর ভেতরটা বদলানো যায়, অথচ প্রতিশ্রুতি একই থাকে।"],
    },
  ],
  "loop-invariants": [
    {
      q: ["What is a loop invariant, and what do you have to prove about it?", "Loop Invariant কী, আর এটি নিয়ে কী কী প্রমাণ করতে হয়?"],
      a: ["It's a fact that is true at the start of every round of a loop. I prove three things: it's true before the first round, each round keeps it true, and at the end it leads to the promise of the function. It works like a proof by induction in mathematics, so it covers any number of rounds.", "এটি এমন একটি কথা, যা লুপের প্রতিটি ধাপের শুরুতে সত্য। আমি তিনটি জিনিস প্রমাণ করি: প্রথম ধাপের আগে এটি সত্য, প্রতিটি ধাপের পরেও সত্য থাকে, আর শেষে এটি থেকেই Function-এর প্রতিশ্রুতি পাওয়া যায়। এটি গণিতের আরোহ পদ্ধতির (Induction) মতো কাজ করে, তাই ধাপ যত খুশি হতে পারে।"],
    },
    {
      q: ["How do you find a good loop invariant?", "ভালো একটি Loop Invariant কীভাবে খুঁজে বের করবেন?"],
      a: ["I look at the end first and ask what I need there. Then I describe the middle: what is done already, together with what is still left, gives the whole. For a counter, that is the number so far plus the large orders in the rest of the list. If a proof fails, a fact is usually missing, for example that a number fits into its type.", "আগে শেষটা দেখি এবং ভাবি, সেখানে আমার কী দরকার। তারপর মাঝের অবস্থাটা বর্ণনা করি: যতটুকু হয়েছে আর যতটুকু বাকি, দুটি মিলে পুরোটা হয়। গোনার বেলায় সেটি হলো এ পর্যন্ত পাওয়া সংখ্যা আর তালিকার বাকি অংশের বড় অর্ডার। প্রমাণ না হলে সাধারণত কোনো তথ্য বাদ পড়ে, যেমন সংখ্যাটি যে তার Type-এর সীমার মধ্যে থাকে।"],
    },
  ],
  "termination": [
    {
      q: ["What is the difference between partial and total correctness?", "Partial Correctness ও Total Correctness-এর মধ্যে পার্থক্য কী?"],
      a: ["Partial correctness means that the result is right if the function returns. Total correctness means that it also really returns. In Rattle, `ensures` alone gives me the first one. With `#[total]`, I also get the second one, and the function can't panic either. The difference matters, because a function that hangs never gives a wrong result.", "Partial Correctness মানে, Function শেষ হলে ফলাফল ঠিক। Total Correctness মানে, Function-টি সত্যিই শেষও হয়। Rattle-এ শুধু `ensures` থেকে প্রথমটি পাই। `#[total]` থাকলে দ্বিতীয়টিও পাই, আর তখন Function Panic-ও করতে পারে না। পার্থক্যটি জরুরি, কারণ যে Function আটকে থাকে, সে কখনো ভুল ফলাফল দেয় না।"],
    },
    {
      q: ["How do you prove that a `while` loop ends?", "একটি `while` লুপ যে থামবে, তা কীভাবে প্রমাণ করবেন?"],
      a: ["I name a measure, a natural number that gets smaller in every round. For a loop that walks through a list, that is the length of the list minus the index. Natural numbers have nothing below zero, so only a limited number of rounds is possible. If no such number exists, that is often a sign of a mistake in the loop.", "আমি একটি Measure ঠিক করি, অর্থাৎ এমন একটি স্বাভাবিক সংখ্যা যা প্রতি ধাপে ছোট হয়। লুপটি একটি তালিকা ধরে এগোলে সেটি হলো তালিকার দৈর্ঘ্য থেকে Index বাদ দিলে যা থাকে। স্বাভাবিক সংখ্যা শূন্যের নিচে নামে না, তাই ধাপের সংখ্যা সীমিত। এমন সংখ্যা খুঁজে না পেলে অনেক সময় বুঝতে হবে, লুপেই ভুল আছে।"],
    },
  ],
};
