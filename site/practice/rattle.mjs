export default {
  "crate-structure": {
    q: ["You want to know what a crate promises. What do you read?", "একটি Crate কী কথা দেয়, তা জানতে কী পড়বেন?"],
    a: [["The contracts and `specs/`", "Contract ও `specs/`"], ["`proofs/`", "`proofs/`"], ["`BUILD.bazel`", "`BUILD.bazel`"]],
    why: ["AnTT checks the proofs for you, so you don't have to read them.", "প্রমাণগুলো AnTT-ই যাচাই করে, তাই আপনাকে পড়তে হয় না।"],
  },
  "rust-like-syntax": {
    q: ["What does Rattle do at run time when an index is wrong?", "প্রোগ্রাম চলার সময় Index ভুল হলে Rattle কী করে?"],
    a: [["It has no check, because it wants a proof beforehand", "কোনো যাচাই করে না, কারণ আগেই প্রমাণ চায়"], ["It stops the program, like Rust", "Rust-এর মতো প্রোগ্রাম থামায়"], ["It uses the last item", "শেষ জিনিসটি নেয়"]],
    why: ["If you want Rust's behaviour, write `#![dialect(Rust)]` at the top.", "Rust-এর মতো আচরণ চাইলে শুরুতে `#![dialect(Rust)]` লিখুন।"],
  },
  "borrow-checker": {
    q: ["How many writers can borrow a value at the same time?", "একসঙ্গে কয়জন একটি মান বদলানোর জন্য ধার নিতে পারে?"],
    a: [["One", "একজন"], ["As many as you like", "যতজন ইচ্ছা"], ["Two", "দুজন"]],
    why: ["Either many readers with `&`, or one writer with `&mut`.", "হয় `&` দিয়ে অনেক পাঠক, নয় `&mut` দিয়ে একজন লেখক।"],
  },
  "linear-drop-copy": {
    q: ["A type has no `Drop` and no `Copy`. What must you do with its values?", "একটি Type-এ `Drop` বা `Copy` কিছুই নেই। তার মান নিয়ে কী করতেই হবে?"],
    a: [["Use each one up exactly once", "প্রতিটি ঠিক একবার ব্যবহার করতে হবে"], ["Copy them", "কপি করতে হবে"], ["Nothing, they can be forgotten", "কিছু না, ভুলে গেলেও চলে"]],
    why: ["Such a type is linear, and forgetting a value is an error.", "এমন Type-কে Linear বলে, আর মান ভুলে যাওয়া সেখানে ত্রুটি।"],
  },
  "unproved-vs-verified": {
    q: ["What does `rattle build --unproved` guarantee?", "`rattle build --unproved` কী নিশ্চয়তা দেয়?"],
    a: [["Nothing", "কিছুই না"], ["That all contracts hold", "সব Contract মানা হয়েছে"], ["That memory is safe", "Memory নিরাপদ"]],
    why: ["It skips every proof, and Rattle has no checks at run time.", "এটি সব প্রমাণ বাদ দেয়, আর Rattle প্রোগ্রাম চলার সময় যাচাই করে না।"],
  },
  "function-contracts": {
    q: ["Who has to prove `requires`?", "`requires` কে প্রমাণ করে?"],
    a: [["The caller", "যে Function-টিকে ডাকে"], ["The function itself", "Function নিজে"], ["Nobody, it is checked at run time", "কেউ না, চলার সময় যাচাই হয়"]],
    why: ["`requires` is true before the call. The function proves `ensures`.", "`requires` ডাকার আগেই সত্য হতে হয়। Function প্রমাণ করে `ensures`।"],
  },
  "antt-specifications": {
    q: ["In AnTT, what is `3 - 5` on `ℕ`?", "AnTT-তে `ℕ`-এর ওপর `3 - 5` কত?"],
    a: ["`0`", "`-2`", ["An error", "একটি ত্রুটি"]],
    why: ["`ℕ` has no negative numbers. Add a rule such as `percent ≤ 100`.", "`ℕ`-এ ঋণাত্মক সংখ্যা নেই। তাই `percent ≤ 100`-এর মতো নিয়ম যোগ করুন।"],
  },
  "antt-proofs-and-tactics": {
    q: ["Which tactic suits adding, subtracting and comparing numbers?", "সংখ্যা যোগ, বিয়োগ ও তুলনার জন্য কোন Tactic মানায়?"],
    a: ["`omega`", "`elim`", "`ruleset`"],
    why: ["`elim` splits a proof into cases, like `match` in code.", "`elim` প্রমাণকে আলাদা ক্ষেত্রে ভাগ করে, কোডের `match`-এর মতো।"],
  },
  "proof-obligations": {
    q: ["You write `a / b`. What do you have to prove?", "আপনি `a / b` লিখলেন। কী প্রমাণ করতে হবে?"],
    a: [["`b` isn't zero", "`b` শূন্য নয়"], ["`a` is larger than `b`", "`a` বড় `b`-এর চেয়ে"], ["The result is a whole number", "ফলাফল পূর্ণ সংখ্যা"]],
    why: ["You prove it once, and then the program needs no check.", "একবার প্রমাণ করলে প্রোগ্রামে আর যাচাই লাগে না।"],
  },
  "verified-unsafe": {
    q: ["What does Rattle ask for in an `unsafe` block?", "`unsafe` ব্লকে Rattle কী চায়?"],
    a: [["A proof that it is safe", "এটি যে নিরাপদ তার প্রমাণ"], ["Only a comment", "শুধু একটি মন্তব্য"], ["Nothing", "কিছুই না"]],
    why: ["In Rust, a comment with your promise is the custom. Here you prove it.", "Rust-এ মন্তব্যে কথা দেওয়াই রীতি। এখানে তা প্রমাণ করতে হয়।"],
  },
  "trait-laws-and-named-impls": {
    q: ["What is a law in a trait?", "Trait-এর Law কী?"],
    a: [["A fact that every implementation must prove", "যে তথ্য প্রতিটি Implementation-কে প্রমাণ করতে হয়"], ["A function without code", "কোড ছাড়া Function"], ["A name for a second implementation", "দ্বিতীয় Implementation-এর নাম"]],
    why: ["Code that uses the trait can then rely on it.", "তাই Trait ব্যবহার করা কোড এর ওপর ভরসা করতে পারে।"],
  },
};
