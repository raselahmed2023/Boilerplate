import numpy as np

rain = np.arange(10, 80, 10)
print("Original:", rain)

# A slice is a view: it changes the original
part = rain[1:3]
part[:] = 0
print("After changing a slice:", rain)

# A list of positions or a mask gives a copy
picked = rain[[4, 5]]
picked[:] = 0
print("After changing a copy: ", rain)

table = np.arange(12).reshape(3, 4)
candidates = {
    "table[:2]": table[:2],
    "table.T": table.T,
    "table.ravel()": table.ravel(),
    "table.T.ravel()": table.T.ravel(),
    "table[table > 5]": table[table > 5],
    "table.copy()": table.copy(),
}
print("\nDo they share the memory of the table?")
for code, result in candidates.items():
    print(f"  {code:<18}{np.shares_memory(table, result)}")

# These zeros go into a copy that nobody keeps
table[[0, 1]][:, 0] = 99
print("\nChained brackets:", table[:, 0])
table[[0, 1], 0] = 99
print("One pair:        ", table[:, 0])

# Strides: the distance in bytes to the next row and the next column
small = np.zeros((3, 4), dtype=np.float32)
print("\nStrides:", small.strides, " of every second column:", small[:, ::2].strides)
