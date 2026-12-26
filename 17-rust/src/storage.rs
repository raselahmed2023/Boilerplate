//! Keeps the bookings in a text file, one line for each ticket.

use std::fs;
use std::io;
use std::path::Path;

use crate::coach::Coach;
use crate::error::BookingError;
use crate::ticket::{Payment, Seat, Ticket};

const ROUTE: &str = "Dhaka to Khulna";

pub fn load(path: &Path) -> Result<Coach, BookingError> {
    match fs::read_to_string(path) {
        Ok(text) => parse(&text),
        // No file yet means that no seat is sold yet.
        Err(error) if error.kind() == io::ErrorKind::NotFound => Ok(Coach::new(ROUTE)),
        Err(error) => Err(error.into()),
    }
}

pub fn save(coach: &Coach, path: &Path) -> Result<(), BookingError> {
    let lines: Vec<String> = coach
        .tickets()
        .map(|(seat, ticket)| format!("{seat},{},{}\n", ticket.passenger(), ticket.payment()))
        .collect();
    fs::write(path, lines.concat())?;
    Ok(())
}

fn parse(text: &str) -> Result<Coach, BookingError> {
    let mut coach = Coach::new(ROUTE);
    for (index, line) in text.lines().enumerate() {
        let (seat, ticket) = parse_line(line).ok_or(BookingError::BadLine(index + 1))?;
        coach.book(seat, ticket)?;
    }
    Ok(coach)
}

fn parse_line(line: &str) -> Option<(Seat, Ticket)> {
    let (seat, rest) = line.split_once(',')?;
    let (name, payment) = rest.split_once(',')?;
    let ticket = Ticket::new(name, Payment::from(payment)).ok()?;
    Some((seat.parse().ok()?, ticket))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn reads_every_line() {
        let coach = parse("A1,Tanvir Hasan,cash\nD4,Mim Akter,unpaid\n").unwrap();
        assert_eq!(coach.sold(), 2);
        assert_eq!(coach.income(), 1400);
    }

    #[test]
    fn names_the_broken_line() {
        let problem = parse("A1,Tanvir Hasan,cash\nD4\n").unwrap_err();
        assert!(matches!(problem, BookingError::BadLine(2)));
    }
}
