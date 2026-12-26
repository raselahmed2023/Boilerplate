import numpy as np
import pandas as pd

orders = pd.DataFrame({
    "product": ["Floor rug", "Clay mug", "Jute bag"],
    "quantity": [2, 6, 1],
    "unit_price": [2400, 220, 850],
})

# The whole column at once, without a loop
orders["amount"] = orders["quantity"] * orders["unit_price"]
print(orders)

# assign returns a new table and leaves the old one as it is
priced = orders.assign(
    delivery=np.where(orders["amount"] >= 2000, 0, 60),
    size=pd.Series("small", index=orders.index).case_when([
        (orders["amount"] >= 4000, "large"),
        (orders["amount"] >= 1000, "medium"),
    ]),
    category=orders["product"].map({"Floor rug": "Home", "Clay mug": "Kitchen"}),
)
print("\nWith new columns:")
print(priced)
print("\nThe old table still has:", list(orders.columns))

# A later column can use one that was made in the same call
total = priced.assign(
    total=pd.col("amount") + pd.col("delivery"),
    share=lambda table: (table["total"] / table["total"].sum()).round(2),
)
print("\nTotal and share:")
print(total[["product", "total", "share"]])

print("\nRenamed, and one column less:")
print(orders.rename(columns={"unit_price": "price"}).drop(columns="quantity"))
