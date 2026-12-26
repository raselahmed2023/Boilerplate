//! Several counters that sell seats of the same coach at the same time.

use std::sync::{Arc, Mutex};
use std::thread;

use crate::coach::Coach;
use crate::ticket::{Payment, Seat, Ticket};

/// Every counter tries to sell every seat. Returns the coach and the number of refused requests.
pub fn rush(coach: Coach, counters: usize) -> (Coach, usize) {
    let coach = Arc::new(Mutex::new(coach));
    let mut workers = Vec::new();

    for counter in 1..=counters {
        let coach = Arc::clone(&coach);
        workers.push(thread::spawn(move || {
            let mut refused = 0;
            for seat in Seat::all() {
                let ticket = Ticket::new(&format!("Counter {counter}"), Payment::Cash).expect("the name is valid");
                // The lock opens again at the end of this line.
                if coach.lock().unwrap().book(seat, ticket).is_err() {
                    refused += 1;
                }
            }
            refused
        }));
    }

    let refused = workers.into_iter().map(|worker| worker.join().unwrap()).sum();
    let coach = Arc::into_inner(coach).expect("every counter has finished");
    (coach.into_inner().unwrap(), refused)
}
