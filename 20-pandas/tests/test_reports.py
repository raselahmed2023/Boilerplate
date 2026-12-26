import pandas as pd
from pandas.testing import assert_frame_equal

from shop_report import reports


def test_only_delivered(sales):
    orders = sales.assign(status=["delivered", "returned", "delivered", "cancelled", "delivered"])
    assert reports.only_delivered(orders)["order_id"].tolist() == ["W-1", "W-3", "W-5"]
    assert reports.only_delivered(orders, "2026-10")["order_id"].tolist() == ["W-3", "W-5"]


def test_ways_to_pay(sales):
    table = reports.ways_to_pay(sales)
    assert table.loc["cash"].tolist() == [3, 60.0]
    assert table["percent"].sum() == 100


def test_largest_orders_come_first(sales):
    assert reports.largest_orders(sales, 2)["amount"].tolist() == [4800, 2400]


def test_sales_by_month(sales):
    expected = pd.DataFrame(
        {"orders": [2, 3], "customers": [2, 2], "sales": [2840, 5640], "profit": [920, 1820], "average": [1420.0, 1880.0]},
        index=pd.Index(["2026-09", "2026-10"], name="month"),
    )
    assert_frame_equal(reports.sales_by_month(sales), expected)


def test_best_products(sales):
    best = reports.best_products(sales, count=2)
    assert best["sales"].to_dict() == {"Floor rug": 7200, "Clay mug": 1100}
    assert best["profit_each"].tolist() == [700, 110]


def test_wide_and_long_have_the_same_numbers(sales):
    wide = reports.category_by_month(sales)
    assert wide.loc["Home"].tolist() == [2400, 4800]

    long = reports.to_long(wide)
    assert list(long.columns) == ["category", "month", "sales"]
    assert len(long) == 4
    assert long["sales"].sum() == sales["amount"].sum()
