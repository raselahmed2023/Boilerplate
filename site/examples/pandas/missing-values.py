import pandas as pd

orders = pd.DataFrame({
    "order_id": ["W-1", "W-2", "P-3", "P-4"],
    "area": ["Dhaka", None, "Sylhet", None],
    "quantity": [2, None, 1, 3],
    "unit_price": [2400, 220, None, 180],
    "ordered_on": pd.to_datetime(["2026-10-05", "2026-10-05", None, "2026-10-06"]),
})
print(orders)
print("\nMissing in each column:")
print(orders.isna().sum())

# One gap turns whole numbers into decimals
print("\nType of quantity:", orders["quantity"].dtype)
whole = orders["quantity"].astype("Int64")
print("As Int64:", whole.tolist())

# Fill what you know, name what you don't know
list_price = pd.Series([2400, 220, 850, 180])
filled = orders.assign(
    unit_price=orders["unit_price"].fillna(list_price),
    area=orders["area"].fillna("Unknown"),
)
print("\nAfter filling:")
print(filled[["order_id", "area", "unit_price"]])

print("\nWithout rows that have no quantity:")
print(filled.dropna(subset=["quantity"])["order_id"].tolist())

# pandas leaves gaps out of an average. A zero would count.
print("\nAverage quantity:", orders["quantity"].mean())
print("With zero for the gap:", orders["quantity"].fillna(0).mean())
print("Is missing equal to missing?", float("nan") == float("nan"))
