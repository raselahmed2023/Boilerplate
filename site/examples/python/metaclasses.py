from enum import Enum

# Every subclass adds itself to the list
class Payment:
    methods = {}

    def __init_subclass__(cls, name, **options):
        super().__init_subclass__(**options)
        Payment.methods[name] = cls

class Cash(Payment, name="cash"):
    def pay(self, amount):
        return f"৳{amount} in cash"

class MobileWallet(Payment, name="wallet"):
    def pay(self, amount):
        return f"৳{amount} from a mobile wallet"

print(list(Payment.methods))
print(Payment.methods["wallet"]().pay(850))

# A class is an object too, and `type` makes it
print(type(Cash()), type(Cash))
Lamp = type("Lamp", (), {"price": 900})
print(Lamp().price)

# Enum has a metaclass. That is why you can loop over the class itself.
class Status(Enum):
    PENDING = "pending"
    PACKED = "packed"

print(type(Status), len(Status), [status.value for status in Status])

# A small metaclass that gives classes a length
class Counted(type):
    def __len__(cls):
        return len(cls.names)

class Shop(metaclass=Counted):
    names = ["Dhaka", "Khulna", "Sylhet"]

print(len(Shop))
