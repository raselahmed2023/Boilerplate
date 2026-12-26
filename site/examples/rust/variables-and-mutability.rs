const SEATS: u32 = 40;

fn main() {
    let route = "Dhaka to Khulna"; // never changes
    let mut sold = 0; // may change

    sold += 3;
    println!("{route}: {sold} of {SEATS} seats sold");

    // The same name can be used again for a new value
    let free = SEATS - sold;
    let free = format!("{free} seats left");
    println!("{free}");

    // Remove `mut` above, press Run and read the error
}
