# Rust

[English](README.md) | [বাংলা](README.bn.md)

A ticket counter for a coach from Dhaka to Khulna. It sells 40 seats from the command line, keeps the bookings in a text file and prints a report. Two counters can sell at the same time, and no seat is ever sold twice. It uses only Rust's standard library.

**A side route of the [learning path](../LEARNING-PATH.md#side-routes).** Know one other language first, such as [TypeScript](../04-typescript/README.md) or [Python](../05-python/README.md).

## How to run

Install Rust with [rustup](https://rustup.rs). You need version 1.85 or newer. On Windows, the installer also offers to install Microsoft's C++ Build Tools, which Rust needs.

```bash
cd 17-rust
cargo run -- book C2 "Nusrat Jahan" cash
cargo run -- report
```

The first command answers `Seat C2 is booked for Nusrat Jahan. The fare is ৳1400.` The words after `--` go to the program and not to Cargo.

You can also try every lesson [in your browser](https://boilerplate-tutorials.vercel.app/rust), without installing anything.

## Commands

| Command | What it does |
|---|---|
| `seats` | Shows the free seats, from A1 to J4 |
| `book D4 "Mim Akter" unpaid` | Sells a seat. Write `cash`, `unpaid` or the number of a mobile payment |
| `cancel D4` | Takes a ticket back |
| `report` | Shows the tickets and the income |
| `rush` | Lets two counters sell the same seats at once |

Write `cargo run --` before each one. The bookings are kept in `bookings.csv`, which Git ignores.

## Run the tests

```bash
cargo test
cargo clippy
```

## Read the code in this order

Follow what happens when you type `book C2 "Nusrat Jahan" cash`:

1. [`src/main.rs`](src/main.rs): `run()` compares your words with the commands it knows.
2. [`src/ticket.rs`](src/ticket.rs): turns `C2` into a seat, and checks the name.
3. [`src/coach.rs`](src/coach.rs): `book()` refuses a seat that is already sold.
4. [`src/storage.rs`](src/storage.rs): writes the bookings to the file.
5. [`src/error.rs`](src/error.rs): every problem, with its message.
6. [`src/counters.rs`](src/counters.rs): last, two counters that work at the same time.

## Files

| File | What it contains |
|---|---|
| `Cargo.toml` | The name of the crate and the Rust version it needs |
| `src/main.rs` | The commands |
| `src/lib.rs` | What other programs may use |
| `src/ticket.rs` | Seats, classes, payments and tickets |
| `src/coach.rs` | The bookings of one coach |
| `src/storage.rs` | Reading and writing the file |
| `src/report.rs` | The report |
| `src/counters.rs` | Selling with several threads |
| `src/error.rs` | Problems with clear messages |
| `tests/counter.rs` | Tests that use the crate from outside |
| `CONCEPTS.md` | Every Rust concept used here, explained |

## Try it

1. Book the same seat twice. The second person gets a clear message, and the file stays the same.
2. Add `Payment::Card` to the enum in `src/ticket.rs` and run `cargo check`. The compiler shows every place that you still have to change.
3. In `src/counters.rs`, delete `Arc::clone(&coach)` and use `coach` directly. Read why the compiler refuses.

## Use it in your project

1. Copy this folder, and change the name in `Cargo.toml`.
2. Change the rows, seats and fares in `src/ticket.rs`.
3. To use a database, replace `load` and `save` in `src/storage.rs`. Nothing else has to change.

---

**Next:** [Rattle](../08-rattle/README.md), if you want to prove that code is right, or go back to the [learning path](../LEARNING-PATH.md).
