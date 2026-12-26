import pandas as pd

products = pd.DataFrame({
    "code": ["RUG-01", "LMP-01", "MUG-01", "BAG-01"],
    "name": ["Floor rug", "Table lamp", "Clay mug", "Jute bag"],
    "price": [2400, 900, 220, 850],
    "stock": [4, 7, 30, 12],
}).set_index("code")
print(products)

print("\nOne column is a Series:")
print(products["price"])
print("\nA list of columns gives a table:")
print(products[["name", "price"]])

print("\nOne value by its labels:", products.loc["MUG-01", "price"])
print("The same value by its position:", products.iloc[2, 1])

# With labels the end belongs to the result, with positions it doesn't
print("\nloc from LMP-01 to BAG-01:", list(products.loc["LMP-01":"BAG-01"].index))
print("iloc from 1 to 3:", list(products.iloc[1:3].index))

# After sorting, every row still has its own label
by_price = products.sort_values("price")
print("\nFirst by position:", by_price.iloc[0]["name"])
print("The label RUG-01:", by_price.loc["RUG-01"]["name"])

# loc also changes values
products.loc["MUG-01", "stock"] = 28
print("\nMugs left:", products.loc["MUG-01", "stock"])
