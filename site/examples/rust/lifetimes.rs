// The result lives as long as both texts do
fn longer<'a>(first: &'a str, second: &'a str) -> &'a str {
    if first.len() >= second.len() { first } else { second }
}

struct Report<'a> {
    names: &'a [String], // only borrowed, not copied
}

impl Report<'_> {
    fn print(&self) {
        for name in self.names {
            println!("- {name}");
        }
    }
}

fn main() {
    let names = vec!["Nusrat Jahan".to_string(), "Mim Akter".to_string()];
    println!("Longer: {}", longer(&names[0], &names[1]));

    let report = Report { names: &names };
    // drop(names); // Remove the first two slashes: the report would point to nothing
    report.print();
}
