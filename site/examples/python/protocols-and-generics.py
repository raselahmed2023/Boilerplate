from collections.abc import Iterable
from dataclasses import dataclass
from typing import Generic, Protocol, TypeVar

class HasValue(Protocol):
    @property
    def value(self) -> int: ...

Item = TypeVar("Item", bound=HasValue)

# Takes anything with a value, and gives back the same type
def most_valuable(items: Iterable[Item]) -> Item:
    return max(items, key=lambda item: item.value)

@dataclass
class StockItem:
    name: str
    price: int
    quantity: int

    @property
    def value(self) -> int:
        return self.price * self.quantity

@dataclass
class GiftCard:
    code: str
    value: int

# Neither class mentions HasValue, but both fit
print(most_valuable([StockItem("Lamp", 900, 4), StockItem("Rug", 2400, 2)]).name)
print(most_valuable([GiftCard("EID-26", 500), GiftCard("NEW-27", 1000)]).code)

# A generic class: a shelf of stock items, or a shelf of gift cards
class Shelf(Generic[Item]):
    def __init__(self) -> None:
        self.items: list[Item] = []

    def put(self, item: Item) -> None:
        self.items.append(item)

cards: Shelf[GiftCard] = Shelf()
cards.put(GiftCard("EID-26", 500))
cards.put("not a card")  # mypy reports this line, but Python runs it
print(cards.items)
