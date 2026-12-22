"""Problems the shop owner can understand and fix."""


class ShopError(Exception):
    """The parent of every expected error in this program."""


class InvalidEntryError(ShopError):
    """A value was typed or saved incorrectly."""


class StorageError(ShopError):
    """The records could not be read or saved."""


class OutOfStockError(ShopError):
    def __init__(self, name: str, requested: int, available: int) -> None:
        super().__init__(f"Can't sell {requested} of {name}: only {available} in stock.")
        self.name = name
        self.requested = requested
        self.available = available
