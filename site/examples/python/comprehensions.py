stock = {"lamp": 4, "rug": 0, "vase": 7, "basket": 0}

sold_out = [name for name, count in stock.items() if count == 0]
print(sold_out)

doubled = {name: count * 2 for name, count in stock.items()}
print(doubled)

# The same list with an ordinary loop
sold_out = []
for name, count in stock.items():
    if count == 0:
        sold_out.append(name)
print(sold_out)
