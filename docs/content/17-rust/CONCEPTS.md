# Rust concepts

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

Rust programs are as fast as programs in C, and the compiler finds many mistakes before the program ever runs. These concepts come from a ticket counter that sells the seats of a coach from Dhaka to Khulna, and never sells one twice.

<!-- contents -->
**Beginner:** [Cargo and Crates](#cargo-and-crates) · [Variables and Mutability](#variables-and-mutability) · [Data Types](#data-types) · [Functions and Expressions](#functions-and-expressions) · [Ownership](#ownership) · [Borrowing and References](#borrowing-and-references) · [Strings](#strings) · [Structs and Methods](#structs-and-methods) · [Enums and match](#enums-and-match) · [Vectors and Maps](#vectors-and-maps)

**Intermediate:** [Option and Result](#option-and-result) · [Handling Errors](#handling-errors) · [Traits and Generics](#traits-and-generics) · [Closures and Iterators](#closures-and-iterators) · [Lifetimes](#lifetimes) · [Modules and Visibility](#modules-and-visibility) · [Testing](#testing) · [Threads and Shared Data](#threads-and-shared-data)

**Advanced:** [Smart Pointers](#smart-pointers) · [Trait Objects](#trait-objects) · [Channels](#channels) · [Macros](#macros) · [Async and Futures](#async-and-futures) · [Unsafe Rust](#unsafe-rust)
<!-- /contents -->

## Cargo and Crates
<!-- id: cargo-and-crates; level: beginner -->

**Cargo** is the tool that you use all day. It builds the program, runs it, tests it and downloads packages. A package of Rust code is called a **crate**.

| Command | What it does |
|---|---|
| `cargo new bus-counter` | Starts a new project |
| `cargo run` | Builds and starts the program |
| `cargo check` | Looks for mistakes without building, so it's faster |
| `cargo test` | Runs the tests |
| `cargo clippy` | Suggests better ways to write your code |

`Cargo.toml` describes the project. A crate can hold a program (`src/main.rs`), a library (`src/lib.rs`) or both.

<!-- example -->
### Real-world example: this project's description

```toml Cargo.toml
[package]
name = "bus-counter"
version = "0.1.0"
edition = "2024"
rust-version = "1.85"
```

The **edition** chooses the version of the language's rules. Old projects keep their edition, so a new compiler never breaks them.

<!-- mistake -->
### Common mistake: committing the `target` folder

Cargo puts everything it builds in `target/`, and that can grow to gigabytes. Add it to `.gitignore`. Do commit `Cargo.lock`, because it keeps the exact versions of a program's packages.

## Variables and Mutability
<!-- id: variables-and-mutability; level: beginner -->

A variable can't change unless you say so. `let` makes one that stays the same, and `let mut` makes one that may change. When you read `mut`, you know to watch that value.

A **constant** (`const`) needs a type and a value that is known before the program runs. You can also use a name again with a second `let`. This is called **shadowing**, and the new value may have another type.

<!-- example -->
### Real-world example: counting refused requests

```rust src/counters.rs
let mut refused = 0;
for seat in Seat::all() {
```

Only `refused` changes, so only `refused` has `mut`. `seat` gets a new value in every round without it, because each round makes a new variable.

<!-- mistake -->
### Common mistake: writing `mut` everywhere to be safe

The compiler warns about a `mut` that isn't needed. Start with `let`, and add `mut` only when the compiler asks for it.

## Data Types
<!-- id: data-types; level: beginner -->

Every value has one type. The compiler usually finds it out by itself, so you write it only where it's unclear, and always for functions.

| Type | What it holds |
|---|---|
| `i32`, `i64` | Whole numbers, also below zero |
| `u8`, `u32`, `usize` | Whole numbers from zero up. `usize` is for counting and positions |
| `f64` | Numbers with a decimal point |
| `bool`, `char` | `true` or `false`, and one character |
| `(char, u8)` | A tuple: a few values together |
| `[u32; 3]` | An array: always the same number of values |

Rust never converts one number type to another by itself. You write `f64::from(fare)` or `fare as f64`.

<!-- example -->
### Real-world example: what a seat is made of

```rust src/ticket.rs
pub struct Seat {
    row: char,
    number: u8,
}
```

A `u8` holds 0 to 255, which is more than enough for the four seats of a row. A negative seat number can't even be written.

<!-- mistake -->
### Common mistake: letting a number grow too large

If a `u8` holds 255 and you add 1, a program that you are testing stops with an error. The finished version (`--release`) silently starts again at 0. When a number could grow too large, use `checked_add`, which gives back `None` instead.

## Functions and Expressions
<!-- id: functions-and-expressions; level: beginner -->

A function names the type of every input and of its result: `fn fare(self) -> u32`. The last line without a semicolon is the result, so you rarely need `return`.

Almost everything in Rust is an **expression**, which means that it gives back a value. `if`, `match` and a block in curly brackets can all stand to the right of `let x =`.

<!-- example -->
### Real-world example: the free seats

```rust src/coach.rs
pub fn free_seats(&self) -> impl Iterator<Item = Seat> {
    Seat::all().filter(|seat| !self.tickets.contains_key(seat))
}
```

The line in the middle has no semicolon, so its value is the function's result.

<!-- mistake -->
### Common mistake: a semicolon after the result

A semicolon throws the value away. The function then gives back `()`, which means "nothing", and the compiler says `expected u32, found ()`. Remove the semicolon from the last line.

## Ownership
<!-- id: ownership; level: beginner -->

Every value has exactly one **owner**: a variable, or a field in something bigger. When the owner goes out of use, Rust frees the memory. There is no garbage collector, and you never free memory yourself.

If you give a value to another variable or function, it **moves**. The first name can't be used any more. Small values such as numbers, `bool` and `char` are **copied** instead.

If you really need two, call `.clone()`. It makes a full copy, which takes time for large values.

<!-- example -->
### Real-world example: the ticket belongs to the coach

```rust src/coach.rs
pub fn book(&mut self, seat: Seat, ticket: Ticket) -> Result<(), BookingError> {
    if self.tickets.contains_key(&seat) {
        return Err(BookingError::SeatTaken(seat));
    }
    self.tickets.insert(seat, ticket);
    Ok(())
}
```

`ticket: Ticket` has no `&`, so the coach takes the ticket. Whoever called `book` can't use the same ticket for a second seat. `cancel` works the other way round and gives the ticket back.

<!-- mistake -->
### Common mistake: using a value after it has moved

The compiler says `borrow of moved value`, and shows the line where the value moved. Usually the function only needs to look at the value: change its input to `&Ticket` and pass `&ticket`. Reach for `.clone()` only if both sides need their own.

## Borrowing and References
<!-- id: borrowing; level: beginner -->

A **reference** lets you use a value without taking it. This is called **borrowing**, and the owner stays the same.

- `&coach` borrows for reading. There can be as many of these as you like.
- `&mut coach` borrows for changing. While it's in use, there can be no other reference.

This rule means that nobody can change a list while someone else is reading it. A reference also can't outlive its value, so it never points to memory that is already free.

<!-- example -->
### Real-world example: reading and changing

```rust src/coach.rs
pub fn cancel(&mut self, seat: Seat) -> Result<Ticket, BookingError> {
    self.tickets.remove(&seat).ok_or(BookingError::NotBooked(seat))
}

pub fn ticket(&self, seat: Seat) -> Option<&Ticket> {
    self.tickets.get(&seat)
}
```

`cancel` changes the coach, so it asks for `&mut self`. `ticket` only looks something up, so `&self` is enough.

<!-- mistake -->
### Common mistake: holding on to a reference for too long

If `first` borrows from a list and you add to the list before you use `first` again, the compiler refuses. Adding could move the whole list to another place in memory. Finish with the reference first, or copy the part that you need.

## Strings
<!-- id: strings; level: beginner -->

Rust has two kinds of text:

| Type | What it is | Use it for |
|---|---|---|
| `String` | Text that you own, and that can grow | Fields, and text that you build |
| `&str` | A borrowed look at text | Inputs of functions, and text in your code |

A `&String` works wherever a `&str` is expected. So write `name: &str` for an input, and the caller can pass both.

Text is always UTF-8, so Bangla works everywhere. One Bangla letter takes three bytes, so `len()` counts bytes and `chars().count()` counts characters.

<!-- example -->
### Real-world example: a passenger's name

```rust src/ticket.rs
pub fn new(passenger: &str, payment: Payment) -> Result<Self, BookingError> {
    let passenger = passenger.trim();
    if passenger.is_empty() || passenger.contains(',') {
        return Err(BookingError::BadName);
    }
    Ok(Ticket { passenger: passenger.to_string(), payment })
}
```

`trim` only borrows a part of the text. `to_string` then makes a `String` that the ticket can keep.

<!-- mistake -->
### Common mistake: cutting text by position

`&name[0..1]` counts bytes. With a Bangla name, it cuts through the middle of a letter, and the program stops. Use `name.chars().next()` for the first character.

## Structs and Methods
<!-- id: structs-and-methods; level: beginner -->

A **struct** groups values that belong together and gives each one a name. Its functions go in an `impl` block:

- With `&self`, a method reads the value: `ticket.is_paid()`.
- With `&mut self`, it changes the value: `coach.book(…)`.
- Without `self`, you call it on the type: `Ticket::new(…)`. Rust has no special constructor, and `new` is only a habit.

`#[derive(…)]` writes useful abilities for you. `Debug` prints the value with `{:?}`, `Clone` copies it, and `PartialEq` compares it with `==`.

<!-- example -->
### Real-world example: a ticket

```rust src/ticket.rs
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Ticket {
    passenger: String,
    payment: Payment,
}
```

The fields aren't `pub`, so every ticket has to come from `Ticket::new`, which checks the name.

<!-- mistake -->
### Common mistake: making every field public

Then any code can write an empty name into a ticket, and your check in `new` is worth nothing. Keep fields private and offer methods such as `passenger()` for reading.

## Enums and match
<!-- id: enums-and-match; level: beginner -->

An **enum** is a type with a fixed list of possible values. In Rust, each one can carry its own data. A mobile payment has a number, and cash has none.

`match` looks at the value and chooses what to do. It has to cover every case. If you add a case later, the compiler shows every `match` that you still have to change. `_` stands for "everything else".

When you care about only one case, `if let` is shorter.

<!-- example -->
### Real-world example: three ways to pay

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

`Payment::Mobile { number }` takes the number out of the value, so there is no way to ask a cash payment for its number.

<!-- mistake -->
### Common mistake: adding `_` too early

With `_ => …`, the compiler stays silent when a new way to pay is added, and it falls into the wrong case. List the cases of your own enums one by one.

## Vectors and Maps
<!-- id: vectors-and-maps; level: beginner -->

| Collection | What it's for | Example |
|---|---|---|
| `Vec<T>` | A list that can grow | The lines of a file |
| `HashMap<K, V>` | Finding a value by its key, in no fixed order | Seats sold per class |
| `BTreeMap<K, V>` | The same, but sorted by key | Tickets from A1 to J4 |

`list[10]` stops the program if there is no such place. `list.get(10)` gives back an `Option`, so you can deal with it.

<!-- example -->
### Real-world example: counting seats by class

```rust src/report.rs
let mut sold = HashMap::new();
for (seat, _) in self.coach.tickets() {
    *sold.entry(seat.class()).or_insert(0) += 1;
}
```

`entry(…).or_insert(0)` finds the counter for this class, or starts it at 0. It gives back a `&mut` reference, and `*` changes the number behind it.

<!-- mistake -->
### Common mistake: relying on the order of a `HashMap`

The order changes from one run to the next, so a report would look different every time. Use a `BTreeMap`, or put the keys in a list and sort it.

## Option and Result
<!-- id: option-and-result; level: intermediate -->

Rust has no `null`. A value that may be missing is an `Option`, and an action that may fail gives back a `Result`:

- `Option<T>` is `Some(value)` or `None`.
- `Result<T, E>` is `Ok(value)` or `Err(error)`.

You can't use the value inside before you say what happens in the other case. `match` always works. These are shorter:

| Method | What it does |
|---|---|
| `unwrap_or(0)` | Uses another value instead |
| `map(…)` | Changes the value inside, if there is one |
| `ok_or(error)` | Turns an `Option` into a `Result` |

<!-- example -->
### Real-world example: a booking that may not exist

```rust src/coach.rs
self.tickets.remove(&seat).ok_or(BookingError::NotBooked(seat))
```

`remove` gives back `None` if nobody has booked the seat. `ok_or` turns that into an error with a clear reason.

<!-- mistake -->
### Common mistake: `unwrap()` on everything

`unwrap()` stops the whole program if there is no value. That is fine in a test. In a real program, use `?` or `match`. If something truly can't fail, `expect("the name is valid")` at least writes down why.

## Handling Errors
<!-- id: error-handling; level: intermediate -->

The question mark is the usual way to deal with errors. `storage::load(file)?` means: if this is `Ok`, take the value and go on. If it's `Err`, leave this function now and hand the error to whoever called it.

Give your program its own error type, usually an enum. Implement `Display` for a clear message. With `From`, the question mark can also turn errors of other libraries into yours.

`panic!` is for mistakes in the program itself, not for things that users do.

<!-- example -->
### Real-world example: errors with a reason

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

`fs::write` fails with an `io::Error`. Because of `From`, the question mark turns it into a `BookingError`.

<!-- mistake -->
### Common mistake: using text as an error

`Result<Ticket, String>` is quick to write, but other code can then only show the text. With `BookingError::SeatTaken(seat)`, it can also react, for example by suggesting the next free seat.

## Traits and Generics
<!-- id: traits-and-generics; level: intermediate -->

A **trait** is a list of methods that a type promises to have, like an interface in TypeScript. `impl Display for Seat` says how a seat turns into text. After that, `println!("{seat}")` and `seat.to_string()` work.

**Generics** let one function work with many types. `fn cheapest<T: Priced>(items: &[T])` accepts a list of anything that has a price. The compiler makes a separate, fast version for each type that you use.

If one list has to hold different types, use `Box<dyn Priced>`. Then the program finds the right method while it runs.

<!-- example -->
### Real-world example: how a seat becomes text

```rust src/ticket.rs
impl fmt::Display for Seat {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{}{}", self.row, self.number)
    }
}
```

`Display` and `FromStr` belong to the standard library. `FromStr` does the opposite: it lets you write `"C2".parse()`.

<!-- mistake -->
### Common mistake: a trait for a single type

A trait helps when several types share an ability, or when a library asks for it. For one type, ordinary methods are easier to read.

## Closures and Iterators
<!-- id: closures-and-iterators; level: intermediate -->

A **closure** is a small function without a name: `|seat| seat.class()`. It can use the variables around it. With `move`, it takes them over instead of borrowing them.

An **iterator** gives you values one by one. You join steps such as `filter` and `map` into a chain, and the end of the chain collects the result with `sum`, `count` or `collect`. The finished program is as fast as a loop written by hand.

<!-- example -->
### Real-world example: the income so far

```rust src/coach.rs
self.tickets
    .iter()
    .filter(|(_, ticket)| ticket.is_paid())
    .map(|(seat, _)| seat.class().fare())
    .sum()
```

Read it from top to bottom: take all tickets, keep the paid ones, find each fare, and add them up.

<!-- mistake -->
### Common mistake: a chain that never runs

Iterators are lazy. `tickets.iter().map(print)` does nothing until something asks for the values, and the compiler warns you about it. For an action such as printing, use a `for` loop.

## Lifetimes
<!-- id: lifetimes; level: intermediate -->

A **lifetime** says how long a reference is valid. Most of the time, the compiler works it out alone. You write one when it can't know, for example when a struct holds a reference, or when a function takes two references and gives back one.

`'a` is only a name. `struct Report<'a> { coach: &'a Coach }` means: a report can't live longer than the coach that it borrows. A lifetime never makes a value live longer. It only describes what is already true.

`'static` means that the value stays for the whole program, such as text in your code.

<!-- example -->
### Real-world example: a report that borrows the coach

```rust src/report.rs
pub struct Report<'a> {
    coach: &'a Coach,
}

impl<'a> Report<'a> {
    pub fn new(coach: &'a Coach) -> Self {
        Report { coach }
    }
```

The report doesn't copy 40 tickets just to print them. If the coach were removed while a report still exists, the program wouldn't compile.

<!-- mistake -->
### Common mistake: returning a reference to a local variable

A variable inside a function is gone when the function ends, so a reference to it would point to nothing. No lifetime can fix that. Give back the value itself, for example a `String` instead of a `&str`.

## Modules and Visibility
<!-- id: modules-and-visibility; level: intermediate -->

A **module** groups code that belongs together. `mod coach;` loads the file `src/coach.rs`. Everything in it is private until you write `pub`.

`use` brings a name into the file, and `crate::` starts at the top of your own crate. With `pub use`, you choose which names other programs see, no matter which file they are in.

<!-- example -->
### Real-world example: what the library shows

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

Other code writes `bus_counter::Ticket`. If `Ticket` later moves to another file, nothing outside has to change.

<!-- mistake -->
### Common mistake: adding `mod` in every file

`mod coach;` belongs in one place, usually `lib.rs` or `main.rs`. Other files reach the module with `use crate::coach::Coach;`. A second `mod coach;` makes the compiler look for a file that doesn't exist.

## Testing
<!-- id: testing; level: intermediate -->

`cargo test` runs every function marked with `#[test]`. A test fails if it stops with an error, for example because an `assert_eq!` isn't true.

- **Unit tests** are in the same file, in a module with `#[cfg(test)]`. They can also use private functions.
- **Integration tests** are in the `tests/` folder. They use your crate as any other program would.

Rust even runs the examples in your `///` comments, so the documentation can't go out of date.

<!-- example -->
### Real-world example: a seat is sold only once

```rust tests/counter.rs
#[test]
fn a_seat_is_sold_only_once() {
    let mut coach = Coach::new("Dhaka to Khulna");
    coach.book(seat("C2"), ticket("Nusrat Jahan", Payment::Cash)).unwrap();

    let second = coach.book(seat("c2"), ticket("Rafi Islam", Payment::Cash));

    assert!(matches!(second, Err(BookingError::SeatTaken(_))));
```

`matches!` checks which error came back without comparing everything inside it.

<!-- mistake -->
### Common mistake: testing only what works

The compiler already finds many mistakes, so the rules of your program are what's left to test. Try the seat that is taken, the empty name and the broken line in the file.

## Threads and Shared Data
<!-- id: threads-and-shared-data; level: intermediate -->

A **thread** does work at the same time as the rest of the program. `thread::spawn` starts one, and `join` waits for its result.

If several threads use the same value, you need two things:

- `Arc` lets several threads own one value. It's freed when the last one is done.
- `Mutex` lets only one thread at a time change it. `lock()` waits for its turn, and the lock opens by itself when the result goes out of use.

If you forget one of them, the program doesn't compile. In most languages, this mistake shows up only on a busy day, when two people get the same seat.

<!-- example -->
### Real-world example: two counters, one coach

```rust src/counters.rs
let coach = Arc::clone(&coach);
workers.push(thread::spawn(move || {
```

```rust src/counters.rs
// The lock opens again at the end of this line.
if coach.lock().unwrap().book(seat, ticket).is_err() {
```

`Arc::clone` copies only the pointer, not the coach. Both counters try to sell all 40 seats, and exactly 40 requests are refused.

<!-- mistake -->
### Common mistake: keeping the lock while you do slow work

All other threads wait as long as you hold it. Take what you need, let the lock go, and then write the file or send the message.

## Smart Pointers
<!-- id: smart-pointers; level: advanced -->

A **smart pointer** holds the address of a value and also takes care of it. These three are for code that runs in one thread:

| Type | What it does | When you use it |
|---|---|---|
| `Box<T>` | Has one owner, and keeps the value on the **heap**, the memory for values of any size | For a type that contains itself, or a `dyn` trait |
| `Rc<T>` | Has several owners, and frees the value after the last one | For data that several parts of a program read |
| `RefCell<T>` | Lets you change a value through a `&`, and checks the borrowing rules while the program runs | Inside an `Rc`, if the data also changes |

Try an ordinary value or a reference first. Between threads, `Arc` and `Mutex` do the work of `Rc` and `RefCell`.

<!-- example -->
### Real-world example: two screens, one number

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

Both screens own the same number. `Rc::clone` copies only the pointer and counts one more owner. `borrow_mut` lets you change the number until the end of that line.

<!-- mistake -->
### Common mistake: borrowing a `RefCell` twice

If a `borrow()` is still in use when you call `borrow_mut()`, the compiler says nothing, but the running program stops with `RefCell already borrowed`. Keep every borrow short, for example in curly brackets of its own. Don't call other functions while you hold one.

## Trait Objects
<!-- id: trait-objects; level: advanced -->

A function can accept every type that has a certain trait. There are two ways to write this:

| | Generics: `&impl Discount` | Trait object: `&dyn Discount` |
|---|---|---|
| The right method is chosen | While compiling | While the program runs |
| The compiler makes | One version for each type | One version for all types |
| One list can hold | One type | Different types |

A `&dyn Discount` consists of two addresses. One leads to the value, and the other to its **vtable**, a table with the methods of its type. So each call takes a small detour.

Generics are the usual choice. Take `dyn` if a list mixes types, or if only the running program knows which type it gets.

<!-- example -->
### Real-world example: different discounts in one list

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

Two structs can have different sizes, but every `Box<dyn Discount>` has the same size. So they fit into one list. `fold` passes the fare from one discount to the next.

<!-- mistake -->
### Common mistake: a method that returns `Self`

With `fn copy(&self) -> Self;` in the trait, the compiler says that `Discount` is `not dyn compatible`. A trait object hides its type, so nobody knows how large the result would be. Generic methods cause the same error. Add `where Self: Sized` to such a method. The trait then works with `dyn` again, only without this method.

## Channels
<!-- id: channels; level: advanced -->

A **channel** carries values from one thread to another. Rust's own channels are in `std::sync::mpsc`. The name means "multiple producer, single consumer": many threads may send, and one receives.

- `send` gives the value away. The sender can't use it any more, so nobody needs a lock.
- `recv` waits for the next value. A `for` loop over the receiver does the same, and ends when the last sender is gone.
- `mpsc::channel()` stores as many values as you send. With `mpsc::sync_channel(100)`, a sender has to wait while 100 values are still unread. So a fast sender can't fill the memory.

Use a channel to hand over work or results. Use a `Mutex` if several threads work on the same data.

<!-- example -->
### Real-world example: only one thread writes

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

Each counter has a sender of its own. Only one place writes the lines, so they never get mixed up. Their order can change from run to run.

<!-- mistake -->
### Common mistake: a sender that nobody drops

Without `drop(sender)`, the first sender still exists after both counters have finished. The loop then waits for ever, and you see no error. The program only seems to hang. Drop the first sender, or give it to the last thread.

## Macros
<!-- id: macros; level: advanced -->

A **macro** writes code for you while the program is compiled. You call it with `!`, as in `println!` or `vec!`. With `macro_rules!`, you write your own. Like `match`, it has a pattern on the left, and on the right the code that takes its place:

| In the pattern | What it accepts |
|---|---|
| `$fare:expr` | An expression, such as `850 + 50` |
| `$name:ident` | A name, such as `Business` |
| `$kind:ty` | A type, such as `u32` |
| `$( … ),*` | Any number of these, with commas between them |

Unlike a function, a macro takes any number of values, and it can write whole structs and `impl` blocks. If a function is enough, write a function. It's easier to read, and its error messages are clearer.

<!-- example -->
### Real-world example: a short way to list fares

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

The left side finds every pair, and the right side writes `("Khulna", 850)` and so on. `$(,)?` allows a comma after the last pair. The full path `std::collections::BTreeMap` works in every file, also without a `use` line.

<!-- mistake -->
### Common mistake: writing an input twice

A macro copies code, not results. With `($value:expr) => { $value + $value }`, the call `double!(next_ticket())` takes two tickets. Save the value first with `let value = $value;`, and then use `value`.

## Async and Futures
<!-- id: async-and-futures; level: advanced -->

If you call an `async fn`, nothing happens yet. You get a **future**, a value that describes the work. A Promise in JavaScript starts at once, but a future runs only when something **polls** it, that is, asks it to go on. It answers in one of two ways:

- `Poll::Ready(value)`: the work is finished.
- `Poll::Pending`: it has to wait, for example for the network. It will call its **waker** when it can go on.

`.await` polls another future and waits for its value. The outermost future is polled by a **runtime**, which sleeps until a waker calls. Rust's standard library has no runtime, so most projects use the crate Tokio. This way, a few threads can look after thousands of connections that mostly wait.

<!-- example -->
### Real-world example: calling isn't running

```rust Playground
async fn fare(seat: &str) -> u32 {
    println!("Looking up {seat}");
    850
}

let work = fare("C2"); // prints nothing
println!("Nothing has happened yet");
println!("৳{}", block_on(work)); // now it runs
```

`block_on` polls one future until it's finished. A runtime brings such a function. With Tokio, you usually write `#[tokio::main]` above `async fn main()`, and then `fare("C2").await`.

<!-- mistake -->
### Common mistake: blocking the thread

`std::thread::sleep` or a long calculation in an `async fn` doesn't let go of the thread. All other futures on that thread stand still. In Tokio, write `tokio::time::sleep(…).await`, and hand long calculations to `tokio::task::spawn_blocking`.

## Unsafe Rust
<!-- id: unsafe-rust; level: advanced -->

The compiler can't check everything, for example an address that comes from a library in C. With `unsafe`, you take over this check yourself. It allows five things:

- reading or writing through a **raw pointer** (`*const T` or `*mut T`), an address without any guarantee
- calling a function that is marked `unsafe`
- using a `static mut` variable
- reading a field of a `union`
- implementing an `unsafe` trait, such as `Send`

Everything else stays switched on: the types, the borrow checker and the check of `list[i]`.

Keep the block small, and put a safe function around it that checks all conditions. A `// SAFETY:` comment says why the block is right.

<!-- example -->
### Real-world example: changing two parts of one list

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

The borrow checker doesn't see that the two parts are separate, so it refuses two `&mut` to the same list. Here, `assert!` makes sure of it, and callers don't need `unsafe`. The standard library already has this function: `split_at_mut`.

<!-- mistake -->
### Common mistake: trusting it because it works

If an `unsafe` block breaks a rule, that is **undefined behavior**. The program may work today, and damage data after the next change or in the `--release` version. Normal tests often miss this. `cargo +nightly miri test` runs them with Miri, a tool that finds many of these mistakes.
