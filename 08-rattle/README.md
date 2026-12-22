# Rattle

[English](README.md) | [বাংলা](README.bn.md)

A small crate that works out a shop's order totals, discounts and stock, with contracts and proofs. For example, it proves that a discount never makes a price go below zero, and that a reserved product can't be forgotten.

> [!WARNING]
> [Rattle](https://github.com/anthropics/rattle) is a **research preview from Anthropic that is not maintained**. It has known gaps and runs only on **x86-64 Linux**. Use it to learn. Don't use it in production.

> [!NOTE]
> This crate has **not been compiled yet**. It was written on Windows, where Rattle doesn't run. Each part follows Rattle's own guide and tested examples (commit `3237c14`, December 2026), but a proof may still need a small fix. If a build fails, its message names the open goal.

**A side route of the [learning path](../LEARNING-PATH.md#side-routes).** This one is for experienced readers: you should already know [Rust](https://doc.rust-lang.org/book/).

## What you need

- x86-64 Linux with AVX2, or WSL 2 on Windows
- Bash, gcc, [rustup](https://rustup.rs) and [Bazelisk](https://bazel.build/install/bazelisk), installed as `bazel`
- 32 GiB of memory to build the compiler, and 16 GiB to use it
- Plenty of time: the first build of the compiler takes four to six hours on 12 cores

Rattle has no ready-made download, so you build it yourself. You can read the code and the concepts here without any of this.

## How to run

**1. Build Rattle.** Put it next to this repository, so that both folders have the same parent.

```bash
git clone https://github.com/anthropics/rattle.git
cd rattle/antt
rustup target add x86_64-unknown-linux-musl
cd ../rattle
./bootstrap.sh
```

**2. Check the proofs and run the program.** If Rattle is in another place, first change `path` in `MODULE.bazel`.

```bash
cd Boilerplate/08-rattle
bazel run //app:shop
```

The program should print:

```text
Bags left: 22
To pay: 1650 taka
With the Eid offer: 1530 taka
```

**3. Run the test.**

```bash
bazel test //:shop_math_test
```

## Build without proofs

This is faster while you try things out, but it guarantees nothing. Run it from the `rattle/rattle` folder:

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

## Read the code in this order

1. [`src/lib.rt`](src/lib.rt): the functions. Above each one, `requires` and `ensures` say what it needs and what it promises.
2. [`specs/Lib.antt`](specs/Lib.antt): the definitions that those promises use.
3. [`app/src/main.rt`](app/src/main.rt): a short program that uses the library.
4. [`proofs/Lib.antt`](proofs/Lib.antt): the proofs. They are the hardest part, so keep them for last.

## Files

| File | What it contains |
|---|---|
| `src/lib.rt` | The code and its contracts |
| `specs/Lib.antt` | The rules for discounts and delivery |
| `proofs/Lib.antt` | The proofs that the default tactic can't find alone |
| `proofs/Impls.antt` | The proof that the usual delivery charge is fair |
| `app/` | A program that uses the library |
| `BUILD.bazel`, `MODULE.bazel` | Build settings, and where to find Rattle |
| `CONCEPTS.md` | Every Rattle concept used here, explained |

The program has its own folder because all Bazel rules in one folder share the same `src/` and `proofs/`.

## Try it

1. In `app/src/main.rt`, reserve `25` bags. Only 24 are in stock, so the build should refuse the program.
2. Remove `.sell()` after `bags.reserve(2)`. The compiler should complain about the types, and you can't simply drop a `Reservation`.
3. In `src/lib.rt`, change `total - discount` to `total`. The contract no longer holds, so the proof should fail.

## Use it in your project

Copy the folder and read [Rattle's guide](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md) first. For software that people rely on, choose a maintained language such as Rust.

---

**Next:** go back to the [learning path](../LEARNING-PATH.md).
