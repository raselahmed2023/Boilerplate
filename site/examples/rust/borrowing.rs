struct Coach {
    passengers: Vec<String>,
}

// & borrows for reading
fn count(coach: &Coach) -> usize {
    coach.passengers.len()
}

// &mut borrows for changing
fn add(coach: &mut Coach, name: &str) {
    coach.passengers.push(name.to_string());
}

fn main() {
    let mut coach = Coach { passengers: Vec::new() };
    add(&mut coach, "Nusrat Jahan");
    add(&mut coach, "Rafi Islam");
    println!("{} passengers", count(&coach));

    let first = &coach.passengers[0];
    println!("First: {first}");
    add(&mut coach, "Mim Akter"); // Fine: `first` isn't used after this line
    println!("{} passengers", count(&coach));
}
