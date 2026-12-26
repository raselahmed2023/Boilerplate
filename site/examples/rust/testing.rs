fn fare(row: char, child: bool) -> u32 {
    let full = if row <= 'C' { 1400 } else { 850 };
    if child { full / 2 } else { full }
}

// `cargo test` runs these and leaves out main()
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn children_pay_half() {
        assert_eq!(fare('A', true), 700);
    }
}

fn main() {
    // This editor runs main(), so check here in the same way
    assert_eq!(fare('A', false), 1400);
    assert_eq!(fare('D', false), 850);
    assert_eq!(fare('A', true), 700, "children pay half");
    println!("All checks passed");
}
