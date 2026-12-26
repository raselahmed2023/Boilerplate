"""Makes the CSV files in data/. The seed is fixed, so everybody gets the same shop.

    python make_data.py

You don't need to run this. The files are already there.
"""
import csv
import random
from collections.abc import Sequence
from datetime import date, timedelta
from pathlib import Path

DATA = Path(__file__).parent / "data"
SEED = 2026
FIRST_DAY, LAST_DAY = date(2024, 1, 1), date(2026, 11, 30)

# id, name, name in Bangla, category as different people typed it, cost and today's price in taka
PRODUCTS = [
    ("P01", "Floor rug", "মেঝের কার্পেট", "Textiles", 1650, 2400),
    ("P02", "Nakshi kantha", "নকশি কাঁথা", "textiles", 2600, 3800),
    ("P03", "Cushion cover", "কুশন কভার", "Textiles ", 220, 380),
    ("P04", "Bed sheet set", "বিছানার চাদর সেট", "Textiles", 900, 1450),
    ("P05", "Door curtain", "দরজার পর্দা", "TEXTILES", 480, 750),
    ("P06", "Table lamp", "টেবিল ল্যাম্প", "Lighting", 780, 1250),
    ("P07", "Bamboo lantern", "বাঁশের লণ্ঠন", " Lighting", 420, 690),
    ("P08", "Wall light", "দেয়াল বাতি", "lighting", 650, 980),
    ("P09", "Clay vase", "মাটির ফুলদানি", "Decor", 260, 450),
    ("P10", "Wall clock", "দেয়াল ঘড়ি", "Decor", 520, 850),
    ("P11", "Picture frame", "ছবির ফ্রেম", "decor", 180, 320),
    ("P12", "Cane basket", "বেতের ঝুড়ি", "Decor ", 310, 520),
    ("P13", "Dinner set", "ডিনার সেট", "Kitchen", 2900, 3950),
    ("P14", "Tea set", "চায়ের সেট", "KITCHEN", 950, 1500),
    ("P15", "Water jug", "পানির জগ", "Kitchen", 240, 420),
    ("P16", "Serving tray", "পরিবেশনের ট্রে", "Kitchen", 350, 590),
]
POPULARITY = [5, 3, 9, 6, 6, 5, 4, 3, 7, 4, 6, 5, 2, 5, 7, 5]

# id, area, division, the manager who may see it, share of the customers
AREAS = [
    ("A01", "Dhanmondi", "Dhaka", "rahima@example.com", 16),
    ("A02", "Mirpur", "Dhaka", "rahima@example.com", 18),
    ("A03", "Uttara", "Dhaka", "rahima@example.com", 14),
    ("A04", "Narayanganj", "Dhaka", "rahima@example.com", 8),
    ("A05", "Agrabad", "Chattogram", "kamal@example.com", 12),
    ("A06", "Halishahar", "Chattogram", "kamal@example.com", 8),
    ("A07", "Zindabazar", "Sylhet", "sadia@example.com", 8),
    ("A08", "Boalia", "Rajshahi", "tanvir@example.com", 6),
    ("A09", "Sonadanga", "Khulna", "tanvir@example.com", 6),
    ("A10", "Khalishpur", "Khulna", "tanvir@example.com", 4),
]
FIRST_NAMES = "Rahim Karim Salma Nadia Fahim Tania Jamal Mitu Arif Sumaiya Hasan Lamia Rubel Shirin Tuhin Farzana".split()
LAST_NAMES = "Uddin Hossain Akter Khan Chowdhury Islam Begum Sarkar Mia Rahman".split()

# The first day of each Eid, and the days before it when people buy more.
EID_AL_FITR = [date(2024, 4, 11), date(2025, 3, 31), date(2026, 3, 21)]
EID_AL_ADHA = [date(2024, 6, 17), date(2025, 6, 7), date(2026, 5, 28)]
ORDERS = {2024: 330, 2025: 390, 2026: 410}
PRICE_LEVEL = {2024: 0.90, 2025: 0.95, 2026: 1.00}
CHANNELS = ["Shop", "Facebook", "Website"]
CHANNEL_SHARES = {2024: [60, 28, 12], 2025: [50, 31, 19], 2026: [42, 32, 26]}

Row = list[object]


def pick(rng: random.Random, options: Sequence, weights: Sequence[float]):
    """Picks one option. It uses only random(), whose numbers are the same in every Python version."""
    point = rng.random() * sum(weights)
    for option, weight in zip(options, weights):
        point -= weight
        if point < 0:
            return option
    return options[-1]


