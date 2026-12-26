mod counter {
    pub struct Coach {
        sold: Vec<u32>, // private: only this module can change it
    }

    impl Coach {
        pub fn new() -> Self {
            Coach { sold: Vec::new() }
        }

        pub fn book(&mut self, seat: u32) -> bool {
            if self.sold.contains(&seat) {
                return false;
            }
            self.sold.push(seat);
            true
        }

        pub fn count(&self) -> usize {
            self.sold.len()
        }
    }
}

use counter::Coach;

fn main() {
    let mut coach = Coach::new();
    println!("{}", coach.book(12));
    println!("{}", coach.book(12));
    println!("{} sold", coach.count());
    // coach.sold.push(12); // Remove the first two slashes and read the error
}
