import csv
from datetime import date

import pytest

from check_totals import DATA, load, read
from make_data import make_all

FILES = ["products.csv", "areas.csv", "customers.csv", "sales/2024.csv", "sales/2025.csv", "sales/2026.csv"]
SALES = [row for name in FILES[3:] for row in read(DATA / name)]


def test_the_seed_always_makes_the_same_files(tmp_path):
    make_all(tmp_path)
    for name in FILES:
        assert (tmp_path / name).read_text(encoding="utf-8") == (DATA / name).read_text(encoding="utf-8"), name


@pytest.mark.parametrize(("name", "key"), [("products.csv", "ProductID"), ("customers.csv", "CustomerID")])
def test_every_sale_has_its_product_and_customer(name, key):
    assert {row[key] for row in SALES} <= {row[key] for row in read(DATA / name)}


def test_every_customer_lives_in_a_known_area():
    assert {row["AreaID"] for row in read(DATA / "customers.csv")} <= {row["AreaID"] for row in read(DATA / "areas.csv")}


def test_the_files_contain_the_problems_that_power_query_repairs():
    customers = read(DATA / "customers.csv")
    assert len(customers) == 121 and len({row["CustomerID"] for row in customers}) == 120
    assert len(SALES) - len({tuple(row.items()) for row in SALES}) == 9
    assert any(row["Status"] == "Cancelled" and row["DeliveryDate"] == "" for row in SALES)
    assert {"Textiles", "textiles", "Textiles ", "TEXTILES"} <= {row["Category"] for row in read(DATA / "products.csv")}


def test_an_order_never_has_the_same_product_twice():
    lines = load()
    assert len({(line.order_no, line.product.name) for line in lines}) == len(lines)


def test_the_last_sale_is_on_the_last_day_of_november():
    assert max(line.order_date for line in load()) == date(2026, 11, 30)


def test_the_bangla_names_survive():
    with (DATA / "products.csv").open(encoding="utf-8", newline="") as file:
        assert next(row for row in csv.DictReader(file) if row["ProductID"] == "P02")["ProductBn"] == "নকশি কাঁথা"
