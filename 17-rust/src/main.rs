//! Reads the command that you typed, and prints the answer.

use std::path::Path;
use std::process::ExitCode;

use bus_counter::{BookingError, Coach, Payment, Report, Ticket, counters, storage};

const FILE: &str = "bookings.csv";
const HELP: &str = "Commands:
  seats                          show the free seats
  book C2 \"Nusrat Jahan\" cash    sell a seat: cash, unpaid or a mobile payment's number
  cancel C2                      take a ticket back
  report                         show the tickets and the income
  rush                           let two counters sell the same seats at once";

fn main() -> ExitCode {
    let words: Vec<String> = std::env::args().skip(1).collect();
    match run(&words) {
        Ok(answer) => {
            println!("{answer}");
            ExitCode::SUCCESS
        }
        Err(problem) => {
            eprintln!("{problem}");
            ExitCode::FAILURE
        }
    }
}

fn run(words: &[String]) -> Result<String, BookingError> {
    let words: Vec<&str> = words.iter().map(String::as_str).collect();
    let file = Path::new(FILE);
    let mut coach = storage::load(file)?;

    match words.as_slice() {
        ["seats"] => {
            let free: Vec<String> = coach.free_seats().map(|seat| seat.to_string()).collect();
            Ok(format!("{} seats are free: {}", free.len(), free.join(" ")))
        }
        ["book", seat, name, payment] => {
            let seat = seat.parse()?;
            let ticket = Ticket::new(name, Payment::from(*payment))?;
            coach.book(seat, ticket)?;
            storage::save(&coach, file)?;
            Ok(format!("Seat {seat} is booked for {name}. The fare is ৳{}.", seat.class().fare()))
        }
        ["cancel", seat] => {
            let ticket = coach.cancel(seat.parse()?)?;
            storage::save(&coach, file)?;
            Ok(format!("{}'s ticket is cancelled.", ticket.passenger()))
        }
        ["report"] => Ok(Report::new(&coach).to_string()),
        ["rush"] => {
            let (coach, refused) = counters::rush(Coach::new("Dhaka to Khulna"), 2);
            Ok(format!("{} seats sold, {refused} requests refused, and no seat sold twice.", coach.sold()))
        }
        _ => Ok(HELP.to_string()),
    }
}
