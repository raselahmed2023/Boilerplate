use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let free = Arc::new(Mutex::new(40)); // 40 seats, shared by all counters
    let mut counters = Vec::new();

    for counter in 1..=4 {
        let free = Arc::clone(&free);
        counters.push(thread::spawn(move || {
            let mut sold = 0;
            for _ in 0..15 {
                let mut free = free.lock().unwrap(); // one counter at a time
                if *free > 0 {
                    *free -= 1;
                    sold += 1;
                }
            }
            (counter, sold)
        }));
    }

    let mut total = 0;
    for handle in counters {
        let (counter, sold) = handle.join().unwrap();
        println!("Counter {counter} sold {sold}");
        total += sold;
    }
    println!("Together: {total}, free: {}", *free.lock().unwrap());
}
