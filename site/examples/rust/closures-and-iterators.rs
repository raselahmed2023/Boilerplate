fn main() {
    let fares = [1400, 850, 0, 850];

    let total: u32 = fares.iter().sum();
    println!("Total: ৳{total}");

    let discount = 50;
    let reduced: Vec<u32> = fares
        .iter()
        .filter(|fare| **fare > 0)
        .map(|fare| fare - discount) // the closure uses `discount` from outside
        .collect();
    println!("{reduced:?}");

    // Nothing happens until something asks for the values
    let seats = ('A'..='B').flat_map(|row| (1..=2).map(move |number| format!("{row}{number}")));
    println!("{}", seats.collect::<Vec<_>>().join(" "));

    println!("Any free ticket? {}", fares.iter().any(|fare| *fare == 0));
}
