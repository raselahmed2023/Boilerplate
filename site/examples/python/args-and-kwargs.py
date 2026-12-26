def add_all(*amounts):
    print("A tuple:", amounts)
    return sum(amounts)

def save(name, **details):
    print(name, "with", details)

print(add_all(250, 300, 120))
save("Lamp", price=1200, colour="blue")

# The same symbols also spread values out
prices = [250, 300]
print(add_all(*prices))
