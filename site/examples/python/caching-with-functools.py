from functools import cache, lru_cache, partial

@lru_cache(maxsize=2)
def delivery_charge(area, weight):
    print(f"  working out {area}, {weight} kg")
    base = 60 if area == "Dhaka" else 120
    return base + 20 * (weight - 1)

# partial fills in the first argument
to_dhaka = partial(delivery_charge, "Dhaka")
print(to_dhaka(2))
print(to_dhaka(2))
print(delivery_charge.cache_info())

# Only two results fit, so the one not used for longest is forgotten
to_dhaka(3)
to_dhaka(4)
to_dhaka(2)

# A cache goes wrong when the answer can change
stock = {"lamp": 4}

@cache
def lamps_left():
    return stock["lamp"]

print("Before the sale:", lamps_left())
stock["lamp"] -= 1
print("After the sale:", lamps_left())
lamps_left.cache_clear()
print("With an empty cache:", lamps_left())

# The arguments must be hashable, and a list isn't
try:
    delivery_charge(["Dhaka"], 2)
except TypeError as error:
    print(error)
