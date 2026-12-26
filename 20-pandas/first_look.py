"""The first questions to ask about a new table. Run it with: python first_look.py"""

import sys
from pathlib import Path

import pandas as pd

sys.stdout.reconfigure(encoding="utf-8")  # Windows may use an encoding without ৳
data = Path(__file__).parent / "data"

orders = pd.read_csv(data / "orders-2026-10.csv")

print(orders.shape)  # Rows and columns
print(orders.head())  # The first five rows
print(orders.dtypes)  # The type of each column
print(orders.isna().sum())  # Missing values in each column
print(orders["area"].value_counts())  # How often each area appears

products = pd.read_csv(data / "products.csv", index_col="code")

print(products.loc["RUG-01"])  # One row, by its label
print(products.loc["RUG-01", "price"])  # One value
print(products.loc["LMP-01":"VAS-01", ["name", "price"]])  # Rows and columns
print(products.iloc[:3])  # The first three rows, by position
