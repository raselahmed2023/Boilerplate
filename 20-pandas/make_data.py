"""Makes the order lists in data/, with the mistakes that people and programs make.

    python make_data.py          writes the same files again

You don't need to run it: the files are already there. The orders and the names are invented.
"""

import csv
from datetime import date, timedelta
from pathlib import Path
from random import Random

FOLDER = Path(__file__).parent / "data"
MONTHS = {date(2026, 9, 1): 90, date(2026, 10, 1): 105, date(2026, 11, 1): 130}

PRODUCTS = [
    # code, name, category, price, cost
    ("RUG-01", "Floor rug", "Home", 2400, 1700),
    ("LMP-01", "Table lamp", "Home", 900, 560),
    ("CUS-01", "Cushion cover", "Home", 350, 190),
    ("VAS-01", "Flower vase", "Home", 620, 340),
    ("SAR-01", "Cotton saree", "Clothing", 1850, 1200),
    ("PAN-01", "Panjabi", "Clothing", 1450, 900),
    ("SCF-01", "Silk scarf", "Clothing", 650, 380),
    ("BAG-01", "Jute bag", "Clothing", 850, 480),
    ("MUG-01", "Clay mug", "Kitchen", 220, 110),
    ("PLT-01", "Dinner plate", "Kitchen", 480, 300),
    ("JAR-01", "Spice jar", "Kitchen", 180, 90),
    ("TRY-01", "Wooden tray", "Kitchen", 750, 470),
]
AREAS = [
    # area, division, delivery charge
    ("Dhaka", "Dhaka", 60),
    ("Gazipur", "Dhaka", 80),
    ("Chattogram", "Chattogram", 120),
    ("Cumilla", "Chattogram", 120),
    ("Sylhet", "Sylhet", 130),
    ("Khulna", "Khulna", 120),
    ("Rajshahi", "Rajshahi", 120),
    ("Barishal", "Barishal", 130),
    ("Rangpur", "Rangpur", 130),
    ("Bandarban", "Chattogram", 150),
]
CUSTOMERS = [
    "Nusrat Jahan", "Tanvir Hasan", "Farhana Akter", "Imran Hossain", "Sadia Islam", "Rafiq Uddin",
    "Mitu Rani Das", "Arif Chowdhury", "Shirin Sultana", "Kamal Hossain", "Lamia Karim", "Jahid Alam",
    "Rupa Barua", "Sohel Rana", "Tahmina Begum", "Bijoy Saha", "Nadia Rahman", "Habib Khan",
    "Priya Ghosh", "Mahin Ahmed", "Salma Khatun", "Rakib Mia", "Anika Tasnim", "Joy Tripura",
]  # fmt: skip

# How else people write the same thing
AREA_SPELLINGS = {
    "Dhaka": ["dhaka", "DHAKA", " Dhaka ", "ঢাকা"],
    "Chattogram": ["Chittagong", "chattogram", "CHITTAGONG "],
    "Barishal": ["Barisal", "barishal"],
    "Sylhet": ["sylhet ", "SYLHET"],
}
PAYMENT_SPELLINGS = {
    "cash": ["Cash", "COD", "cash on delivery", "Cash "],
    "wallet": ["Mobile wallet", "WALLET"],
    "card": ["Card"],
}
BANGLA_DIGITS = str.maketrans("0123456789", "০১২৩৪৫৬৭৮৯")
COLUMNS = ["order_id", "ordered_on", "customer", "area", "product_code", "quantity", "unit_price", "payment", "status"]


