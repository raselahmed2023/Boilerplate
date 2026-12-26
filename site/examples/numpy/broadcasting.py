import numpy as np

# Four days (rows) in three districts (columns)
rain = np.array([[0, 12, 5], [3, 30, 0], [0, 45, 8], [1, 9, 3]])
print("Table:", rain.shape)

# One value for each district: (4, 3) and (3,) fit
best = rain.max(axis=0)
print("\nBelow the wettest day of the district", best.shape)
print(best - rain)

# One value for each day: (4, 3) and (4,) don't fit
average = rain.mean(axis=1)
try:
    rain - average
except ValueError as error:
    print("\nValueError:", error)

# newaxis makes a column of it: (4, 3) and (4, 1) fit
print("\nDifference from the average of the day:")
print((rain - average[:, np.newaxis]).round(1))

# A column and a row give every pair
kilograms = np.array([1, 2, 5])
price_per_kg = np.array([60, 85, 120])
print("\nEvery weight with every price, in taka:")
print(kilograms[:, np.newaxis] * price_per_kg)

# Check the rule without calculating anything
print("\n(365, 1) with (6,) gives", np.broadcast_shapes((365, 1), (6,)))
