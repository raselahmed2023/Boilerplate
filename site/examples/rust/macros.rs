use std::collections::BTreeMap;

// Any number of `route => fare` pairs, with or without a comma at the end
macro_rules! fares {
    ($($route:expr => $taka:expr),* $(,)?) => {
        BTreeMap::from([$(($route, $taka)),*])
    };
}

// Writes a struct and its method, so that you don't repeat them
macro_rules! class {
    ($name:ident, $taka:expr) => {
        struct $name;
        impl $name {
            fn label(&self) -> String {
                format!("{}: ৳{}", stringify!($name), $taka)
            }
        }
    };
}

class!(Business, 1400);
class!(Economy, 850);

// `$value` stands here twice, so its code also runs twice
macro_rules! double_wrong {
    ($value:expr) => { $value + $value };
}

macro_rules! double {
    ($value:expr) => {{ let value = $value; value + value }};
}

fn main() {
    let fares = fares! { "Sylhet" => 700, "Khulna" => 850 };
    println!("{fares:?}");
    println!("{}, {}", Business.label(), Economy.label());

    let mut ticket = 0;
    let mut next = || { ticket += 1; ticket };
    println!("Wrong: {}", double_wrong!(next())); // 1 + 2
    println!("Right: {}", double!(next())); // 3 + 3
}