def make_order(random: Random, number: int, day: date) -> dict:
    code, _, _, price, _ = random.choices(PRODUCTS, weights=[3, 5, 8, 4, 5, 6, 6, 8, 9, 6, 8, 4])[0]
    by_phone = random.random() < 0.35
    quantity = random.choices([1, 2, 3, 4, 6], weights=[50, 25, 12, 8, 5])[0]
    if (day.month, day.day) == (11, 11):  # One day with 10% off
        price = price * 9 // 10
    return {
        "order_id": f"{'P' if by_phone else 'W'}-{number}",
        "ordered_on": f"{day:%d/%m/%Y}" if by_phone else day.isoformat(),
        "customer": random.choice(CUSTOMERS),
        "area": random.choices([area for area, _, _ in AREAS[:-1]], weights=[40, 10, 16, 6, 8, 7, 6, 4, 3])[0],
        "product_code": code,
        "quantity": str(quantity),
        "unit_price": str(price),
        "payment": random.choices(["cash", "wallet", "card"], weights=[55, 35, 10])[0],
        "status": random.choices(["delivered", "returned", "cancelled"], weights=[88, 6, 6])[0],
    }


def make_untidy(random: Random, order: dict) -> dict:
    """Changes how some values are written, but not what they mean."""
    order = dict(order)
    if random.random() < 0.4:
        order["area"] = random.choice(AREA_SPELLINGS.get(order["area"], [order["area"].lower()]))
    if random.random() < 0.5:
        order["payment"] = random.choice(PAYMENT_SPELLINGS[order["payment"]])
    if random.random() < 0.15:
        order["product_code"] = random.choice([order["product_code"].lower(), f"{order['product_code']} "])
    if random.random() < 0.12:
        order["customer"] = random.choice([order["customer"].upper(), order["customer"].lower().replace(" ", "  ")])
    if random.random() < 0.12:
        order["quantity"] = random.choice([f"{order['quantity']} pcs", order["quantity"].translate(BANGLA_DIGITS)])
    if random.random() < 0.25:
        order["unit_price"] = random.choice([f"৳{int(order['unit_price']):,}", f"{order['unit_price']}.00"])
    if random.random() < 0.1:
        order["status"] = order["status"].title()
    return order


def make_lists() -> dict[str, list[dict]]:
    random = Random(2026)
    lists: dict[str, list[dict]] = {}
    number = 1001
    for first, count in MONTHS.items():
        days = [first + timedelta(days=step) for step in range(31) if (first + timedelta(days=step)).month == first.month]
        weights = [1.8 if day.weekday() in (3, 4) else 5 if (day.month, day.day) == (11, 11) else 1 for day in days]
        orders = []
        for day in sorted(random.choices(days, weights, k=count)):
            orders.append(make_untidy(random, make_order(random, number, day)))
            number += 1
        lists[f"orders-{first:%Y-%m}.csv"] = orders

    september, october, november = lists.values()

    # Values that nobody wrote down
    for column, count in [("area", 9), ("payment", 6), ("unit_price", 8)]:
        for order in random.sample(september + october + november, count):
            order[column] = ""

    # Orders that a person must look at
    september[20]["quantity"] = ""
    september[41]["product_code"] = "TOY-99"
    october[15]["quantity"] = "0"
    october[33]["ordered_on"] = "32/10/2026"
    october[70]["product_code"] = "TOY-99"
    november[8]["quantity"] = "200"
    november[52]["quantity"] = "two"
    november[90]["product_code"] = ""

    # The same order twice: exported again with the next month, or copied with a space behind it
    october[:0] = [dict(order) for order in september[-4:]]
    november[:0] = [dict(order) for order in october[-3:]]
    november.insert(60, {**november[59], "order_id": f"{november[59]['order_id']} "})
    return lists


def write_table(path: Path, columns: list[str], rows: list) -> None:
    with path.open("w", encoding="utf-8", newline="") as file:
        writer = csv.writer(file, lineterminator="\n")
        writer.writerow(columns)
        writer.writerows(rows)


def main(folder: Path = FOLDER) -> None:
    folder.mkdir(exist_ok=True)
    write_table(folder / "products.csv", ["code", "name", "category", "price", "cost"], PRODUCTS)
    write_table(folder / "areas.csv", ["area", "division", "delivery_charge"], AREAS)
    for name, orders in make_lists().items():
        write_table(folder / name, COLUMNS, [[order[column] for column in COLUMNS] for order in orders])


if __name__ == "__main__":
    main()
