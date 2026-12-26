use std::fmt;

#[derive(Debug)]
enum BookingError {
    MissingPart,
    BadFare(String),
}

impl fmt::Display for BookingError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            BookingError::MissingPart => write!(f, "Write a name, a comma and a fare"),
            BookingError::BadFare(text) => write!(f, "{text} is not a fare"),
        }
    }
}

fn read(line: &str) -> Result<(String, u32), BookingError> {
    // `?` returns the error to the caller at once
    let (name, fare) = line.split_once(',').ok_or(BookingError::MissingPart)?;
    let fare = fare.parse().map_err(|_| BookingError::BadFare(fare.to_string()))?;
    Ok((name.to_string(), fare))
}

fn main() {
    for line in ["Nusrat,850", "Rafi", "Mim,free"] {
        match read(line) {
            Ok((name, fare)) => println!("{name} pays ৳{fare}"),
            Err(error) => println!("Skipped: {error}"),
        }
    }
}
