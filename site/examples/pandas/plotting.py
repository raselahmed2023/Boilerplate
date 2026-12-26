import pandas as pd

sales = pd.DataFrame({
    "ordered_on": pd.to_datetime(["2026-09-03", "2026-09-20", "2026-10-05", "2026-10-07", "2026-11-02", "2026-11-11"]),
    "category": ["Home", "Kitchen", "Home", "Clothing", "Clothing", "Home"],
    "amount": [2400, 440, 1800, 3650, 5200, 900],
})

# This editor shows text only, so here are the numbers for two charts.
# On your computer, add  .plot.bar()  or  .plot.line()  and save the picture.

# Compare categories: one bar for each, the longest first
by_category = sales.groupby("category")["amount"].sum().sort_values(ascending=False)
print("Bar chart, one bar for each category:")
for name, amount in by_category.items():
    print(f"{name:<10}{'#' * (amount // 250):<38}{amount:>6,}")

# Show time: every month needs a point, in the right order
by_month = sales.resample("MS", on="ordered_on")["amount"].sum()
by_month.index = by_month.index.strftime("%b")
print("\nLine chart, one point for each month:")
print(by_month)

# Several groups: one column becomes one colour in the legend
groups = sales.pivot_table(
    index=sales["ordered_on"].dt.strftime("%Y-%m").rename("month"),
    columns="category", values="amount", aggfunc="sum", fill_value=0,
)
print("\nThree bars for each month:")
print(groups)

# An axis that doesn't start at zero exaggerates
low, high = by_month.min(), by_month.max()
print(f"\nFrom zero, the tallest bar is {high / low:.1f} times as long as the shortest.")
print(f"From 2,500, it is {(high - 2500) / (low - 2500):.1f} times as long.")
