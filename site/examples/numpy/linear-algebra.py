import numpy as np

# Two orders (rows) of rice, lentils and oil (columns)
orders = np.array([[2, 1, 0], [5, 0, 2]])
prices = np.array([70, 130, 180])
print("Each order in taka:", orders @ prices)

# The same orders at two shops: (2, 3) @ (3, 2) gives (2, 2)
shops = np.array([[70, 68], [130, 135], [180, 175]])
print("At two shops:")
print(orders @ shops)

try:
    orders @ orders
except ValueError as error:
    print("(2, 3) @ (2, 3) doesn't fit:", type(error).__name__)

# 2 pens + 1 book = 170, 1 pen + 3 books = 260
amounts = np.array([[2, 1], [1, 3]])
paid = np.array([170, 260])
pen, book = np.linalg.solve(amounts, paid)
print(f"\nA pen costs {pen:.0f} and a book {book:.0f} taka")

# * and @ are different calculations
print("*:", (amounts * amounts).tolist(), " @:", (amounts @ amounts).tolist())

# Least squares: the line that comes closest to six measured points
day = np.arange(6)
warm = np.array([20.1, 20.9, 22.2, 22.8, 24.1, 25.0])
columns = np.column_stack([np.ones(6), day])
start, step = np.linalg.lstsq(columns, warm)[0]
print(f"\nThe line starts at {start:.1f} °C and rises {step:.2f} °C a day")
print("Points:", warm)
print("Line:  ", (columns @ [start, step]).round(1))
