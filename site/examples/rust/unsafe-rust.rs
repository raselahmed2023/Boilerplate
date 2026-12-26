use std::slice;

// Safe to call: the function checks what the unsafe code relies on
fn split(seats: &mut [u32], middle: usize) -> (&mut [u32], &mut [u32]) {
    let length = seats.len();
    assert!(middle <= length, "there are only {length} seats");
    let start = seats.as_mut_ptr();

    // SAFETY: both parts lie inside the slice, and they don't overlap
    unsafe {
        (
            slice::from_raw_parts_mut(start, middle),
            slice::from_raw_parts_mut(start.add(middle), length - middle),
        )
    }
}

fn main() {
    // Making a raw pointer is safe. Only reading through it is not.
    let fare = 850;
    let pointer = &raw const fare;
    // SAFETY: `fare` still exists, and nobody changes it
    println!("Through the pointer: ৳{}", unsafe { *pointer });

    // Two parts of one list, and both may be changed at the same time
    let mut fares = [1400, 1400, 850, 850, 850];
    let (business, economy) = split(&mut fares, 2);
    business[0] += 100;
    economy[0] -= 50;
    println!("{business:?} and {economy:?}");

    // The standard library has the same function
    let (business, economy) = fares.split_at_mut(2);
    println!("{} business and {} economy seats", business.len(), economy.len());

    // unsafe { let a = &mut fares; let b = &mut fares; a[0] = b[0]; }
    // Remove the first two slashes above: the borrow checker still says no
}
