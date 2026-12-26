def find_price(prices: dict[str, int], name: str) -> int | None:
    return prices.get(name)

prices = {"lamp": 1200, "rug": 2400}

print(find_price(prices, "rug"))
print(find_price(prices, "vase"))
print(find_price.__annotations__)

# Python doesn't check the hints when the program runs.
# A tool such as mypy would complain about this line:
print(find_price(prices, 42))
