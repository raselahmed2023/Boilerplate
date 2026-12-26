#[derive(Debug, Clone, PartialEq)]
struct Ticket {
    passenger: String,
    fare: u32,
    paid: bool,
}

impl Ticket {
    // No self: called as Ticket::new(...)
    fn new(passenger: &str, fare: u32) -> Self {
        Ticket { passenger: passenger.to_string(), fare, paid: false }
    }

    // &mut self: called as ticket.pay()
    fn pay(&mut self) {
        self.paid = true;
    }

    fn due(&self) -> u32 {
        if self.paid { 0 } else { self.fare }
    }
}

fn main() {
    let mut ticket = Ticket::new("Mim Akter", 850);
    println!("{} has to pay ৳{}", ticket.passenger, ticket.due());
    ticket.pay();
    println!("{ticket:?}");
}
