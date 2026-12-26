use std::collections::HashMap;

fn main() {
    let mut waiting = vec!["Nusrat", "Rafi"];
    waiting.push("Mim");
    println!("{} people wait, first is {}", waiting.len(), waiting[0]);
    println!("{:?}", waiting.get(10)); // None. waiting[10] would stop the program.

    let mut sold: HashMap<&str, u32> = HashMap::new();
    for class in ["business", "economy", "economy"] {
        *sold.entry(class).or_insert(0) += 1;
    }
    println!("Economy: {}", sold["economy"]);

    // A HashMap has no fixed order, so sort before you print
    let mut classes: Vec<_> = sold.iter().collect();
    classes.sort();
    for (class, count) in classes {
        println!("{class}: {count}");
    }
}
