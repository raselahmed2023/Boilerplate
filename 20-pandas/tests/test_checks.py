import pytest
from pandas.testing import assert_frame_equal

from shop_report.checks import DataProblem, check_sales, check_unique


def test_good_sales_pass_unchanged(sales):
    assert_frame_equal(check_sales(sales), sales)


def test_a_code_may_appear_only_once(products):
    assert_frame_equal(check_unique(products, "code"), products)
    with pytest.raises(DataProblem, match="twice: MUG-01"):
        check_unique(products.assign(code=["RUG-01", "MUG-01", "MUG-01"]), "code")


@pytest.mark.parametrize(("column", "value", "message"), [
    ("order_id", "W-1", "appears twice"),
    ("category", None, "value is missing"),
    ("quantity", 0, "between 1 and 50"),
    ("amount", 999, "quantity times price"),
])
def test_one_wrong_value_stops_the_report(sales, column, value, message):
    sales.loc[2, column] = value
    with pytest.raises(DataProblem, match=message):
        check_sales(sales)
