class Positive:
    """One rule that several attributes share."""

    def __set_name__(self, owner, name):
        self.name = name

    def __get__(self, item, owner=None):
        return self if item is None else item.__dict__[self.name]

    def __set__(self, item, value):
        if value <= 0:
            raise ValueError(f"{self.name} must be more than zero")
        item.__dict__[self.name] = value

class Product:
    cost = Positive()
    price = Positive()

    def __init__(self, cost, price):
        self.cost = cost
        self.price = price

    @property
    def profit(self):
        return self.price - self.cost

lamp = Product(600, 900)
print(lamp.profit)

for name, value in [("price", 0), ("profit", 500)]:
    try:
        setattr(lamp, name, value)
    except (ValueError, AttributeError) as error:
        print(type(error).__name__, "-", error)

# What Python does behind the dot
print(type(lamp).price.__get__(lamp), lamp.price)
print(type(Product.profit), hasattr(Product.profit, "__get__"))

# Methods work the same way: the function's __get__ ties it to the object
def label(self):
    return f"৳{self.price}"
print(label.__get__(lamp)())
