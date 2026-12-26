//! What a seat, a fare and a ticket are.

use std::fmt;
use std::str::FromStr;

use crate::error::BookingError;

pub const ROWS: std::ops::RangeInclusive<char> = 'A'..='J';
pub const SEATS_PER_ROW: u8 = 4;

/// A seat such as C2: the second one in row C.
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord)]
pub struct Seat {
    row: char,
    number: u8,
}

impl Seat {
    /// All seats of a coach, from A1 to J4.
    pub fn all() -> impl Iterator<Item = Seat> {
        ROWS.flat_map(|row| (1..=SEATS_PER_ROW).map(move |number| Seat { row, number }))
    }

    pub fn class(self) -> Class {
        match self.row {
            'A'..='C' => Class::Business,
            _ => Class::Economy,
        }
    }
}

impl FromStr for Seat {
    type Err = BookingError;

    fn from_str(text: &str) -> Result<Self, Self::Err> {
        let wanted = text.to_uppercase();
        Seat::all()
            .find(|seat| seat.to_string() == wanted)
            .ok_or(BookingError::UnknownSeat(wanted))
    }
}

impl fmt::Display for Seat {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{}{}", self.row, self.number)
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash)]
pub enum Class {
    Business,
    Economy,
}

impl Class {
    /// The fare in taka.
    pub fn fare(self) -> u32 {
        match self {
            Class::Business => 1400,
            Class::Economy => 850,
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum Payment {
    Cash,
    Mobile { number: String },
    Unpaid,
}

impl From<&str> for Payment {
    fn from(text: &str) -> Self {
        match text {
            "cash" => Payment::Cash,
            "unpaid" => Payment::Unpaid,
            number => Payment::Mobile { number: number.to_string() },
        }
    }
}

impl fmt::Display for Payment {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            Payment::Cash => write!(f, "cash"),
            Payment::Unpaid => write!(f, "unpaid"),
            Payment::Mobile { number } => write!(f, "{number}"),
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Ticket {
    passenger: String,
    payment: Payment,
}

impl Ticket {
    pub fn new(passenger: &str, payment: Payment) -> Result<Self, BookingError> {
        let passenger = passenger.trim();
        if passenger.is_empty() || passenger.contains(',') {
            return Err(BookingError::BadName);
        }
        Ok(Ticket { passenger: passenger.to_string(), payment })
    }

    pub fn passenger(&self) -> &str {
        &self.passenger
    }

    pub fn payment(&self) -> &Payment {
        &self.payment
    }

    pub fn is_paid(&self) -> bool {
        self.payment != Payment::Unpaid
    }
}
