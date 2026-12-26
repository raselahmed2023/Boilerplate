from decimal import Decimal

print(0.1 + 0.2)
print(Decimal("0.1") + Decimal("0.2"))

# Always start from text. A float brings its error along.
print(Decimal(0.1))

prices = [Decimal("19.99"), Decimal("5.01")]
total = sum(prices, Decimal("0"))
print(total, total * 3)
