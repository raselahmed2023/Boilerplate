trait Discount {
    fn apply(&self, fare: u32) -> u32;
}

struct Student { percent: u32 }
struct EidOffer { taka: u32 }

impl Discount for Student {
    fn apply(&self, fare: u32) -> u32 { fare - fare * self.percent / 100 }
}

impl Discount for EidOffer {
    fn apply(&self, fare: u32) -> u32 { fare.saturating_sub(self.taka) }
}

// Generic: the compiler makes one version for each type
fn with_one<D: Discount>(fare: u32, discount: &D) -> u32 {
    discount.apply(fare)
}

// Trait objects: one version, and the list may mix types
fn with_all(fare: u32, discounts: &[Box<dyn Discount>]) -> u32 {
    discounts.iter().fold(fare, |fare, discount| discount.apply(fare))
}

fn main() {
    println!("Student: ৳{}", with_one(850, &Student { percent: 10 }));

    let discounts: Vec<Box<dyn Discount>> =
        vec![Box::new(Student { percent: 10 }), Box::new(EidOffer { taka: 100 })];
    println!("Both: ৳{}", with_all(850, &discounts));

    // A reference to a trait object also carries the address of the method table
    println!("&Student: {} bytes", size_of::<&Student>());
    println!("&dyn Discount: {} bytes", size_of::<&dyn Discount>());
}
