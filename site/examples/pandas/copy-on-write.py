import warnings

import numpy as np
import pandas as pd

sales = pd.DataFrame({"name": ["Floor rug", "Clay mug", "Jute bag"], "amount": [2400, 440, 850]})

# A part behaves like a copy
part = sales[sales["amount"] > 800]
part["amount"] = 0
print("The part:", part["amount"].tolist())
print("The table:", sales["amount"].tolist())

# But pandas copies only when somebody writes
renamed = sales.rename(columns={"amount": "taka"})
print("\nSame memory after rename:", np.shares_memory(renamed["taka"], sales["amount"]))
renamed.loc[0, "taka"] = 0
print("Same memory after writing:", np.shares_memory(renamed["taka"], sales["amount"]))

# Two pairs of brackets: the first one gives a copy, and the change is lost
with warnings.catch_warnings(record=True) as caught:
    warnings.simplefilter("always")
    sales[sales["name"] == "Clay mug"]["amount"] = 500
print("\nIn two steps:", sales["amount"].tolist())
print("pandas says:", caught[0].category.__name__)

# One step with loc changes the table itself
sales.loc[sales["name"] == "Clay mug", "amount"] = 500
print("In one step:", sales["amount"].tolist())

# The array behind a column can only be read
try:
    sales["amount"].to_numpy()[0] = 0
except ValueError as error:
    print("\nto_numpy:", error)
