"""The numbers in both guides must be the numbers of the data."""
import re
from datetime import date

import pytest

import check_totals as shop
from check_totals import DATA, keep, load, percent, read, taka
from formulas import read as read_text

LINES = load()
LAST_SALE = max(line.order_date for line in LINES)
YEARS = (2024, 2025, 2026)


@pytest.fixture(scope="module", params=["GUIDE.md", "GUIDE.bn.md"])
def guide(request):
    return read_text(request.param)


def row(*cells: str) -> str:
    return f"| {' | '.join(cells)} |"


def test_table_of_measures(guide):
    columns = [LINES, keep(LINES, year=2026), keep(LINES, division="Dhaka")]
    for together in zip(*map(shop.report, columns), strict=True):
        name = together[0][0]
        assert row(name, *(value for _, value in together)) in guide


@pytest.mark.parametrize("year", YEARS)
def test_table_of_years(guide, year):
    now = shop.total_sales(keep(LINES, year=year))
    before, same_days = shop.sales_last_year(LINES, year), shop.sales_same_days_last_year(LINES, year, LAST_SALE)
    assert row(str(year), taka(now), taka(before or None), percent(shop.growth(now, before)),
               taka(same_days or None), percent(shop.growth(now, same_days))) in guide


def test_categories_and_divisions(guide):
    everything = shop.total_sales(LINES)
    for category, amount in shop.group(LINES, lambda line: line.product.category).items():
        assert row(category, taka(amount), percent(amount / everything)) in guide
    for division, amount in shop.group(LINES, lambda line: line.customer.division).items():
        assert row(division, taka(amount), shop.best_product(keep(LINES, division=division))) in guide


def test_roles(guide):
    seen = {"Dhaka office": keep(LINES, division="Dhaka")}
    for manager in ("kamal@example.com", "tanvir@example.com"):
        seen[f"Area manager, {manager}"] = keep(LINES, manager=manager)
    for role, lines in seen.items():
        assert row(role, taka(shop.total_sales(lines))) in guide


def test_ranks_of_the_tea_set():
    totals = shop.group(LINES, lambda line: (line.product.category, line.product.name))
    best_first = sorted(totals, key=totals.get, reverse=True)
    assert best_first.index(("Kitchen", "Tea set")) == 3 - 1
    assert next(product for category, product in best_first if category == "Kitchen") == "Tea set"


def test_numbers_that_point_to_a_mistake(guide):
    rows = [item for year in YEARS for item in read(DATA / f"sales/{year}.csv")]
    once = [dict(items) for items in dict.fromkeys(tuple(item.items()) for item in rows)]

    def total(items, gap=0):
        amounts = [int(item["Quantity"]) * int(item["UnitPrice"]) - int(item["Discount"] or gap) for item in items]
        return taka(sum(amounts))

    delivered = [item for item in once if item["Status"] != "Cancelled"]
    assert total(delivered) == taka(shop.total_sales(LINES))
    mistakes = [
        total(rows),
        total(item for item in rows if item["Status"] != "Cancelled"),
        total(item for item in delivered if item["Discount"]),
    ]
    assert mistakes == ["৳2,986,380", "৳2,871,050", "৳407,770"]
    assert all(f"{number} |" in guide for number in mistakes)


def test_other_numbers_in_the_text(guide):
    assert f"{(date(2026, 12, 31) - date(2024, 1, 1)).days + 1:,}" == "1,096" and ("1,096" in guide or "১,০৯৬" in guide)
    assert taka(shop.sales_by_delivery_date(LINES, 2026, 12)) in guide
    prices = [int(product["ListPrice"]) for product in read(DATA / "products.csv")]
    assert [sum(price >= 2000 for price in prices), sum(700 <= price < 2000 for price in prices), sum(price < 700 for price in prices)] == [3, 6, 7]


def test_the_guide_names_every_file_and_measure(guide):
    for file in ["CleanText", "ReadSales", "Products", "Areas", "Customers", "Sales"]:
        assert f"| `{file}` | [`queries/{file}.pq`](queries/{file}.pq)" in guide
    for link in re.findall(r"\]\((queries|measures|theme)/([^)]+)\)", guide):
        assert (DATA.parent / "/".join(link)).exists()
