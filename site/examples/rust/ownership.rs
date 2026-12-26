#[derive(Debug)]
struct Ticket {
    passenger: String,
}

// This function takes the ticket. It is gone for the caller.
fn collect(ticket: Ticket) {
    println!("Collected the ticket of {}", ticket.passenger);
} // The ticket's memory is freed here

fn main() {
    let ticket = Ticket { passenger: String::from("Nusrat Jahan") };
    let same = ticket; // The ticket moves. `ticket` can't be used any more.
    println!("{same:?}");

    collect(same);
    // println!("{same:?}"); // Remove the first two slashes and read the error

    let seat = 12;
    let copy = seat; // Simple values such as numbers are copied
    println!("{seat} and {copy}");
}
