import pandas as pd

orders = pd.DataFrame({
    "order_id": ["W-1", "W-2", "P-3", "W-4", "P-5", "W-6"],
    "area": ["Dhaka", "Sylhet", "Dhaka", "Khulna", None, "Dhaka"],
    "amount": [2400, 440, 850, 4800, 440, 180],
})

print("Highest amount first:")
print(orders.sort_values("amount", ascending=False))

print("\nBy area, and inside each area by amount:")
print(orders.sort_values(["area", "amount"], ascending=[True, False]))

print("\nThe two largest:")
print(orders.nlargest(2, "amount"))

print("\nOrders from each area:")
print(orders["area"].value_counts())

print("\nAlso count the missing ones, as shares:")
print(orders["area"].value_counts(normalize=True, dropna=False).round(2))

print("\nDifferent areas:", orders["area"].nunique())
print("Their names:", orders["area"].dropna().unique().tolist())

# As text, 850 comes after 4800
as_text = orders["amount"].astype("str").sort_values()
print("\nNumbers kept as text, in order:", as_text.tolist())
