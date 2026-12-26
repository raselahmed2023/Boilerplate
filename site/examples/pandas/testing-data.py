import pandas as pd
from pandas.testing import assert_frame_equal

def total_by_month(sales):
    return sales.groupby("month", as_index=False)["amount"].sum()

# A test for the code: a small table whose answer you know
sales = pd.DataFrame({"month": ["2026-10", "2026-10", "2026-11"], "amount": [2400, 440, 850]})
expected = pd.DataFrame({"month": ["2026-10", "2026-11"], "amount": [2840, 850]})
assert_frame_equal(total_by_month(sales), expected)
print("The code is right.")

# If something differs, the message shows where
try:
    assert_frame_equal(total_by_month(sales), expected.assign(amount=[2840, 900]))
except AssertionError as error:
    print("\n" + str(error))

# A check for the data: it runs again with every new list
def check_orders(orders):
    broken = {
        "an order appears twice": orders["order_id"].duplicated(),
        "the area is missing": orders["area"].isna(),
        "the quantity isn't between 1 and 50": ~orders["quantity"].between(1, 50),
    }
    found = [f"{rule} ({rows.sum()} rows)" for rule, rows in broken.items() if rows.any()]
    if found:
        raise ValueError("; ".join(found))
    return orders

orders = pd.DataFrame({"order_id": ["W-1", "W-2", "W-2"], "area": ["Dhaka", None, None], "quantity": [1, 200, 200]})
for table in (orders.head(1), orders):
    try:
        check_orders(table)
        print(f"\n{len(table)} order: fine")
    except ValueError as error:
        print(f"\n{len(table)} orders: {error}")
