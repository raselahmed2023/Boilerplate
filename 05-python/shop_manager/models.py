"""The shop's data and the rules it must follow."""

from dataclasses import dataclass, field
from datetime import date
from decimal import Decimal, InvalidOperation
from enum import StrEnum

from shop_manager.errors import InvalidEntryError, OutOfStockError


class Category(StrEnum):
    RENT = "rent"
    MATERIALS = "materials"
    TRANSPORT = "transport"
    SALARY = "salary"
    OTHER = "other"


def parse_money(text: str) -> Decimal:
    try:
        amount = Decimal(text)
    except InvalidOperation:
        raise InvalidEntryError(f'"{text}" is not an amount.') from None

    if not amount.is_finite() or amount <= 0:
        raise InvalidEntryError("The amount must be more than zero.")
    return amount.quantize(Decimal("0.01"))


@dataclass(frozen=True, slots=True)
class Expense:
    spent_on: date
    category: Category
    amount: Decimal
    note: str = ""


@dataclass(slots=True)
class StockItem:
    name: str
    unit_price: Decimal
    quantity: int = 0

    @property
    def value(self) -> Decimal:
        return self.unit_price * self.quantity

    def add(self, count: int) -> None:
        if count < 1:
            raise InvalidEntryError("The quantity must be at least 1.")
        self.quantity += count

    def sell(self, count: int) -> Decimal:
        """Takes items out of stock and returns the price of the sale."""
        if count < 1:
            raise InvalidEntryError("The quantity must be at least 1.")
        if count > self.quantity:
            raise OutOfStockError(self.name, requested=count, available=self.quantity)
        self.quantity -= count
        return self.unit_price * count


@dataclass(slots=True)
class ShopRecords:
    expenses: list[Expense] = field(default_factory=list)
    stock: dict[str, StockItem] = field(default_factory=dict)

    def find_item(self, name: str) -> StockItem:
        try:
            return self.stock[name.casefold()]
        except KeyError:
            raise InvalidEntryError(f"There is no product called {name}.") from None

    def add_stock(self, name: str, count: int, unit_price: Decimal) -> StockItem:
        item = self.stock.get(name.casefold()) or StockItem(name, unit_price)
        item.add(count)
        item.unit_price = unit_price
        self.stock[name.casefold()] = item
        return item
