import numpy as np

print("From a list:", np.array([4.5, 0, 12]))
print("Zeros:")
print(np.zeros((2, 3)))
print("The same value:", np.full(4, 25.4))

# arange leaves the end out, linspace includes it
print("\narange:  ", np.arange(0, 10, 2))
print("linspace:", np.linspace(0, 10, 5))

# A step of 0.1 can give one value too many
print("arange up to 1.3:", np.arange(1, 1.3, 0.1))
print("linspace instead:", np.linspace(1, 1.2, 3))

# An array like another one, and a diagonal of ones
rain = np.array([[0.0, 12.5], [3.2, 0.0]])
print("\nzeros_like:", np.zeros_like(rain).shape)
print(np.eye(3))

# Dates work too: February in two different years
for year in (2024, 2025):
    days = np.arange(f"{year}-02-01", f"{year}-03-01", dtype="datetime64[D]")
    print(year, "has", len(days), "days in February. The last one is", days[-1])
