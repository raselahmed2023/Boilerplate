fn greet(name: &str) -> String {
    format!("Welcome, {name}")
}

fn main() {
    let mut name = String::from("Nusrat"); // owned, and can grow
    name.push_str(" Jahan");
    println!("{}", greet(&name));

    let first: &str = &name[0..6]; // borrows a part of it
    println!("{first}");

    let bangla = "নুসরাত";
    println!("{} bytes, {} characters", bangla.len(), bangla.chars().count());

    let line = "C2,Nusrat Jahan,cash";
    for part in line.split(',') {
        println!("- {part}");
    }
}
