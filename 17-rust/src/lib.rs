//! The rules of a ticket counter. `main.rs` only reads commands and prints.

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
