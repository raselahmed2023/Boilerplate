export default {
  "crate-structure": [
    {
      q: ["You want to know what a crate promises. What do you read?", "একটি Crate কী কথা দেয়, তা জানতে কী পড়বেন?"],
      a: [["The contracts and `specs/`", "Contract ও `specs/`"], ["`proofs/`", "`proofs/`"], ["`BUILD.bazel`", "`BUILD.bazel`"]],
      why: ["AnTT checks the proofs for you, so you don't have to read them.", "প্রমাণগুলো AnTT-ই যাচাই করে, তাই আপনাকে পড়তে হয় না।"],
    },
    {
      q: ["You write a small helper fact that only one proof uses. Which folder does it belong in?", "আপনি ছোট একটি সহায়ক তথ্য লিখলেন, যা শুধু একটি প্রমাণে লাগে। এটি কোন ফোল্ডারে রাখবেন?"],
      a: ["`proofs/`", "`specs/`", "`src/`"],
      why: ["`specs/` holds what readers of a contract need. This fact is only for the proof.", "Contract পড়তে যা লাগে, তা থাকে `specs/`-এ। এই তথ্যটি শুধু প্রমাণের জন্য।"],
    },
    {
      q: ["A contract mentions the definition `after_discount`. Why does it stand in `specs/` and not in `proofs/`?", "একটি Contract-এ `after_discount` সংজ্ঞাটির উল্লেখ আছে। এটি `proofs/`-এ না রেখে `specs/`-এ রাখা হয় কেন?"],
      a: [["Readers of the contract need it", "Contract যিনি পড়েন, তাঁর এটি দরকার"], ["AnTT can't read files in `proofs/`", "`proofs/`-এর ফাইল AnTT পড়তে পারে না"], ["It has to run as fast as the code", "এটিকে কোডের মতোই দ্রুত চলতে হয়"]],
      why: ["Contracts and `specs/` together say what the crate promises. Nobody has to open the proofs.", "Crate কী প্রতিশ্রুতি দেয়, তা বোঝা যায় Contract ও `specs/` থেকে। প্রমাণ খুলে দেখতে হয় না।"],
    },
  ],
  "rust-like-syntax": [
    {
      q: ["What does Rattle do at run time when an index is wrong?", "প্রোগ্রাম চলার সময় Index ভুল হলে Rattle কী করে?"],
      a: [["It has no check, because it wants a proof beforehand", "কোনো যাচাই করে না, কারণ আগেই প্রমাণ চায়"], ["It stops the program, like Rust", "Rust-এর মতো প্রোগ্রাম থামায়"], ["It uses the last item", "শেষ জিনিসটি নেয়"]],
      why: ["If you want Rust's behavior, write `#![dialect(Rust)]` at the top.", "Rust-এর মতো আচরণ চাইলে শুরুতে `#![dialect(Rust)]` লিখুন।"],
    },
    {
      q: ["`line_total` multiplies price and quantity. What is `total` after `let total = discounted(line_total(850, 2), 10);`?", "`line_total` দাম ও সংখ্যা গুণ করে। `let total = discounted(line_total(850, 2), 10);` চালানোর পর `total` কত?"],
      a: ["`1530`", "`1700`", "`170`"],
      why: ["Two bags cost 1700. Ten percent of that is 170, and 1700 minus 170 is 1530.", "দুটি ব্যাগের দাম ১৭০০। তার দশ শতাংশ হলো ১৭০, আর ১৭০০ থেকে ১৭০ বাদ দিলে ১৫৩০।"],
    },
    {
      q: ["Somebody writes `let bags = Stock::new(24);` and then calls `bags.reserve(2)`. Why does the compiler refuse it?", "কেউ `let bags = Stock::new(24);` লিখে তারপর `bags.reserve(2)` ডাকলেন। Compiler তা মানে না কেন?"],
      a: [["Without `mut`, the stock can't change", "`mut` না থাকলে মজুত বদলানো যায় না"], ["Without `return`, there is no result", "`return` না থাকলে ফলাফল পাওয়া যায় না"], ["The number 24 doesn't fit into `u32`", "২৪ সংখ্যাটি `u32`-তে আঁটে না"]],
      why: ["`reserve` changes the number of bags, so the value has to be created with `let mut`.", "`reserve` ব্যাগের সংখ্যা বদলায়, তাই মানটি `let mut` দিয়ে তৈরি করতে হয়।"],
    },
  ],
  "borrow-checker": [
    {
      q: ["How many writers can borrow a value at the same time?", "একসঙ্গে কয়জন একটি মান বদলানোর জন্য ধার নিতে পারে?"],
      a: [["One", "একজন"], ["As many as you like", "যতজন ইচ্ছা"], ["Two", "দুজন"]],
      why: ["Either many readers with `&`, or one writer with `&mut`.", "হয় `&` দিয়ে অনেক পাঠক, নয় `&mut` দিয়ে একজন লেখক।"],
    },
    {
      q: ["You write a method that only tells how many bags are left. How should it borrow the stock?", "আপনি এমন একটি Method লিখছেন, যা শুধু জানায় কয়টি ব্যাগ বাকি আছে। এটি মজুত ধার নেবে কীভাবে?"],
      a: [["With `&self`", "`&self` দিয়ে"], ["With `&mut self`", "`&mut self` দিয়ে"], ["With `let mut`", "`let mut` দিয়ে"]],
      why: ["The method only looks, so a reader's borrow is enough. `&mut self` is for changes.", "Method-টি শুধু দেখে, তাই পাঠক হিসেবে ধার নেওয়াই যথেষ্ট। `&mut self` লাগে বদলানোর জন্য।"],
    },
    {
      q: ["A `&mut` borrow of the stock is still in use. What may the rest of the code do with the stock?", "মজুতটি `&mut` দিয়ে ধার নেওয়া হয়েছে এবং ধারটি এখনো চলছে। বাকি কোড মজুতটি নিয়ে কী করতে পারে?"],
      a: [["Nothing until the borrow ends", "ধার শেষ না হওয়া পর্যন্ত কিছুই না"], ["Read it, but not change it", "পড়তে পারে, বদলাতে পারে না"], ["Change it, but only one time", "বদলাতে পারে, তবে মাত্র একবার"]],
      why: ["One writer means no other readers either. Finish the change first, then read the value again.", "একজন লেখক থাকলে তখন আর কোনো পাঠকও থাকতে পারে না। আগে বদলানোর কাজ শেষ করুন, তারপর মানটি আবার পড়ুন।"],
    },
  ],
  "linear-drop-copy": [
    {
      q: ["A type has no `Drop` and no `Copy`. What must you do with its values?", "একটি Type-এ `Drop` বা `Copy` কিছুই নেই। তার মান নিয়ে কী করতেই হবে?"],
      a: [["Use each one up exactly once", "প্রতিটি ঠিক একবার ব্যবহার করতে হবে"], ["Copy them", "কপি করতে হবে"], ["Nothing, they can be forgotten", "কিছু না, ভুলে গেলেও চলে"]],
      why: ["Such a type is linear, and forgetting a value is an error.", "এমন Type-কে Linear বলে, আর মান ভুলে যাওয়া সেখানে ত্রুটি।"],
    },
    {
      q: ["The code calls `bags.reserve(2);` and does nothing with the `Reservation` it gets. What happens?", "কোডে `bags.reserve(2);` ডাকা হলো, কিন্তু পাওয়া `Reservation` নিয়ে কিছুই করা হলো না। কী হবে?"],
      a: [["The compiler refuses the code", "Compiler কোডটি গ্রহণ করবে না"], ["The bags stay reserved for ever", "ব্যাগগুলো চিরকাল আটকে থাকবে"], ["The bags go back on their own", "ব্যাগগুলো নিজে থেকেই ফেরত যাবে"]],
      why: ["`Reservation` has no `Drop`, so it is linear. You have to call `sell` or `cancel`.", "`Reservation`-এ `Drop` নেই, তাই এটি Linear। `sell` অথবা `cancel` ডাকতেই হবে।"],
    },
    {
      q: ["For which value is a type without `Drop` useful?", "কোন মানের জন্য `Drop` ছাড়া Type কাজে লাগে?"],
      a: [["A payment that must be finished", "যে পেমেন্ট শেষ করতেই হবে"], ["A number that is shown once", "যে সংখ্যা একবার দেখানো হবে"], ["A name that is copied often", "যে নাম বারবার কপি করা হয়"]],
      why: ["Leave out `Drop` only if forgetting the value would be a real problem.", "মানটি ভুলে গেলে সত্যিই ক্ষতি হয়, শুধু এমন ক্ষেত্রেই `Drop` বাদ দিন।"],
    },
  ],
  "unproved-vs-verified": [
    {
      q: ["What does `rattle build --unproved` guarantee?", "`rattle build --unproved` কী নিশ্চয়তা দেয়?"],
      a: [["Nothing", "কিছুই না"], ["That all contracts hold", "সব Contract মানা হয়েছে"], ["That memory is safe", "Memory নিরাপদ"]],
      why: ["It skips every proof, and Rattle has no checks at run time.", "এটি সব প্রমাণ বাদ দেয়, আর Rattle প্রোগ্রাম চলার সময় যাচাই করে না।"],
    },
    {
      q: ["Which command checks every proof of the shop and then runs the program?", "কোন কমান্ড দোকানের প্রতিটি প্রমাণ যাচাই করে তারপর প্রোগ্রামটি চালায়?"],
      a: ["`bazel run //app:shop`", "`bazel run //:shop_math.dev`", "`rattle build --unproved`"],
      why: ["The one with `.dev` checks only the library's proofs, and `--unproved` skips them all.", "`.dev` দেওয়া কমান্ডটি শুধু Library-র প্রমাণ যাচাই করে, আর `--unproved` সবগুলোই বাদ দেয়।"],
    },
    {
      q: ["A program comes from a verified build. What do you still have to trust?", "একটি প্রোগ্রাম প্রমাণসহ Build থেকে এসেছে। তারপরও কিসের ওপর ভরসা করতে হয়?"],
      a: [["The processor it runs on", "যে প্রসেসরে এটি চলে"], ["The proofs in `proofs/`", "`proofs/`-এর প্রমাণগুলো"], ["The checks at run time", "চলার সময়ের যাচাইগুলো"]],
      why: ["The proofs were checked, and there are no checks at run time. But nobody proved the processor.", "প্রমাণগুলো যাচাই হয়ে গেছে, আর চলার সময় কোনো যাচাই নেই। কিন্তু প্রসেসর যে ঠিক, তা কেউ প্রমাণ করেনি।"],
    },
  ],
  "function-contracts": [
    {
      q: ["Who has to prove `requires`?", "`requires` কে প্রমাণ করে?"],
      a: [["The caller", "যে Function-টিকে ডাকে"], ["The function itself", "Function নিজে"], ["Nobody, it is checked at run time", "কেউ না, চলার সময় যাচাই হয়"]],
      why: ["`requires` is true before the call. The function proves `ensures`.", "`requires` ডাকার আগেই সত্য হতে হয়। Function প্রমাণ করে `ensures`।"],
    },
    {
      q: ["The only promise of a discount function is `ensures { result ≤ total }`. Which wrong function also keeps it?", "ছাড় হিসাবের একটি Function-এর একমাত্র প্রতিশ্রুতি `ensures { result ≤ total }`। কোন ভুল Function-ও তা মেনে চলে?"],
      a: [["One that always returns `0`", "যেটি সব সময় `0` ফেরত দেয়"], ["One that returns `total + 1`", "যেটি `total + 1` ফেরত দেয়"], ["One that returns `total + 10`", "যেটি `total + 10` ফেরত দেয়"]],
      why: ["Zero is never more than the total. So the contract should also say what the exact result is.", "শূন্য কখনো মোট দামের চেয়ে বেশি নয়। তাই সঠিক ফলাফল কত, Contract-এ তা-ও লেখা উচিত।"],
    },
    {
      q: ["How much slower does a long contract make the program?", "লম্বা একটি Contract প্রোগ্রামকে কতটা ধীর করে?"],
      a: [["Not at all, because it never runs", "একদমই না, কারণ এটি কখনো চলে না"], ["A little, because of a check per call", "সামান্য, কারণ প্রতিবার ডাকলে যাচাই হয়"], ["A lot, because the proof runs each time", "অনেক, কারণ প্রতিবার প্রমাণটি চলে"]],
      why: ["Contracts are for the proof. The finished program doesn't contain them.", "Contract লাগে প্রমাণের জন্য। তৈরি হওয়া প্রোগ্রামে এগুলো থাকে না।"],
    },
  ],
  "antt-specifications": [
    {
      q: ["In AnTT, what is `3 - 5` on `ℕ`?", "AnTT-তে `ℕ`-এর ওপর `3 - 5` কত?"],
      a: ["`0`", "`-2`", ["An error", "একটি ত্রুটি"]],
      why: ["`ℕ` has no negative numbers. Add a rule such as `percent ≤ 100`.", "`ℕ`-এ ঋণাত্মক সংখ্যা নেই। তাই `percent ≤ 100`-এর মতো নিয়ম যোগ করুন।"],
    },
    {
      q: ["The rule is `total - total * percent / 100` on `ℕ`. What is `after_discount 999 10`?", "`ℕ`-এর ওপর নিয়মটি হলো `total - total * percent / 100`। তাহলে `after_discount 999 10` কত?"],
      a: ["`900`", "`899`", "`899.1`"],
      why: ["The discount `9990 / 100` is rounded down to `99`, and `999 - 99` is `900`.", "ছাড় `9990 / 100` নিচের দিকে পূর্ণ হয়ে দাঁড়ায় `99`, আর `999 - 99` হলো `900`।"],
    },
    {
      q: ["What does a specification describe, compared with the code?", "কোডের তুলনায় Specification কী বর্ণনা করে?"],
      a: [["What the right answer is", "সঠিক উত্তর কোনটি"], ["How long the answer takes", "উত্তর পেতে কত সময় লাগে"], ["Which computer finds it", "কোন কম্পিউটার তা বের করে"]],
      why: ["It uses the language of mathematics and is usually simpler than the code that finds the answer.", "এটি গণিতের ভাষায় লেখা এবং উত্তর বের করার কোডের চেয়ে সাধারণত সহজ।"],
    },
  ],
  "antt-proofs-and-tactics": [
    {
      q: ["Which tactic suits adding, subtracting and comparing numbers?", "সংখ্যা যোগ, বিয়োগ ও তুলনার জন্য কোন Tactic মানায়?"],
      a: ["`omega`", "`elim`", "`ruleset`"],
      why: ["`elim` splits a proof into cases, like `match` in code.", "`elim` প্রমাণকে আলাদা ক্ষেত্রে ভাগ করে, কোডের `match`-এর মতো।"],
    },
    {
      q: ["You are in the middle of a proof and don't know which facts you have. What do you write there?", "প্রমাণের মাঝখানে এসে আপনি জানেন না কোন কোন তথ্য হাতে আছে। সেখানে কী লিখবেন?"],
      a: ["`?`", "`inl`", "`record`"],
      why: ["For a `?`, the build prints the goal and the known facts.", "`?` লিখলে Build করার সময় Goal ও জানা তথ্যগুলো দেখা যায়।"],
    },
    {
      q: ["`grind_qf` doesn't find a proof. What is different if you try `grind`?", "`grind_qf` কোনো প্রমাণ খুঁজে পেল না। তার বদলে `grind` চালালে পার্থক্য কী হবে?"],
      a: [["It searches more widely", "এটি আরও বিস্তৃতভাবে খোঁজে"], ["It skips the open goals", "এটি বাকি থাকা Goal বাদ দেয়"], ["It works only on numbers", "এটি শুধু সংখ্যা নিয়ে কাজ করে"]],
      why: ["Both work with equations and simple cases, but `grind` looks in more places.", "দুটিই সমীকরণ ও সহজ শাখার প্রমাণ খোঁজে, তবে `grind` আরও বেশি জায়গায় খোঁজে।"],
    },
  ],
  "proof-obligations": [
    {
      q: ["You write `a / b`. What do you have to prove?", "আপনি `a / b` লিখলেন। কী প্রমাণ করতে হবে?"],
      a: [["`b` isn't zero", "`b` শূন্য নয়"], ["`a` is larger than `b`", "`a` বড় `b`-এর চেয়ে"], ["The result is a whole number", "ফলাফল পূর্ণ সংখ্যা"]],
      why: ["You prove it once, and then the program needs no check.", "একবার প্রমাণ করলে প্রোগ্রামে আর যাচাই লাগে না।"],
    },
    {
      q: ["`price` and `charge` are `u32` values, and you write `price + charge`. What do you have to prove?", "`price` ও `charge` দুটিই `u32`, আর আপনি লিখলেন `price + charge`। কী প্রমাণ করতে হবে?"],
      a: [["The sum fits into `u32`", "যোগফল `u32`-এর সীমার মধ্যে থাকে"], ["Neither value is zero", "দুটি মানের কোনোটিই শূন্য নয়"], ["Both values are equal", "দুটি মান সমান"]],
      why: ["A sum can be too large for its type, and Rattle doesn't check that at run time.", "যোগফল Type-এর সীমা ছাড়িয়ে যেতে পারে, আর Rattle চলার সময় তা যাচাই করে না।"],
    },
    {
      q: ["A proof doesn't work, so somebody adds `requires { total < 10 }`. What is wrong with that?", "একটি প্রমাণ হচ্ছে না দেখে কেউ `requires { total < 10 }` যোগ করলেন। এতে সমস্যা কী?"],
      a: [["Real orders can't use the function any more", "সত্যিকারের অর্ডারে Function-টি আর কাজে লাগে না"], ["The program checks the rule on each call", "প্রতিবার ডাকলে প্রোগ্রাম নিয়মটি যাচাই করে"], ["The function has to prove the rule itself", "Function-কেই তখন নিয়মটি প্রমাণ করতে হয়"]],
      why: ["The caller has to prove `requires`, and a real total is almost never below 10.", "`requires` প্রমাণ করতে হয় যে ডাকে তাকে, আর সত্যিকারের মোট দাম প্রায় কখনোই ১০-এর কম হয় না।"],
    },
  ],
  "verified-unsafe": [
    {
      q: ["What does Rattle ask for in an `unsafe` block?", "`unsafe` ব্লকে Rattle কী চায়?"],
      a: [["A proof that it is safe", "এটি যে নিরাপদ তার প্রমাণ"], ["Only a comment", "শুধু একটি মন্তব্য"], ["Nothing", "কিছুই না"]],
      why: ["In Rust, a comment with your promise is the custom. Here you prove it.", "Rust-এ মন্তব্যে কথা দেওয়াই রীতি। এখানে তা প্রমাণ করতে হয়।"],
    },
    {
      q: ["`unchecked_sub(quantity)` needs a `quantity` that isn't too large. The function around it promises nothing about that. What happens?", "`unchecked_sub(quantity)` চায় `quantity` যেন বেশি বড় না হয়। যে Function-এ এটি আছে, সেখানে এ নিয়ে কোনো শর্ত নেই। কী হবে?"],
      a: [["The proof is missing, so the verified build fails", "প্রমাণ হয় না, তাই প্রমাণসহ Build ব্যর্থ হয়"], ["The result becomes `0` when the program runs", "প্রোগ্রাম চলার সময় ফলাফল `0` হয়ে যায়"], ["The program stops with a message at run time", "চলার সময় একটি বার্তা দেখিয়ে প্রোগ্রাম থামে"]],
      why: ["The function has to ask its own caller for the same rule with `requires`.", "Function-টিকে যে ডাকে, `requires` দিয়ে তার কাছেও একই শর্ত চাইতে হবে।"],
    },
    {
      q: ["Why isn't `unchecked_sub` faster than an ordinary `-` in Rattle?", "Rattle-এ `unchecked_sub` সাধারণ `-` চিহ্নের চেয়ে দ্রুত নয় কেন?"],
      a: [["The ordinary `-` has no check either", "সাধারণ `-`-এও কোনো যাচাই নেই"], ["An `unsafe` block adds a check", "`unsafe` ব্লক একটি যাচাই যোগ করে"], ["The proof runs before each call", "প্রতিবার ডাকার আগে প্রমাণটি চলে"]],
      why: ["Both were proven beforehand. So use `unsafe` only when there is no safe way to write something.", "দুটিই আগে থেকে প্রমাণিত। তাই নিরাপদ কোনো উপায় না থাকলে তবেই `unsafe` ব্যবহার করুন।"],
    },
  ],
  "trait-laws-and-named-impls": [
    {
      q: ["What is a law in a trait?", "Trait-এর Law কী?"],
      a: [["A fact that every implementation must prove", "যে তথ্য প্রতিটি Implementation-কে প্রমাণ করতে হয়"], ["A function without code", "কোড ছাড়া Function"], ["A name for a second implementation", "দ্বিতীয় Implementation-এর নাম"]],
      why: ["Code that uses the trait can then rely on it.", "তাই Trait ব্যবহার করা কোড এর ওপর ভরসা করতে পারে।"],
    },
    {
      q: ["The law says that no charge is above 200. Somebody implements a rate of ৳250. What happens in a verified build?", "Law বলে, কোনো খরচ ২০০-এর বেশি নয়। কেউ ৳250 খরচের একটি Impl লিখলেন। প্রমাণসহ Build-এ কী হবে?"],
      a: [["It fails, because the law can't be proven", "ব্যর্থ হবে, কারণ Law প্রমাণ করা যায় না"], ["It works, but the charge is lowered to 200", "সফল হবে, তবে খরচ কমে ২০০ হয়ে যাবে"], ["It works, but it prints a warning about it", "সফল হবে, তবে একটি সতর্কবার্তা দেখাবে"]],
      why: ["Every implementation has to prove the law, and 250 isn't at most 200.", "প্রতিটি Impl-কে Law প্রমাণ করতে হয়, আর ২৫০ কখনো ২০০ বা তার কম নয়।"],
    },
    {
      q: ["Why does the second rate for `Order` need a name such as `EidOffer`?", "`Order`-এর দ্বিতীয় খরচের নিয়মটির `EidOffer`-এর মতো একটি নাম লাগে কেন?"],
      a: [["So that you can say which one you mean", "যাতে কোনটি চান, তা বলে দেওয়া যায়"], ["So that it doesn't have to obey the law", "যাতে তাকে Law মানতে না হয়"], ["So that it exists only inside of proofs", "যাতে সেটি শুধু প্রমাণের ভেতরে থাকে"]],
      why: ["`Order` implements the same trait in two ways. `grand_total::<EidOffer>` picks the named one.", "`Order` একই Trait দুভাবে বাস্তবায়ন করে। `grand_total::<EidOffer>` লিখলে নাম দেওয়াটি বেছে নেওয়া হয়।"],
    },
  ],
  "invariants-and-models": [
    {
      q: ["Who has to prove the invariant of a type?", "একটি Type-এর Invariant প্রমাণ করার দায়িত্ব কার?"],
      a: [["Code that creates or changes a value", "যে কোড মান তৈরি করে বা বদলায়"], ["Code that only reads a value", "যে কোড মান শুধু পড়ে"], ["Code that only prints or stores a value", "যে কোড মান শুধু দেখায় বা জমা রাখে"]],
      why: ["Code that only receives a value can rely on the invariant.", "যে কোড মানটি শুধু হাতে পায়, সে Invariant-এর ওপর ভরসা করতে পারে।"],
    },
    {
      q: ["The model of `Stock` is `λ units. units`. What do contracts see when they speak of a `Stock`?", "`Stock`-এর Model হলো `λ units. units`। Contract-এ `Stock`-এর কথা লিখলে সেখানে কী দেখা যায়?"],
      a: [["A number", "একটি সংখ্যা"], ["A struct with one field", "এক Field-এর একটি Struct"], ["The text `units`", "`units` লেখাটি"]],
      why: ["That is why `units()` can promise `result ≡ self.now` without naming a field.", "এ কারণেই `units()`-এর Contract-এ কোনো Field-এর নাম ছাড়াই `result ≡ self.now` লেখা যায়।"],
    },
    {
      q: ["Earrings are sold only in pairs. Which fact fits as an invariant?", "কানের দুল শুধু জোড়ায় বিক্রি হয়। Invariant হিসেবে কোন কথাটি মানায়?"],
      a: ["`count % 2 ≡ 0`", "`count / 2 ≡ 10`", "`0 < count`"],
      why: ["This one is true for every stock, also for 0 or 40 earrings. The other two would forbid an empty shelf.", "মজুত ০ হোক বা ৪০, এই কথাটি সব সময় সত্য। বাকি দুটি থাকলে তাক কখনো খালি হতে পারত না।"],
    },
  ],
  "loop-invariants": [
    {
      q: ["Why do you need an invariant to prove something about a loop?", "লুপ সম্পর্কে কিছু প্রমাণ করতে Invariant লাগে কেন?"],
      a: [["The number of rounds isn't known", "কয়টি ধাপ হবে, তা আগে জানা থাকে না"], ["A loop can't contain any other proof", "লুপের ভেতরে অন্য কোনো প্রমাণ রাখা যায় না"], ["The loop runs faster with one", "এটি থাকলে লুপ দ্রুত চলে"]],
      why: ["One fact that stays true in every round covers a list of any length.", "প্রতিটি ধাপে সত্য থাকে এমন একটি কথা দিয়েই যেকোনো দৈর্ঘ্যের তালিকার প্রমাণ হয়ে যায়।"],
    },
    {
      q: ["A loop adds up the amounts of a list. `sum` starts at 0. Which fact is true at the start of every round?", "একটি লুপ তালিকার টাকার অঙ্কগুলো যোগ করে। `sum` শুরু হয় ০ থেকে। প্রতিটি ধাপের শুরুতে কোন কথাটি সত্য?"],
      a: [["`sum` plus the rest of the list is the total", "`sum` আর তালিকার বাকি অংশ মিলে মোট টাকা হয়"], ["`sum` is already the total of the list", "`sum`-এ তালিকার মোট টাকা চলে এসেছে"], ["`sum` is larger than all amounts in the rest", "তালিকার বাকি অংশে যত অঙ্ক আছে, `sum` সেগুলোর চেয়ে বড়"]],
      why: ["At the end, nothing is left, so `sum` is the total. The other two are false in the first round.", "শেষে আর কিছু বাকি থাকে না, তাই তখন `sum`-ই মোট টাকা। বাকি দুটি প্রথম ধাপেই মিথ্যা।"],
    },
    {
      q: ["Where does Rattle expect the invariant of a loop?", "Rattle-এ লুপের Invariant কোথায় লিখতে হয়?"],
      a: [["In `proofs/Invariants.antt`", "`proofs/Invariants.antt` ফাইলে"], ["In the first line of the loop", "লুপের ভেতরে একেবারে প্রথম লাইনে"], ["In the `requires` of the function", "Function-এর `requires`-এ"]],
      why: ["It stands there under the name of the loop's variable, such as `loop-total`.", "সেখানে এটি থাকে লুপের Variable-এর নামে, যেমন `loop-total`।"],
    },
  ],
  "termination": [
    {
      q: ["A function without `#[total]` has a proven `ensures`. What do you know?", "একটি Function-এ `#[total]` নেই, তবে তার `ensures` প্রমাণিত। আপনি কী জানেন?"],
      a: [["If it returns, `ensures` is true", "Function শেষ হলে `ensures` সত্য"], ["It returns within a fixed time", "নির্দিষ্ট সময়ের মধ্যে এটি শেষ হবে"], ["It returns, but the result may be wrong", "এটি শেষ হবে, তবে ফলাফল ভুল হতে পারে"]],
      why: ["It may still run for ever. `#[total]` adds the promise that it ends.", "এটি চিরকাল চলতেও পারে। শেষ হওয়ার প্রতিশ্রুতি যোগ করে `#[total]`।"],
    },
    {
      q: ["`while index < shelves.len() { index += 1; }` Which measure gets smaller in every round?", "`while index < shelves.len() { index += 1; }` লুপে কোন Measure প্রতি ধাপে ছোট হয়?"],
      a: ["`length now.shelves - now.index`", "`length now.shelves + now.index`", "`now.index`"],
      why: ["It says how many shelves are left. The other two get larger, because `index` grows.", "কয়টি তাক বাকি আছে, এটি তা-ই বলে। বাকি দুটি বড় হতে থাকে, কারণ `index` বাড়ে।"],
    },
    {
      q: ["Why does a loop end if its measure in `ℕ` gets smaller each time?", "`ℕ`-এর একটি Measure প্রতি ধাপে ছোট হলে লুপটি থামে কেন?"],
      a: [["`ℕ` has nothing below 0", "`ℕ`-এ ০-এর নিচে কিছু নেই"], ["Rattle stops it at 0", "০ হলে Rattle সেটি থামায়"], ["`ℕ` has a largest number", "`ℕ`-এর একটি সবচেয়ে বড় সংখ্যা আছে"]],
      why: ["From 5, there are at most five steps down. Nothing is checked while the program runs.", "৫ থেকে শুরু করলে বড়জোর পাঁচ ধাপ নামা যায়। প্রোগ্রাম চলার সময় কিছুই যাচাই করা হয় না।"],
    },
  ],
};
