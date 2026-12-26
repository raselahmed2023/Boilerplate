import pandas as pd
import pytest
from pandas.testing import assert_frame_equal, assert_series_equal

from shop_report.cleaning import clean_orders, read_date, read_number, split_orders, tidy_text


def test_clean_orders(raw, products):
    expected = pd.DataFrame({
        "order_id": ["W-1", "P-2"],
        "ordered_on": pd.to_datetime(["2026-10-05", "2026-10-06"]),
        "customer": ["Nusrat Jahan", "Arif Chowdhury"],
        "area": ["Dhaka", "Unknown"],
        "product_code": ["RUG-01", "MUG-01"],
        "quantity": pd.array([2, 3], dtype="Int64"),
        "unit_price": pd.array([2400, 220], dtype="Int64"),
        "payment": ["cash", "unknown"],
        "status": ["delivered", "delivered"],
    })
    assert_frame_equal(clean_orders(raw, products), expected)


def test_cleaning_leaves_the_raw_list_alone(raw, products):
    before = raw.copy()
    clean_orders(raw, products)
    assert_frame_equal(raw, before)


def test_one_spelling_for_each_area(raw):
    spellings = pd.concat([raw.head(1)] * 5).assign(area=["ঢাকা", "dhaka ", "CHITTAGONG", "Barisal", "Khulna"])
    assert tidy_text(spellings)["area"].tolist() == ["Dhaka", "Dhaka", "Chattogram", "Barishal", "Khulna"]


def test_read_number():
    texts = pd.Series(["৳1,250", "850.00", "২ pcs", "-1", "two", None], dtype="str")
    assert_series_equal(read_number(texts), pd.Series([1250, 850, 2, -1, pd.NA, pd.NA], dtype="Int64"))


def test_a_price_with_paisa_is_not_cut_off():
    with pytest.raises(TypeError, match="safely"):
        read_number(pd.Series(["850.50"]))


def test_read_date_puts_the_day_first():
    dates = read_date(pd.Series(["2026-10-05", "05/10/2026", "32/10/2026", None]))
    assert dates.dt.strftime("%d %b").tolist()[:2] == ["05 Oct", "05 Oct"]
    assert dates.isna().tolist() == [False, False, True, True]


def test_every_rejected_order_says_why(products):
    orders = pd.DataFrame({
        "order_id": ["W-1", "W-2", "W-3", "W-4", "W-5"],
        "ordered_on": pd.to_datetime(["2026-10-05", None, "2026-10-05", "2026-10-05", "2026-10-05"]),
        "product_code": ["RUG-01", "RUG-01", "TOY-99", "RUG-01", "RUG-01"],
        "quantity": pd.array([1, 1, 1, None, 200], dtype="Int64"),
        "unit_price": pd.array([2400, 2400, None, 2400, 2400], dtype="Int64"),
    })
    usable, rejected = split_orders(orders, products)

    assert usable["order_id"].tolist() == ["W-1"]
    assert usable["quantity"].dtype == "int64"
    assert rejected["problem"].tolist() == [
        "The date can't be read",
        "The product isn't in the list",
        "The quantity can't be read",
        "The quantity can't be right",
    ]
