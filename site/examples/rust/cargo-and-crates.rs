// `cargo run` compiles your crate and then starts this function.
fn main() {
    println!("Welcome to the ticket counter");

    // std is Rust's standard library. It comes with every installation.
    let words = std::env::args().count();
    println!("The program was started with {words} word");
}
