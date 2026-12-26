//! Turns a coach into text for people. It only borrows the coach.

use std::collections::HashMap;
use std::fmt;

use crate::coach::Coach;
use crate::ticket::Class;

pub struct Report<'a> {
    coach: &'a Coach,
}

impl<'a> Report<'a> {
    pub fn new(coach: &'a Coach) -> Self {
        Report { coach }
    }

    fn sold_by_class(&self) -> HashMap<Class, u32> {
        let mut sold = HashMap::new();
        for (seat, _) in self.coach.tickets() {
            *sold.entry(seat.class()).or_insert(0) += 1;
        }
        sold
    }
}

impl fmt::Display for Report<'_> {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        writeln!(f, "{}", self.coach.route())?;
        for (seat, ticket) in self.coach.tickets() {
            writeln!(f, "  {seat}  {:<20} {}", ticket.passenger(), ticket.payment())?;
        }
        let sold = self.sold_by_class();
        for class in [Class::Business, Class::Economy] {
            writeln!(f, "{class:?}: {} sold", sold.get(&class).unwrap_or(&0))?;
        }
        write!(f, "Paid so far: ৳{}", self.coach.income())
    }
}
