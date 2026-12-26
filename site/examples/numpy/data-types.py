import numpy as np

# NumPy chooses one type for all values
print(np.array([1, 2.5]).dtype, np.array([True, False]).dtype)

# astype cuts the decimals off, rint rounds first
warm = np.array([25.4, 26.9, 27.5])
print("astype:", warm.astype(int))
print("rint:  ", np.rint(warm).astype(int))

# Writing a decimal number into whole numbers loses the decimals
counts = np.array([1, 2, 3])
counts[0] = 9.99
print("9.99 became", counts[0])

# A small type starts again at 0
small = np.array([200, 250], dtype=np.uint8)
print("\nuint8 + 100:", small + 100)
print("int32 + 100:", small.astype(np.int32) + 100)

# Text keeps the length that it had at the beginning
names = np.array(["Dhaka", "Sylhet"])
names[0] = "Chattogram"
print("\n", names, names.dtype)

# Smaller types need less memory, but they are less precise
for kind in (np.float64, np.float32, np.float16):
    values = np.full(1000, 1 / 3, dtype=kind)
    print(f"{values.dtype}: {values.nbytes} bytes, 1/3 is {float(values[0]):.10f}")
