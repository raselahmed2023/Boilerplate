import numpy as np

# The station failed on the third day
rain = np.array([12.0, 0.0, np.nan, 30.0, 6.0])

print("sum:    ", rain.sum())
print("nansum: ", np.nansum(rain))
print("nanmean:", np.nanmean(rain), "from the four measured days")

# Finding gaps
print("\nrain == nan:", rain == np.nan)
print("isnan(rain):", np.isnan(rain))
print("Missing:", np.count_nonzero(np.isnan(rain)), "of", rain.size)

# Every way to fill a gap says something else about that day
as_zero = np.nan_to_num(rain, nan=0)
as_average = np.where(np.isnan(rain), np.nanmean(rain), rain)
print("\nFilled with 0:      ", as_zero, " average", as_zero.mean())
print("Filled with average:", as_average, " average", as_average.mean())

# Sorting puts nan at the end, so it looks like the largest value
print("\nSorted: ", np.sort(rain))
print("argmax:   ", rain.argmax(), "is the gap")
print("nanargmax:", np.nanargmax(rain), "is the wettest day")

# A month without any measurement looks like a dry month
print("\nnansum of an empty month:", np.nansum([np.nan, np.nan]))

try:
    np.array([1, 2])[0] = np.nan
except ValueError as error:
    print("Whole numbers:", error)
