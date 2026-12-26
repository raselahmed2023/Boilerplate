enum Payment {
    Cash,
    Mobile { number: String },
    Unpaid,
}

fn describe(payment: &Payment) -> String {
    match payment {
        Payment::Cash => "paid in cash".to_string(),
        Payment::Mobile { number } => format!("paid by phone, number {number}"),
        Payment::Unpaid => "not paid yet".to_string(),
    }
}

fn main() {
    let payments = [Payment::Cash, Payment::Mobile { number: "8N7A2K".to_string() }, Payment::Unpaid];
    for payment in &payments {
        println!("{}", describe(payment));
    }

    // Only one case matters? Then `if let` is shorter.
    if let Payment::Mobile { number } = &payments[1] {
        println!("Look up {number}");
    }
    // Delete the line with Payment::Unpaid in `match` and read the error
}
