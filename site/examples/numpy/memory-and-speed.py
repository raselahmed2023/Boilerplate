from timeit import repeat

import numpy as np

warm = np.random.default_rng(1).normal(26, 4, size=200_000)

def with_a_loop():
    count = 0
    for degrees in warm:
        if degrees >= 30:
            count += 1
    return count

def with_numpy():
    return int(np.count_nonzero(warm >= 30))

is_hot = np.vectorize(lambda degrees: degrees >= 30)

def with_vectorize():
    return int(is_hot(warm).sum())

def fastest(work):  # In milliseconds, the best of three runs
    return min(repeat(work, number=1, repeat=3)) * 1000

print("Same result:", with_a_loop() == with_numpy() == with_vectorize())
for work in (with_a_loop, with_vectorize, with_numpy):
    print(f"{work.__name__:<15}{fastest(work):8.2f} ms")

print(f"\nfloat64: {warm.nbytes:,} bytes")
print(f"float32: {warm.astype(np.float32).nbytes:,} bytes")

# out= writes into memory that already exists
result = np.empty_like(warm)
same = np.multiply(warm, 1.8, out=result)
print("\nNo new array was made:", same is result)

# Rows lie next to each other in the memory
table = np.ones((1500, 1500))
print(f"Row by row:       {fastest(lambda: [table[i].sum() for i in range(1500)]):6.2f} ms")
print(f"Column by column: {fastest(lambda: [table[:, i].sum() for i in range(1500)]):6.2f} ms")
