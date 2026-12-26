"""Compares the report with totals that plain Python works out, slowly but plainly."""

import csv
from collections import defaultdict
from datetime import datetime

import pytest
from conftest import DATA

from shop_report.build import build_report, make_notes
from shop_report.checks import DataProblem

DIGITS = str.maketrans("০১২৩৪৫৬৭৮৯", "0123456789", "৳, pcs")


def read(name):
    with (DATA / name).open(encoding="utf-8", newline="") as file:
        return list(csv.DictReader(file))


@pytest.fixture(scope="module")
def slow_totals():
    products = {row["code"]: row for row in read("products.csv")}
    totals, seen = defaultdict(int), set()
    for path in sorted(DATA.glob("orders-*.csv")):
        for row in read(path.name):
            product = products.get(row["product_code"].strip().upper())
            quantity = row["quantity"].translate(DIGITS)
            number = row["order_id"].strip()
            if number in seen or not product or not quantity.isdigit() or not 1 <= int(quantity) <= 50:
                continue
            seen.add(number)
            try:
                day = datetime.strptime(row["ordered_on"], "%d/%m/%Y" if "/" in row["ordered_on"] else "%Y-%m-%d")
            except ValueError:
                continue
            if row["status"].strip().lower() == "delivered":
                price = float(row["unit_price"].translate(DIGITS) or product["price"])
                totals[f"{day:%Y-%m}", product["category"]] += int(quantity) * int(price)
    return totals


def test_the_report_agrees_with_plain_python(slow_totals):
    table = build_report(DATA).tables["Categories"]
    assert {(month, category): table.loc[category, month] for category in table.index for month in table} == slow_totals


def test_every_table_has_the_same_total():
    report = build_report(DATA)
    total = report.sales["amount"].sum()
    assert report.tables["Months"]["sales"].sum() == total
    assert report.tables["Categories"].to_numpy().sum() == total
    assert report.tables["Days"]["sales"].sum() == total


def test_no_order_is_lost(real_orders):
    orders, rejected = real_orders
    numbers = {row["order_id"].strip() for path in DATA.glob("orders-*.csv") for row in read(path.name)}
    assert len(orders) + len(rejected) == len(numbers) == 325
    assert len(rejected) == 8


def test_one_month(slow_totals):
    report = build_report(DATA, "2026-10")
    assert report.tables["Months"].index.tolist() == ["2026-10"]
    assert report.sales["amount"].sum() == sum(amount for (month, _), amount in slow_totals.items() if month == "2026-10")


def test_the_notes(sales, areas):
    assert make_notes(sales.assign(area="Dhaka"), areas) == [
        "Areas without a sale: Bandarban, Sylhet",
        "Areas that aren't in the list: none",
        "Usual time until a customer orders again: 16 days",  # The middle of 30 days and 1 day
    ]
    assert make_notes(sales.head(2).assign(area="Unknown"), areas)[1:] == [
        "Areas that aren't in the list: Unknown",
        "No customer has ordered twice",
    ]


def test_a_month_without_orders_is_named():
    with pytest.raises(DataProblem, match="2027-01"):
        build_report(DATA, "2027-01")
