use std::sync::mpsc;
use std::thread;

struct Sale {
    counter: u32,
    fare: u32,
}

fn main() {
    // At most 2 sales wait. A counter that is faster has to pause.
    let (sender, receiver) = mpsc::sync_channel(2);

    for counter in 1..=3 {
        let sender = sender.clone(); // one sender for each counter
        thread::spawn(move || {
            for fare in [1400, 850] {
                let sale = Sale { counter, fare };
                sender.send(sale).unwrap(); // the sale moves to the other side
            }
        }); // this counter's sender is gone here
    }
    drop(sender); // the first sender has to go too, or the loop never ends

    let mut income = 0;
    let mut sold = [0; 3];
    for sale in receiver {
        income += sale.fare;
        sold[sale.counter as usize - 1] += 1;
    }

    // The loop ended because no sender was left
    println!("Seats sold by each counter: {sold:?}");
    println!("Income: ৳{income}");
}
