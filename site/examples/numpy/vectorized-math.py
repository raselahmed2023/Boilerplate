import math

import numpy as np

celsius = np.array([18.5, 24.0, 31.2, 36.8])
print("Fahrenheit:", (celsius * 1.8 + 32).round(1))
print("Hot days:  ", celsius >= 30)

# Two arrays: the values are paired by position
income = np.array([5200, 4800, 6100])
costs = np.array([3100, 5000, 2900])
print("\nProfit in taka:", income - costs)
print("The larger one:", np.maximum(income, costs))

# A list repeats, an array calculates
print("\nList * 2: ", [10, 20] * 2)
print("Array * 2:", np.array([10, 20]) * 2)

# Functions for every value
areas = np.array([9.0, 16.0, 20.25])
print("\nSides of square fields:", np.sqrt(areas))
try:
    math.sqrt(areas)
except TypeError as error:
    print("math.sqrt:", error)

print("Limited to 0..50:", np.clip([-3, 12, 80], 0, 50))

# Dividing by zero gives inf or nan. On your computer, errstate hides the warning.
with np.errstate(divide="ignore", invalid="ignore"):
    print("Divided by zero:", np.array([5.0, 0.0]) / 0)
