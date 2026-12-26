import numpy as np

days = np.arange(1, 15)
weeks = days.reshape(-1, 7)  # -1: NumPy works out the 2
print(weeks)
print("Shape:", weeks.shape, " Sum of each week:", weeks.sum(axis=1))

# reshape keeps the reading order, T swaps rows and columns
table = np.array([[1, 2, 3], [4, 5, 6]])
print("\nreshape(3, 2):")
print(table.reshape(3, 2))
print("T:")
print(table.T)
print("ravel:", table.ravel())

try:
    days.reshape(3, 5)
except ValueError as error:
    print("\nValueError:", error)

january = np.array([10, 0, 4])
february = np.array([7, 2, 0])
print("\nconcatenate:", np.concatenate([january, february]))
print("stack, one row for each month:")
print(np.stack([january, february]))
print("column_stack, one column for each month:")
print(np.column_stack([january, february]))

first, second = np.split(days, 2)
print("\nsplit:", first, second)
