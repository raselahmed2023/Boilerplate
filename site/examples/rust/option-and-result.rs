fn passenger(seat: &str) -> Option<&'static str> {
    match seat {
        "C2" => Some("Nusrat Jahan"),
        "D4" => Some("Mim Akter"),
        _ => None,
    }
}

fn read_fare(text: &str) -> Result<u32, String> {
    text.parse().map_err(|_| format!("\"{text}\" is not a fare"))
}

fn main() {
    println!("C2: {}", passenger("C2").unwrap_or("free"));
    println!("A1: {}", passenger("A1").unwrap_or("free"));

    if let Some(name) = passenger("D4") {
        println!("Call {name}");
    }

    for text in ["850", "free"] {
        match read_fare(text) {
            Ok(fare) => println!("৳{fare}"),
            Err(problem) => println!("{problem}"),
        }
    }
}
