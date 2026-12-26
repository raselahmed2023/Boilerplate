//! Uses the crate as another program would: only through its public names.

use bus_counter::{BookingError, Coach, Payment, Report, Seat, Ticket, counters};

fn seat(name: &str) -> Seat {
    name.parse().unwrap()
}

fn ticket(name: &str, payment: Payment) -> Ticket {
    Ticket::new(name, payment).unwrap()
}

#[test]
fn a_seat_is_sold_only_once() {
    let mut coach = Coach::new("Dhaka to Khulna");
    coach.book(seat("C2"), ticket("Nusrat Jahan", Payment::Cash)).unwrap();

    let second = coach.book(seat("c2"), ticket("Rafi Islam", Payment::Cash));

    assert!(matches!(second, Err(BookingError::SeatTaken(_))));
    assert_eq!(coach.ticket(seat("C2")).unwrap().passenger(), "Nusrat Jahan");
}

#[test]
fn a_cancelled_seat_is_free_again() {
    let mut coach = Coach::new("Dhaka to Khulna");
    coach.book(seat("D1"), ticket("Mim Akter", Payment::Unpaid)).unwrap();

    assert_eq!(coach.cancel(seat("D1")).unwrap().passenger(), "Mim Akter");
    assert_eq!(coach.free_seats().count(), 40);
    assert!(matches!(coach.cancel(seat("D1")), Err(BookingError::NotBooked(_))));
}

#[test]
fn unknown_seats_and_empty_names_are_refused() {
    for name in ["", "K1", "A5", "A0", "seat"] {
        assert!(name.parse::<Seat>().is_err(), "{name} should not be a seat");
    }
    assert!(Ticket::new("  ", Payment::Cash).is_err());
}

#[test]
fn unpaid_tickets_are_not_income() {
    let mut coach = Coach::new("Dhaka to Khulna");
    coach
        .book(seat("A1"), ticket("Tanvir Hasan", Payment::Mobile { number: "8N7A2K".into() }))
        .unwrap();
    coach.book(seat("J4"), ticket("Mim Akter", Payment::Unpaid)).unwrap();

    assert_eq!(coach.income(), 1400);
    let report = Report::new(&coach).to_string();
    assert!(report.contains("Business: 1 sold") && report.contains("Paid so far: ৳1400"));
}

#[test]
fn two_counters_never_sell_the_same_seat() {
    let (coach, refused) = counters::rush(Coach::new("Dhaka to Khulna"), 2);
    assert_eq!((coach.sold(), refused), (40, 40));
}
