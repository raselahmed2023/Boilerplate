fn fare(row: char) -> u32 {
    // `if` gives back a value, and so does the function: no `return`, no semicolon
    if row <= 'C' { 1400 } else { 850 }
}

fn main() {
    let total = {
        let first = fare('A');
        let second = fare('D');
        first + second
    };
    println!("Two tickets cost ৳{total}");

    for row in 'A'..='D' {
        println!("Row {row}: ৳{}", fare(row));
    }
}
