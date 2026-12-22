from decimal import Decimal

import pytest

from shop_manager.errors import InvalidEntryError, OutOfStockError
from shop_manager.models import ShopRecords, StockItem, parse_money


def test_selling_reduces_the_stock_and_returns_the_price():
    basket = StockItem("Storage basket", Decimal("650"), quantity=5)

    assert basket.sell(2) == Decimal("1300")
    assert basket.quantity == 3


def test_a_shop_cannot_sell_more_than_it_has():
    basket = StockItem("Storage basket", Decimal("650"), quantity=3)

    with pytest.raises(OutOfStockError) as caught:
        basket.sell(4)

    assert caught.value.available == 3
    assert basket.quantity == 3


def test_restocking_ignores_letter_case_and_updates_the_price():
    records = ShopRecords()
    records.add_stock("Floor rug", 2, Decimal("2400"))
    records.add_stock("floor RUG", 3, Decimal("2500"))

    item = records.find_item("Floor Rug")
    assert (item.name, item.quantity, item.unit_price) == ("Floor rug", 5, Decimal("2500"))


@pytest.mark.parametrize("text", ["free", "", "0", "-50", "NaN", "Infinity"])
def test_wrong_amounts_are_rejected(text):
    with pytest.raises(InvalidEntryError):
        parse_money(text)


def test_money_is_exact():
    assert parse_money("0.10") + parse_money("0.20") == Decimal("0.30")
