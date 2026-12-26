struct Product {
    name: &'static str,
    price: u32,
}

fn main() {
    let products = [Product { name: "Tote bag", price: 850 }, Product { name: "Floor rug", price: 2400 }];

    for product in &products {
        println!("{:<12} ৳{}", product.name, product.price);
    }

    let total: u32 = products.iter().map(|product| product.price).sum();
    println!("{:<12} ৳{total}", "Total");
}
