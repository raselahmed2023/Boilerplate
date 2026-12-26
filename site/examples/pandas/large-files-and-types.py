from io import StringIO

import numpy as np
import pandas as pd

random = np.random.default_rng(7)
rows = 50_000
text = pd.DataFrame({
    "area": random.choice(["Dhaka", "Chattogram", "Sylhet", "Khulna"], rows),
    "quantity": random.integers(1, 7, rows),
    "unit_price": random.choice([220, 480, 850, 2400], rows),
}).to_csv(index=False)

def kilobytes(table):
    return (table.memory_usage(deep=True, index=False) / 1000).round()

usual = pd.read_csv(StringIO(text))
small = pd.read_csv(StringIO(text), dtype={"area": "category", "quantity": "int8", "unit_price": "int32"})
print("Memory in kB:")
print(pd.DataFrame({"usual": kilobytes(usual), "small": kilobytes(small)}))
print("\nA category keeps each name once:", small["area"].cat.categories.tolist())
print("and a small number in each row:", small["area"].cat.codes.head(5).tolist())

# Only one part of the file at a time
totals = pd.Series(dtype="int64")
with pd.read_csv(StringIO(text), chunksize=20_000) as parts:
    for number, part in enumerate(parts, start=1):
        amounts = (part["quantity"] * part["unit_price"]).groupby(part["area"]).sum()
        totals = totals.add(amounts, fill_value=0)
        print(f"Part {number}: {len(part)} rows")
print(totals.astype("int64"))

# int8 ends at 127. A larger result starts again from below.
pieces = pd.Series([1, 2, 3], dtype="int8")
print("\nTimes 50 as int8: ", (pieces * 50).tolist())
print("Times 50 as int64:", (pieces.astype("int64") * 50).tolist())
