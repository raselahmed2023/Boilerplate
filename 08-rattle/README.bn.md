# Rattle

[English](README.md) | [বাংলা](README.bn.md)

এটি একটি ছোট Crate, যা দোকানের অর্ডারের মোট দাম, মূল্যছাড় ও মজুতের হিসাব করে, সঙ্গে থাকে Contract ও প্রমাণ। যেমন, মূল্যছাড়ের কারণে দাম কখনো শূন্যের নিচে নামবে না এবং ক্রেতার জন্য সরিয়ে রাখা পণ্যের কথা কেউ ভুলে যেতে পারবে না, এগুলো এখানে প্রমাণ করা হয়েছে।

> [!WARNING]
> [Rattle](https://github.com/anthropics/rattle) হলো **Anthropic-এর একটি গবেষণামূলক প্রকাশনা, যার রক্ষণাবেক্ষণ করা হয় না**। এতে জানা কিছু ঘাটতি আছে এবং এটি শুধু **x86-64 Linux**-এ চলে। শেখার জন্য ব্যবহার করুন, সত্যিকারের কাজে নয়।

> [!NOTE]
> এই Crate **এখনো Compile করে দেখা হয়নি**। এটি লেখা হয়েছে Windows-এ, যেখানে Rattle চলে না। প্রতিটি অংশ Rattle-এর নিজস্ব নির্দেশিকা ও পরীক্ষিত উদাহরণ অনুসরণ করে লেখা (Commit `3237c14`, ডিসেম্বর ২০২৬), তবু কোনো প্রমাণে ছোটখাটো সংশোধন লাগতে পারে। Build ব্যর্থ হলে কোন Goal বাকি আছে, বার্তাতেই তা লেখা থাকবে।

**[শেখার পথের](../LEARNING-PATH.bn.md#বাড়তি-পথ) একটি বাড়তি পথ।** এটি অভিজ্ঞ পাঠকদের জন্য। আগে থেকে [Rust](https://doc.rust-lang.org/book/) জানা থাকা দরকার।

## যা যা লাগবে

- AVX2 সমর্থন করে এমন x86-64 Linux, অথবা Windows-এ WSL 2
- Bash, gcc, [rustup](https://rustup.rs) এবং `bazel` নামে ইনস্টল করা [Bazelisk](https://bazel.build/install/bazelisk)
- Compiler তৈরি করতে ৩২ GiB মেমোরি, আর ব্যবহার করতে ১৬ GiB
- যথেষ্ট সময়: ১২ Core-এর কম্পিউটারে প্রথমবার Compiler তৈরি হতে চার থেকে ছয় ঘণ্টা লাগে

Rattle তৈরি অবস্থায় ডাউনলোড করা যায় না, নিজেকেই তৈরি করে নিতে হয়। তবে এখানকার কোড ও ধারণাগুলো পড়তে এসবের কিছুই লাগবে না।

## যেভাবে চালাবেন

**১. Rattle তৈরি করুন।** এটি এই Repository-র পাশেই রাখুন, যাতে দুটি ফোল্ডার একই জায়গায় থাকে।

```bash
git clone https://github.com/anthropics/rattle.git
cd rattle/antt
rustup target add x86_64-unknown-linux-musl
cd ../rattle
./bootstrap.sh
```

**২. প্রমাণ যাচাই করে প্রোগ্রামটি চালান।** Rattle অন্য কোথাও থাকলে আগে `MODULE.bazel` ফাইলে `path` বদলে নিন।

```bash
cd Boilerplate/08-rattle
bazel run //app:shop
```

প্রোগ্রামটির এই লেখাগুলো দেখানোর কথা:

```text
Bags left: 22
To pay: 1650 taka
With the Eid offer: 1530 taka
```

**৩. পরীক্ষাটি চালান।**

```bash
bazel test //:shop_math_test
```

## প্রমাণ ছাড়া Build

পরীক্ষা-নিরীক্ষার সময় এটি দ্রুত কাজ করে, তবে কোনো কিছুরই নিশ্চয়তা দেয় না। `rattle/rattle` ফোল্ডার থেকে চালান:

```bash
SHOP=../../Boilerplate/08-rattle
bazel build --output_groups=code //library/{core,os,access,heap,global,alloc,std}
build/rattle build --unproved --crate-name shop --output build/shop \
    --library-crates core,os,access,heap,global,alloc,std \
    $(for c in core os access heap global alloc std; do echo $c=bazel-bin/library/$c/$c.rti; done) \
    shop_math=$SHOP/src/lib.rt,core,std \
    shop=$SHOP/app/src/main.rt,core,std,shop_math
build/shop
```

## এই ক্রমে কোড পড়ুন

1. [`src/lib.rt`](src/lib.rt): মূল Function-গুলো। প্রতিটির সঙ্গে `requires` ও `ensures` লেখা আছে, অর্থাৎ তার কী দরকার এবং সে কী কথা দিচ্ছে।
2. [`specs/Lib.antt`](specs/Lib.antt): ওই প্রতিশ্রুতিগুলোতে ব্যবহার করা সংজ্ঞা।
3. [`app/src/main.rt`](app/src/main.rt): লাইব্রেরিটি ব্যবহার করা ছোট একটি প্রোগ্রাম।
4. [`proofs/Lib.antt`](proofs/Lib.antt): প্রমাণগুলো। এটিই সবচেয়ে কঠিন অংশ, তাই সবার শেষে পড়ুন।

## ফাইলের তালিকা

| ফাইল | যা আছে |
|---|---|
| `src/lib.rt` | কোড ও তার Contract |
| `specs/Lib.antt` | মূল্যছাড় ও ডেলিভারি খরচের নিয়ম |
| `proofs/Lib.antt` | যেসব প্রমাণ সাধারণ Tactic একা খুঁজে পায় না |
| `proofs/Impls.antt` | সাধারণ ডেলিভারি খরচ যে ন্যায্য তার প্রমাণ |
| `app/` | Library ব্যবহার করে তৈরি একটি প্রোগ্রাম |
| `BUILD.bazel`, `MODULE.bazel` | Build-এর সেটিং ও Rattle কোথায় আছে তার ঠিকানা |
| `CONCEPTS.bn.md` | এখানে ব্যবহৃত Rattle-এর প্রতিটি ধারণার ব্যাখ্যা |

এক ফোল্ডারের সব Bazel Rule একই `src/` ও `proofs/` ব্যবহার করে, তাই প্রোগ্রামটি আলাদা ফোল্ডারে রাখা হয়েছে।

## নিজে পরীক্ষা করুন

1. `app/src/main.rt` ফাইলে `25`টি ব্যাগ সরিয়ে রাখার চেষ্টা করুন। মজুতে আছে মাত্র ২৪টি, তাই Build ব্যর্থ হওয়ার কথা।
2. `bags.reserve(2)`-এর পর থেকে `.sell()` মুছে দিন। Compiler-এর Type নিয়ে আপত্তি জানানোর কথা, আর `Reservation` এমনি এমনি ফেলেও রাখা যায় না।
3. `src/lib.rt` ফাইলে `total - discount` বদলে শুধু `total` লিখুন। তখন Contract আর সত্য থাকে না, তাই প্রমাণটি ব্যর্থ হওয়ার কথা।

## নিজের প্রকল্পে ব্যবহার করুন

ফোল্ডারটি কপি করুন এবং আগে [Rattle-এর নির্দেশিকা](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md) পড়ে নিন। মানুষ যে সফটওয়্যারের ওপর নির্ভর করবে, তার জন্য Rust-এর মতো এমন ভাষা বেছে নিন যার নিয়মিত রক্ষণাবেক্ষণ হয়।

---

**এরপর:** [শেখার পথ](../LEARNING-PATH.bn.md) পৃষ্ঠায় ফিরে যান।
