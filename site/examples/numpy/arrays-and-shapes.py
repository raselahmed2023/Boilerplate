import numpy as np

# Rain in mm: four days (rows) in three districts (columns). Invented numbers.
rain = np.array([
    [0.0, 12.5, 40.0],
    [3.2, 0.0, 18.4],
    [0.0, 5.1, 62.3],
    [1.0, 0.0, 0.0],
])
print(rain)
print("shape:", rain.shape)
print("axes:", rain.ndim)
print("values:", rain.size)
print("type:", rain.dtype)

# One line of code works on all twelve values
print("\nThe same in inches:")
print((rain / 25.4).round(2))

# Count the brackets: one axis, or two axes with a single row
print()
for values in (np.array([1, 2, 3]), np.array([[1, 2, 3]])):
    print(values, "has the shape", values.shape)

# All rows need the same length
try:
    np.array([[1, 2], [3]])
except ValueError as error:
    print("\nValueError:", str(error).split(".")[0])
