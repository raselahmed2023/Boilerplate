import numpy as np

# The numbers show their own place: 23 is row 2, column 3
table = np.array([[10 * row + column for column in range(5)] for row in range(4)])
print(table)

print("\nOne value:     ", table[2, 3])
print("Last row:      ", table[-1])
print("One column:    ", table[:, 3])
print("Every 2nd row: ", table[::2, 0])
print("A block:")
print(table[1:3, :2])

# Forgetting the comma gives a row and not a column
print("\ntable[:, 1] ", table[:, 1])
print("table[:][1] ", table[:][1])

# Fancy indexing: lists of positions
print("\nRows 0 and 3:")
print(table[[0, 3]])
print("Two single values, (0, 1) and (3, 4):", table[[0, 3], [1, 4]])
print("A block of rows 0, 3 and columns 1, 4:")
print(table[np.ix_([0, 3], [1, 4])])

# Writing into a selection
table[:, 0] = -1
print("\nThe first column is replaced:")
print(table)
