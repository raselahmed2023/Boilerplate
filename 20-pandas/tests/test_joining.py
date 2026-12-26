import pandas as pd
import pytest
from pandas.errors import MergeError

from shop_report.joining import add_amounts, add_details, only_in_first


@pytest.fixture
def orders():
    return pd.DataFrame({
        "order_id": ["W-1", "W-2"],
        "ordered_on": pd.to_datetime(["2026-10-05", "2026-10-06"]),
        "area": ["Sylhet", "Unknown"],
        "product_code": ["RUG-01", "MUG-01"],
        "quantity": [2, 3],
        "unit_price": [2400, 200],
    })


def test_details_come_from_both_lists(orders, products, areas):
    complete = add_details(orders, products, areas)
    assert complete["name"].tolist() == ["Floor rug", "Clay mug"]
    assert complete["division"].isna().tolist() == [False, True]  # Nothing is known about "Unknown"
    assert len(complete) == len(orders)


def test_a_product_that_is_listed_twice_is_refused(orders, products, areas):
    with pytest.raises(MergeError, match="many-to-one"):
        add_details(orders, pd.concat([products, products.head(1)]), areas)


def test_add_amounts(orders, products, areas):
    complete = add_amounts(add_details(orders, products, areas))
    assert complete["amount"].tolist() == [4800, 600]
    assert complete["profit"].tolist() == [1400, 270]
    assert complete["size"].tolist() == ["large", "small"]
    assert complete["month"].tolist() == ["2026-10", "2026-10"]


def test_only_in_first(orders, areas):
    assert only_in_first(areas, orders, "area") == ["Bandarban", "Dhaka"]
    assert only_in_first(orders, areas, "area") == ["Unknown"]
