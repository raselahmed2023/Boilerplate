//! Everything that can go wrong, with a message for the person at the counter.

use std::error::Error;
use std::fmt;
use std::io;

use crate::ticket::Seat;

#[derive(Debug)]
pub enum BookingError {
    UnknownSeat(String),
    SeatTaken(Seat),
    NotBooked(Seat),
    BadName,
    BadLine(usize),
    File(io::Error),
}

impl fmt::Display for BookingError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            BookingError::UnknownSeat(text) => write!(f, "There is no seat {text}. Seats go from A1 to J4."),
            BookingError::SeatTaken(seat) => write!(f, "Seat {seat} is already sold. Choose another one."),
            BookingError::NotBooked(seat) => write!(f, "Nobody has booked seat {seat}."),
            BookingError::BadName => write!(f, "Write the passenger's name, without a comma."),
            BookingError::BadLine(number) => write!(f, "Line {number} of the bookings file can't be read."),
            BookingError::File(error) => write!(f, "The bookings file can't be used: {error}"),
        }
    }
}

impl Error for BookingError {}

impl From<io::Error> for BookingError {
    fn from(error: io::Error) -> Self {
        BookingError::File(error)
    }
}
