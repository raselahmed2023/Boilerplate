class ShopError(Exception):
    """The parent of every expected problem."""

class OutOfStockError(ShopError):
    def __init__(self, name: str, left: int):
        super().__init__(f"Only {left} of {name} left")
        self.left = left

def sell(name: str, count: int, stock: int) -> int:
    if count > stock:
        raise OutOfStockError(name, stock)
    return stock - count

try:
    sell("Lamp", 9, stock=4)
except ShopError as error:
    print(type(error).__name__, "-", error)
    print("Offer the customer", error.left)
