# Rattle concepts

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

Rattle is a research language from Anthropic. It looks like Rust, but you can also **prove** that your code does what you promise. These concepts come from a small crate that works out order totals and stock. Rattle is an unmaintained research preview for x86-64 Linux, so use it to learn and not for real shops.

<!-- contents -->
**Beginner:** [Crate Structure](#crate-structure) · [Rust-like Syntax](#rust-like-syntax) · [Borrow Checker](#borrow-checker) · [Linear, Drop and Copy Types](#linear-drop-and-copy-types) · [--unproved Mode vs Verified Builds](#--unproved-mode-vs-verified-builds)

**Intermediate:** [Function Contracts](#function-contracts) · [AnTT Specifications](#antt-specifications) · [AnTT Proofs and Tactics](#antt-proofs-and-tactics) · [Proof Obligations](#proof-obligations) · [Verified unsafe Blocks](#verified-unsafe-blocks) · [Trait Laws and Named Impls](#trait-laws-and-named-impls)

**Advanced:** [Invariants and Models](#invariants-and-models) · [Loop Invariants](#loop-invariants) · [Termination](#termination)
<!-- /contents -->

## Crate Structure
<!-- id: crate-structure; level: beginner -->

A **crate** is one library or program. It keeps code, promises and proofs apart:

| Path | What it holds |
|---|---|
| `src/` | The code and its contracts, in `.rt` files |
| `specs/` | Definitions that the contracts use, in AnTT |
| `proofs/` | The proofs, in AnTT |
| `BUILD.bazel` | How Bazel builds the crate |

**AnTT** is the proof assistant that comes with Rattle. To know what a crate promises, you read its contracts and `specs/`. You don't have to read the proofs, because AnTT checks them.

By default, all rules in one folder share the same `src/`, `specs/` and `proofs/`. That is why the program in this example has its own folder, `app/`.

<!-- example -->
### Real-world example: the shop's library

```starlark BUILD.bazel
# Takes src/, specs/ and proofs/. The build fails unless every proof checks.
rattle_library(
    name = "shop_math",
    deps = ["@rattle//library/std"],
)
```

The rule's name is also the crate's name, so other code writes `use shop_math::...`.

<!-- mistake -->
### Common mistake: putting a definition in the wrong folder

Whatever a contract mentions belongs in `specs/`, because readers need it. Helper facts that only a proof uses belong in `proofs/`.

## Rust-like Syntax
<!-- id: rust-like-syntax; level: beginner -->

If you know Rust, most Rattle code looks familiar. It has `struct`, `enum`, `match`, generics, traits and closures. `let` creates a value that can't change, and `let mut` one that can.

The last expression in a function is its result, so you don't write `return` for it. `u32` is a whole number from 0 to about 4.29 billion.

<!-- example -->
### Real-world example: selling two bags

```rattle app/src/main.rt
let mut bags = Stock::new(24);
let sold = bags.reserve(2).sell();

let total = discounted(line_total(850, sold), 10);
let order = Order { total, is_outside_dhaka: true };
```

Two bags cost ৳1,700. With 10 percent off, `total` is ৳1,530.

<!-- mistake -->
### Common mistake: expecting Rust's safety checks at run time

In Rust, a wrong index stops the program. Rattle has no such check, because it wants a proof beforehand. If you want Rust's behavior, write `#![dialect(Rust)]` at the top of the file.

## Borrow Checker
<!-- id: borrow-checker; level: beginner -->

Every value has one **owner**. Others can **borrow** it: many readers at a time with `&`, or one writer with `&mut`. The **borrow checker** makes sure that nobody reads a value while someone else changes it.

Rattle's checker follows **Polonius**, a newer design from the Rust project. It looks at each path through your code separately. If you return a borrow in one branch, the other branch can still use the value.

<!-- example -->
### Real-world example: reading and changing the stock

```rattle src/lib.rt
pub fn units(&self) -> u32
    ensures { result ≡ self.now }
{
    self.units
}

/// Puts units aside for a customer.
pub fn reserve(&mut self, quantity: u32) -> Reservation
```

`units` only looks, so it borrows with `&self`. `reserve` changes the number, so it needs `&mut self`.

<!-- mistake -->
### Common mistake: keeping a borrow for too long

While a `&mut` borrow is still in use, you can't touch the value in any other way. Finish the change first, and then read the value again.

## Linear, Drop and Copy Types
<!-- id: linear-drop-copy; level: beginner -->

What happens when a value is no longer used? Rattle has three kinds of types:

| Kind | Rule |
|---|---|
| Linear (the default) | You must use it up exactly once. Forgetting it is an error. |
| `Drop` | It may be forgotten. The compiler then cleans it up. |
| `Copy` | It may be forgotten, and also copied freely. |

Rust types work like the second or third kind. The first one is special to Rattle, and it is useful for things that must not be forgotten.

<!-- example -->
### Real-world example: a reservation that can't be forgotten

```rattle src/lib.rt
/// Units that a customer has asked for. It has no `Drop`, so the compiler
/// refuses code that forgets to sell or cancel it.
pub struct Reservation {
    units: u32,
}
```

Whoever gets a `Reservation` has to call `sell` or `cancel`. Bags can't stay reserved for ever by mistake.

<!-- mistake -->
### Common mistake: leaving out `Drop` for ordinary types

If the compiler says that a value can't go out of scope, first ask whether forgetting it would be a problem. If not, write `#[derive(Drop)]` above the type.

## --unproved Mode vs Verified Builds
<!-- id: unproved-vs-verified; level: beginner -->

A **verified build** checks every proof. It fails if just one is missing, so a finished program has proven its contracts.

`rattle build --unproved` skips all proofs. It is fast, which helps while you try things out. But it guarantees nothing. Even code without `unsafe` can then damage memory, because Rattle has no checks at run time.

<!-- example -->
### Real-world example: the two ways to build the shop

```bash Terminal
# Checks every proof, then runs the program
bazel run //app:shop

# Checks only the library's proofs again, for quick work on them
bazel run //:shop_math.dev
```

The README shows the longer `--unproved` command. Its result is only for experiments.

<!-- mistake -->
### Common mistake: trusting a program because it was "written in Rattle"

Only a verified build proves anything, and only what the contracts say. Even then, you still trust some parts, such as the processor and the front end of the compiler.

## Function Contracts
<!-- id: function-contracts; level: intermediate -->

A **contract** says what a function needs and what it gives back:

- `requires`: must be true before the call. The caller proves it.
- `ensures`: is true after the call. The function proves it.

In `ensures`, `result` is the returned value. For `&mut self`, `self.old` is the value before the call and `self.new` the value after it. `≡` means "equals". A contract never runs, so it costs no time.

`#![total]` at the top of the file adds another promise: every function ends and never crashes with a panic.

<!-- example -->
### Real-world example: a discount

```rattle src/lib.rt
pub fn discounted(total: u32, percent: u32) -> u32
    requires fits { total * percent < 2 ^ 32 }
    requires percentage { percent ≤ 100 }
    ensures exact { result ≡ specs.after_discount total percent }
    ensures never_more { result ≤ total }
```

Each clause has a name, such as `never_more`. Proofs use these names to refer to them.

<!-- mistake -->
### Common mistake: a contract that promises too little

If `ensures` only said `result ≤ total`, a function that always returns 0 would pass. Ask yourself whether a wrong function could also meet your contract.

## AnTT Specifications
<!-- id: antt-specifications; level: intermediate -->

A **specification** describes the right answer in the language of mathematics. It is written in AnTT and is usually simpler than the code.

In AnTT, a function is called without brackets: `after_discount 1700 10`. `ℕ` is the type of the numbers 0, 1, 2 and so on, with no upper limit. `abbrev` lets proofs look inside the definition.

<!-- example -->
### Real-world example: the rule for a discount

```antt specs/Lib.antt
-- The discount is rounded down to a whole taka.
abbrev pub after_discount : (total percent : ℕ) → ℕ
after_discount total percent = total - total * percent / 100
```

The first line gives the type: two numbers go in and one comes out. The contract of `discounted` calls this `specs.after_discount`.

<!-- mistake -->
### Common mistake: forgetting how `-` works on `ℕ`

There are no negative numbers in `ℕ`, so `3 - 5` is `0`. A specification with `-` can therefore look right and still mean something else. Add a rule such as `percent ≤ 100`.

## AnTT Proofs and Tactics
<!-- id: antt-proofs-and-tactics; level: intermediate -->

The compiler turns every contract into **goals**, which are the facts to prove. A **tactic** looks for a proof by itself:

| Tactic | Good for |
|---|---|
| `omega` | Adding, subtracting and comparing numbers |
| `grind_qf` | Equations and simple cases, from known facts |
| `grind` | The same, with a wider search |

`elim` splits a proof into cases, like `match` in code. One line in `proofs/Lib.antt` also sets a default tactic, which tries every goal that you haven't answered.

<!-- example -->
### Real-world example: one proof for each branch of an `if`

```antt proofs/Lib.antt
-- One arm for each branch of the `if`.
pub delivery_charge {𝓁} : needs.delivery_charge-needs {𝓁}
delivery_charge = record {
  returns = λ known. elim known.if-total-free_from.branch [ inl way ↦ grind_qf | inr way ↦ grind_qf ];
}
```

`known` holds the facts at that point in the code. `inl` is the case where the test is true, and `inr` the case where it is false.

<!-- mistake -->
### Common mistake: guessing the names in a proof

The compiler creates names such as `if-total-free_from`. Don't guess them. Write `?` where the proof should go, and the build prints the goal and the known facts.

## Proof Obligations
<!-- id: proof-obligations; level: intermediate -->

Some operations can go wrong. A sum may be too large for its type, or an index may be outside the list. Rattle checks none of this at run time. Instead, each operation gives you a **proof obligation**:

| You write | You prove |
|---|---|
| `a + b`, `a - b`, `a * b` | The result fits into the type |
| `a / b`, `a % b` | `b` isn't zero |
| `items[i]` | `i` is inside the list |

If you prove it once, the program needs no check. It is safe and fast.

<!-- example -->
### Real-world example: a price that can't go below zero

```antt proofs/Lib.antt
-- A discount of at most 100 percent is at most the whole price.
discount_fits : (total percent : ℕ) → percent ≤ 100 → total * percent / 100 ≤ total
discount_fits total percent small =
    let most : total * percent ≤ total * 100 = mul-le-mul_left total small in
    omega only most
```

`total - discount` needs this fact. The first step multiplies both sides of `percent ≤ 100` by `total`, and `omega` does the rest.

<!-- mistake -->
### Common mistake: adding a strict `requires` to finish a proof

`requires { total < 10 }` would make many proofs easy, but then the function is useless for real orders. Look for the missing fact before you ask more of the caller.

## Verified unsafe Blocks
<!-- id: verified-unsafe; level: intermediate -->

`unsafe` marks code whose safety the borrow checker can't see by itself. In Rust, you promise in a comment that it is fine. In Rattle, you have to **prove** it, like everything else.

Simple cases need only a contract, as here. Code that uses raw pointers needs a longer proof by hand about which memory it owns.

<!-- example -->
### Real-world example: taking units without a check

```rattle src/lib.rt
// The contract makes this safe, so nothing is checked at run time.
self.units = unsafe { self.units.unchecked_sub(quantity) };
```

`unchecked_sub` requires that `quantity` isn't more than `self.units`. Our function requires the same from its own caller, so the proof goes through.

<!-- mistake -->
### Common mistake: using `unsafe` to go faster

In Rattle, the ordinary `-` isn't checked at run time either, so `unsafe` gains nothing here. This example only shows how it works. Use it when there is no safe way to write something.

## Trait Laws and Named Impls
<!-- id: trait-laws-and-named-impls; level: intermediate -->

A **trait** lists functions that several types can offer. In Rattle, it can also have a **law**: a fact that every implementation must prove. Code that uses the trait can then rely on it.

A type can also implement a trait in more than one way. Each extra way gets a name with `as`, and you choose it where you need it.

<!-- example -->
### Real-world example: a delivery charge is always fair

```rattle src/lib.rt
/// A way to charge for delivery. The law keeps every charge fair.
pub trait DeliveryRate {
    ghost amount: { Self → ℕ };
    ghost is_fair: { (order : Self) → amount order ≤ 200 };

    fn charge(&self) -> u32
        ensures { result ≡ amount self.now };
}
```

`ghost` members exist only for proofs. The usual rate is ৳60 or ৳120. The named one, `EidOffer`, is free, and the program picks it with `grand_total::<EidOffer>(...)`.

<!-- mistake -->
### Common mistake: writing a law that nobody uses

Each law is work for everyone who implements the trait. Add one only if other code needs it. Here `grand_total` does: it proves that the sum fits because no charge is above 200.

## Invariants and Models
<!-- id: invariants-and-models; level: advanced -->

Functions have contracts, and types can make promises too. There are two kinds:

| | What it says | How you write it |
|---|---|---|
| **Invariant** | A fact that is true for every value of the type | A `ghost` field inside the type |
| **Model** | What contracts see in place of the fields | An `impl Model` for the type |

**Ghost** means that something exists only for proofs. It isn't part of the finished program.

Code that creates or changes a value has to prove the invariant. Code that receives a value can rely on it. A model hides the inside of a type: contracts speak of a number or a list, and you can still change the fields later.

<!-- example -->
### Real-world example: earrings and bags

Bags are sold one by one. The model of `Stock` says that contracts see it as a number, the one in its field `units`:

```rattle src/lib.rt
impl Model for Stock {
    ghost Value = { ℕ };
    ghost Stock = { λ units. units };
}
```

`λ units. units` is like `|units| units` in Rust. Because of it, `reserve` can promise `self.new + quantity ≡ self.old`.

Earrings are sold only in pairs, so they need an invariant. This sketch follows an example in Rattle's guide. It isn't part of the crate, and it hasn't been compiled:

```rattle Sketch, not compiled
#[derive(Drop)]
pub struct Earrings {
    count: u32,
    ghost in_pairs: { count % 2 ≡ 0 },
}
```

A method that adds only one earring can't prove `in_pairs`, so the verified build fails.

<!-- mistake -->
### Common mistake: the same `requires` in every function

If five functions need an even number, you could write `requires` five times, and every caller would have to prove it again and again. As an invariant, you write it once. But put only facts there that are always true. "At least one pair is left" isn't one of them.

## Loop Invariants
<!-- id: loop-invariants; level: advanced -->

A list can have any length, so a proof can't go through a loop round by round. Instead, you name a fact that stays true the whole time, the **loop invariant**. Then there are three things to prove:

1. It's true before the first round.
2. If it's true before a round, it's also true after that round.
3. When the loop is over, it leads to what the function promises.

In Rattle, the invariant isn't in the code. It's in `proofs/Invariants.antt`, under the name of the loop's variable. There, `now` holds all values at the start of a round, and `total-iterator` is the part of the list that is still to come.

<!-- example -->
### Real-world example: counting the large orders

Our crate has no loop. This sketch follows the example `count_above` in Rattle's reference, with other names. It hasn't been compiled:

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

`above` counts the numbers in a list that are larger than a limit, and `×` means "and". The first line says: what is counted so far, plus the large orders still to come, gives the final answer. At the end nothing is left, so `count` is the answer. The second line shows that `count += 1` fits into its type.

<!-- mistake -->
### Common mistake: an invariant that is true but too weak

`now.count ≤ length now.totals.now` is true in every round. But it doesn't say which orders were counted, so `ensures` doesn't follow from it. Ask yourself what the invariant says at the very end, when nothing is left.

## Termination
<!-- id: termination; level: advanced -->

**Termination** means that a function comes to an end. In Rattle, that is a promise of its own. `ensures` only says what is true *if* the function returns.

`#[total]` adds this promise to one function, and `#![total]` to a whole crate, as in ours:

```rattle src/lib.rt
//! A shop's order totals and stock. All amounts are in whole taka.
#![total]
```

A `for` loop over a list needs no help, because each round leaves one item fewer. For a `while` loop, you name a **measure**: a number in `ℕ` that gets smaller in every round. Such a number can't shrink for ever, so the loop has to end. A function that calls itself needs a similar number, its size.

<!-- example -->
### Real-world example: shoes for every pair

This sketch follows the tested example `double` in Rattle's repository. It isn't part of our crate, and it hasn't been compiled:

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

The first line is a loop invariant, as in the lesson before, and the second one is the measure. `left` loses 1 in every round, and the loop stops at 0. Without `left -= 1`, the measure would stay the same, and the proof would fail.

<!-- mistake -->
### Common mistake: trusting `ensures` alone

A function that contains only `loop {}` never returns. So it can promise any result, even `result ≡ 1000`, and nobody can show that it's wrong. If callers need an answer, the function also has to be `#[total]`.
