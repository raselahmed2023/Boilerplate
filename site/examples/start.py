prices = {"Tote bag": 850, "Floor rug": 2400}

for name, price in prices.items():
    print(f"{name:<12}{price:>8,}")

print(f"{'Total':<12}{sum(prices.values()):>8,}")
