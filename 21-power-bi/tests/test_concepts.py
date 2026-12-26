"""The numbers in the lessons must be the numbers of the data."""
from collections import Counter

import pytest

import check_totals as shop
from check_totals import DATA, load, percent, read, taka
from formulas import read as read_text

LINES = load()
RAW = [row for year in (2024, 2025, 2026) for row in read(DATA / f"sales/{year}.csv")]
BANGLA = str.maketrans("0123456789", "০১২৩৪৫৬৭৮৯")


@pytest.fixture(scope="module", params=["CONCEPTS.md", "CONCEPTS.bn.md"])
def says(request):
    """Checks that the lessons contain a number, in Latin or in Bangla digits."""
    text = read_text(request.param)

    def check(*numbers: str) -> bool:
        missing = [number for number in numbers if number not in text and number.translate(BANGLA) not in text]
        assert not missing
        return True

    return check


def month(year: int, number: int) -> int:
    return shop.total_sales([line for line in LINES if (line.order_date.year, line.order_date.month) == (year, number)])


def test_totals(says):
    assert says(taka(shop.total_sales(LINES)), taka(shop.online_sales(LINES)), f"{shop.orders(LINES):,}", str(shop.large_orders(LINES)))
    assert says(taka(shop.sales_by_delivery_date(LINES, 2026, 12)))
    products = shop.group(LINES, lambda line: line.product.name)
    assert max(products, key=products.get) == "Nakshi kantha" and says(taka(products["Nakshi kantha"]))
    textiles = shop.group(LINES, lambda line: line.product.category)["Textiles"]
    assert says(taka(textiles), percent(textiles / shop.total_sales(LINES)))
    assert says(taka(shop.total_sales(shop.keep(LINES, year=2026, division="Dhaka"))))
    for manager in ("kamal@example.com", "tanvir@example.com"):
        assert says(taka(shop.total_sales(shop.keep(LINES, manager=manager))))


def test_raw_files(says):
    categories = {product["Category"] for product in read(DATA / "products.csv")}
    assert len(categories) == 12 and says("12", "16")
    # Day and month both exist, and they are different.
    swapped = [row for row in RAW if int(row["OrderDate"][:2]) <= 12 and row["OrderDate"][:2] != row["OrderDate"][3:5]]
    assert says(str(len(swapped)), f"{len(RAW):,}")
    kept = {tuple(row.items()) for row in RAW if row["Status"] != "Cancelled"}
    assert len(kept) == len(LINES) and says(f"{len(LINES):,}", str(sum(dict(row)["Discount"] != "" for row in kept)))
    assert any(row["JoinedOn"].endswith("2023") for row in read(DATA / "customers.csv"))


def test_rows_of_an_order_and_of_a_product(says):
    assert says(str(sum(count > 1 for count in Counter(line.order_no for line in LINES).values())))
    assert says(str(sum(line.product.name == "Nakshi kantha" for line in LINES)))


def test_the_average_of_percentages_is_wrong(says):
    margins = [1 - line.quantity * line.product.cost_price / line.amount for line in LINES]
    assert says(percent(sum(margins) / len(margins)), percent(shop.profit_margin(LINES)))


def test_growth(says):
    last_sale = max(line.order_date for line in LINES)
    now = shop.total_sales(shop.keep(LINES, year=2026))
    assert says(percent(shop.growth(now, shop.sales_last_year(LINES, 2026))))
    assert says(percent(shop.growth(now, shop.sales_same_days_last_year(LINES, 2026, last_sale))))


def test_eid_moves(says):
    assert says(percent(shop.growth(month(2025, 3), month(2024, 3))), percent(-shop.growth(month(2025, 4), month(2024, 4))))
    best = max((month(year, number), year, number) for year in (2024, 2025, 2026) for number in range(1, 13))
    assert best[1:] == (2026, 3) and says(taka(best[0]))
