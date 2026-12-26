import pandas as pd

sales = pd.DataFrame({
    "month": ["2026-10", "2026-10", "2026-10", "2026-11", "2026-11", "2026-11"],
    "category": ["Home", "Kitchen", "Home", "Home", "Kitchen", None],
    "customer": ["Nusrat", "Arif", "Nusrat", "Mitu", "Arif", "Joy"],
    "amount": [2400, 440, 900, 4800, 660, 850],
})

print("Total of each month:")
print(sales.groupby("month")["amount"].sum())

print("\nSeveral answers at once:")
print(sales.groupby("month").agg(
    orders=("amount", "size"),
    customers=("customer", "nunique"),
    total=("amount", "sum"),
    average=("amount", "mean"),
).round(1))

print("\nTwo columns, as an ordinary table:")
print(sales.groupby(["month", "category"], as_index=False)["amount"].sum())

print("\nAlso the rows without a category:")
print(sales.groupby("category", dropna=False)["amount"].sum())

# transform keeps every row, so you can compare a row with its group
month_total = sales.groupby("month")["amount"].transform("sum")
print("\nShare of the month, in percent:")
print(sales.assign(percent=(sales["amount"] / month_total * 100).round())[["month", "amount", "percent"]])
