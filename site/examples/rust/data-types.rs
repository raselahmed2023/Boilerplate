fn main() {
    let fare: u32 = 850; // a whole number that is never negative
    let distance = 211.5; // f64
    let row: char = 'C';
    let paid = true;
    let seat = (row, 2); // a tuple
    let fares = [1400, 850]; // an array of two numbers

    println!("Seat {}{}, paid: {paid}", seat.0, seat.1);
    println!("Together: ৳{}", fares[0] + fares[1]);

    // Rust never converts numbers by itself
    println!("Per kilometre: ৳{:.2}", f64::from(fare) / distance);

    let seats: u8 = 250;
    println!("{:?}", seats.checked_add(10)); // None: 260 doesn't fit in a u8
}
