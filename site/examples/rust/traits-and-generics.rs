trait Priced {
    fn price(&self) -> u32;

    // A method that every type gets for free
    fn label(&self) -> String {
        format!("৳{}", self.price())
    }
}

struct Ticket;
struct Luggage { kilos: u32 }

impl Priced for Ticket {
    fn price(&self) -> u32 { 850 }
}

impl Priced for Luggage {
    fn price(&self) -> u32 { self.kilos * 20 }
}

// Works for every type that can say its price
fn cheapest<T: Priced>(items: &[T]) -> Option<&T> {
    items.iter().min_by_key(|item| item.price())
}

fn main() {
    println!("{} and {}", Ticket.label(), Luggage { kilos: 12 }.label());

    let bags = [Luggage { kilos: 9 }, Luggage { kilos: 4 }];
    if let Some(bag) = cheapest(&bags) {
        println!("The cheapest bag has {} kilos", bag.kilos);
    }

    // dyn: different types in one list
    let items: Vec<Box<dyn Priced>> = vec![Box::new(Ticket), Box::new(Luggage { kilos: 5 })];
    let total: u32 = items.iter().map(|item| item.price()).sum();
    println!("Together: ৳{total}");
}
