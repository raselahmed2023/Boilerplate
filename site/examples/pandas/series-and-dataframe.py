import pandas as pd

# A dictionary becomes a table: each key is a column
products = pd.DataFrame({
    "name": ["Floor rug", "Clay mug", "Jute bag"],
    "price": [2400, 220, 850],
    "stock": [4, 30, 12],
})
print(products)
print("\nRows and columns:", products.shape)
print("\nThe type of each column:")
print(products.dtypes)

# One column is a Series: values with an index
prices = products["price"]
print(f"\n{type(prices).__name__} with the index {list(prices.index)}")
print("Highest price:", prices.max())

# A calculation works on the whole column at once
print("\nPrices after 10% off:")
print(prices * 0.9)

# Two Series are matched by their labels, not by their position
sold = pd.Series([5, 1], index=["Clay mug", "Floor rug"])
returned = pd.Series([1, 2], index=["Floor rug", "Clay mug"])
print("\nSold minus returned:")
print(sold - returned)