def demand(day: date) -> float:
    """How busy the shop is on a day. A normal day is 1."""
    if any(0 <= (day - eid).days < 3 for eid in EID_AL_FITR + EID_AL_ADHA):
        return 0
    if (day.month, day.day) == (2, 29):
        return 0  # Closed for counting the stock. Comparing two years is easier without a leap day.
    before_fitr = any(0 < (eid - day).days <= 24 for eid in EID_AL_FITR)
    before_adha = any(0 < (eid - day).days <= 14 for eid in EID_AL_ADHA)
    return 1 + 2.4 * before_fitr + 1.2 * before_adha + 0.5 * (day.month in (11, 12))


def write_date(day: date) -> str:
    return f"{day:%d/%m/%Y}"


def make_customers(rng: random.Random, count: int = 120) -> list[Row]:
    rows: list[Row] = []
    for number in range(1, count + 1):
        name = f"{pick(rng, FIRST_NAMES, [1] * len(FIRST_NAMES))} {pick(rng, LAST_NAMES, [1] * len(LAST_NAMES))}"
        messy = pick(rng, [name, name.upper(), f" {name}", name.replace(" ", "  "), name.lower()], [80, 6, 5, 5, 4])
        area = pick(rng, AREAS, [share for *_, share in AREAS])
        rows.append([f"C{number:03}", messy, area[0], None])
    return rows


def make_sales(rng: random.Random, customers: list[Row]) -> dict[int, list[Row]]:
    regulars = [1 + 6 * rng.random() ** 4 for _ in customers]
    first_order: dict[object, date] = {}
    sales: dict[int, list[Row]] = {}
    for year, count in ORDERS.items():
        days = [day for n in range(366) if (day := date(year, 1, 1) + timedelta(n)).year == year and day <= LAST_DAY]
        weights = [demand(day) for day in days]
        order_days = sorted([pick(rng, days, weights) for _ in range(count - 1)] + [days[-1]])
        rows: list[Row] = []
        for number, day in enumerate(order_days, start=1):
            customer = pick(rng, customers, regulars)
            first_order.setdefault(customer[0], day)
            channel = pick(rng, CHANNELS, CHANNEL_SHARES[year])
            cancelled = channel != "Shop" and day != LAST_DAY and rng.random() < 0.07
            delivered = day if channel == "Shop" else day + timedelta(1 + int(rng.random() * 7))
            basket: dict[str, tuple] = {}
            for _ in range(pick(rng, [1, 2, 3, 4], [35, 35, 20, 10])):
                product = pick(rng, PRODUCTS, POPULARITY)
                basket[product[0]] = product
            for product_id, *_, price in basket.values():
                unit_price = round(price * PRICE_LEVEL[year] / 10) * 10
                quantity = pick(rng, [1, 2, 3, 4, 6], [60, 22, 9, 6, 3] if price < 1000 else [80, 15, 5, 0, 0])
                reduced = pick(rng, [0, 0.05, 0.10], [84, 8, 8])
                discount = round(unit_price * quantity * reduced / 10) * 10
                rows.append([
                    f"S{year % 100}-{number:04}", write_date(day), "" if cancelled else write_date(delivered),
                    customer[0], product_id, channel, quantity, unit_price, discount or "",
                    "Cancelled" if cancelled else "Delivered",
                ])
        # The shop's program exported three lines twice.
        for position in (40, 200, 360):
            rows.insert(position, list(rows[position]))
        sales[year] = rows
    for customer in customers:
        joined = first_order.get(customer[0], date(2026, 10, 1)) - timedelta(int(rng.random() * 40))
        customer[3] = write_date(joined)
    return sales


def write_csv(path: Path, header: str, rows: list[Row]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8", newline="") as file:
        writer = csv.writer(file, lineterminator="\n")
        writer.writerow(header.split())
        writer.writerows(rows)


def make_all(folder: Path) -> None:
    rng = random.Random(SEED)
    customers = make_customers(rng)
    sales = make_sales(rng, customers)
    customers.insert(31, list(customers[30]))  # one customer is in the list twice
    write_csv(folder / "products.csv", "ProductID Product ProductBn Category CostPrice ListPrice", [list(row) for row in PRODUCTS])
    write_csv(folder / "areas.csv", "AreaID Area Division ManagerEmail", [list(row[:4]) for row in AREAS])
    write_csv(folder / "customers.csv", "CustomerID Customer AreaID JoinedOn", customers)
    for year, rows in sales.items():
        header = "OrderNo OrderDate DeliveryDate CustomerID ProductID Channel Quantity UnitPrice Discount Status"
        write_csv(folder / "sales" / f"{year}.csv", header, rows)


if __name__ == "__main__":
    make_all(DATA)
    print(f"Wrote the files in {DATA}")
