use std::cell::RefCell;
use std::rc::Rc;

// A type that contains itself needs a Box. Otherwise its size would be endless.
enum Route {
    Stop(&'static str, Box<Route>),
    End,
}

fn print_route(route: &Route) {
    if let Route::Stop(name, rest) = route {
        println!("Stop: {name}");
        print_route(rest);
    }
}

struct Counter {
    name: &'static str,
    free: Rc<RefCell<u32>>, // the same number for every counter
}

impl Counter {
    fn sell(&self) {
        let mut free = self.free.borrow_mut();
        *free -= 1;
        println!("{} sold a seat, {free} left", self.name);
    }
}

fn main() {
    print_route(&Route::Stop("Dhaka", Box::new(Route::Stop("Khulna", Box::new(Route::End)))));

    let free = Rc::new(RefCell::new(40));
    let first = Counter { name: "Gabtoli", free: Rc::clone(&free) };
    let second = Counter { name: "Sayedabad", free: Rc::clone(&free) };
    first.sell();
    second.sell();
    println!("Owners: {}", Rc::strong_count(&free)); // two counters and `free`
    drop(first);
    println!("Owners: {}", Rc::strong_count(&free));

    // RefCell checks the borrowing rules while the program runs
    let reading = free.borrow();
    println!("{reading} seats. May change now: {}", free.try_borrow_mut().is_ok());
}
