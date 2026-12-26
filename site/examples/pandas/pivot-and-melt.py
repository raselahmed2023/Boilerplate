import pandas as pd

sales = pd.DataFrame({
    "month": ["2026-10", "2026-10", "2026-10", "2026-11", "2026-11"],
    "category": ["Home", "Kitchen", "Home", "Home", "Clothing"],
    "amount": [2400, 440, 900, 4800, 1450],
})
print("Long: one row for each order")
print(sales)

wide = sales.pivot_table(index="category", columns="month", values="amount", aggfunc="sum", fill_value=0)
print("\nWide: one column for each month")
print(wide)

print("\nWith totals:")
print(sales.pivot_table(index="category", columns="month", values="amount", aggfunc="sum", fill_value=0, margins=True, margins_name="Total"))

print("\nWithout aggfunc, Home in October is an average:")
print(sales.pivot_table(index="category", columns="month", values="amount").loc["Home", "2026-10"])

long = wide.reset_index().melt(id_vars="category", var_name="month", value_name="sales")
print("\nLong again: one row for each category and month")
print(long)

# pivot doesn't add up, so each place may have only one value
print("\npivot:")
print(long.pivot(index="month", columns="category", values="sales"))
try:
    sales.pivot(index="category", columns="month", values="amount")
except ValueError as error:
    print("\npivot with two orders in one place:", error)
