from io import StringIO

import pandas as pd

# StringIO lets a text act like a file
october = StringIO("""order_id,ordered_on,area,code,quantity
W-1,2026-10-05,Dhaka,007,2
W-2,2026-10-06,,012,1
""")
november = StringIO("""order_id,ordered_on,area,code,quantity
W-3,2026-11-02,Sylhet,007,3
""")

guessed = pd.read_csv(october)
print("Without options, the code 007 becomes a number:")
print(guessed[["order_id", "code"]])

october.seek(0)  # Back to the beginning of the "file"
options = {"dtype": {"code": "str"}, "parse_dates": ["ordered_on"]}
tables = [pd.read_csv(file, **options) for file in (october, november)]

# Several lists, one below the other
orders = pd.concat(tables, ignore_index=True)
print("\nWith options, and both months together:")
print(orders)
print()
print(orders.dtypes)

# Without a file name, to_csv returns the text
print("\nWritten as CSV:")
print(orders.to_csv(index=False))
