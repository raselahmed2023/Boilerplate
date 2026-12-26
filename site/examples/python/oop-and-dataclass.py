from dataclasses import dataclass, field

@dataclass
class StockItem:
    name: str
    quantity: int
    notes: list[str] = field(default_factory=list)

    def sell(self, count: int) -> None:
        self.quantity -= count
        self.notes.append(f"Sold {count}")

lamp = StockItem("Lamp", 4)
lamp.sell(1)

# @dataclass wrote the printout and the comparison for us
print(lamp)
print(StockItem("Rug", 2) == StockItem("Rug", 2))
