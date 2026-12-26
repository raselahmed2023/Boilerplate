//! One coach and its tickets. Nothing outside this file can change them directly.

use std::collections::BTreeMap;

use crate::error::BookingError;
use crate::ticket::{Seat, Ticket};

#[derive(Debug, PartialEq)]
pub struct Coach {
    route: String,
    tickets: BTreeMap<Seat, Ticket>,
}

impl Coach {
    pub fn new(route: &str) -> Self {
        Coach { route: route.to_string(), tickets: BTreeMap::new() }
    }

    /// Takes the ticket. If the seat is already sold, nothing changes.
    pub fn book(&mut self, seat: Seat, ticket: Ticket) -> Result<(), BookingError> {
        if self.tickets.contains_key(&seat) {
            return Err(BookingError::SeatTaken(seat));
        }
        self.tickets.insert(seat, ticket);
        Ok(())
    }

    /// Gives the ticket back to the caller.
    pub fn cancel(&mut self, seat: Seat) -> Result<Ticket, BookingError> {
        self.tickets.remove(&seat).ok_or(BookingError::NotBooked(seat))
    }

    pub fn ticket(&self, seat: Seat) -> Option<&Ticket> {
        self.tickets.get(&seat)
    }

    pub fn tickets(&self) -> impl Iterator<Item = (&Seat, &Ticket)> {
        self.tickets.iter()
    }

    pub fn free_seats(&self) -> impl Iterator<Item = Seat> {
        Seat::all().filter(|seat| !self.tickets.contains_key(seat))
    }

    /// The fares that passengers have already paid, in taka.
    pub fn income(&self) -> u32 {
        self.tickets
            .iter()
            .filter(|(_, ticket)| ticket.is_paid())
            .map(|(seat, _)| seat.class().fare())
            .sum()
    }

    pub fn route(&self) -> &str {
        &self.route
    }

    pub fn sold(&self) -> usize {
        self.tickets.len()
    }
}
