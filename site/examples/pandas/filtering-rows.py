import pandas as pd

orders = pd.DataFrame({
    "order_id": ["W-1", "W-2", "P-3", "W-4", "P-5"],
    "area": ["Dhaka", "Sylhet", "Dhaka", "Khulna", "Dhaka"],
    "amount": [2400, 440, 850, 4800, 180],
    "status": ["delivered", "returned", "delivered", "delivered", "cancelled"],
})

# A comparison gives True or False for each row
delivered = orders["status"] == "delivered"
print(delivered.tolist())
print("\nDelivered orders:")
print(orders[delivered])

print("\nDelivered in Dhaka:")
print(orders[delivered & (orders["area"] == "Dhaka")])

print("\nSylhet or Khulna:")
print(orders[orders["area"].isin(["Sylhet", "Khulna"])])

print("\nEverything but delivered, two columns:")
print(orders.loc[~delivered, ["order_id", "status"]])

# query says the same as a text
smallest = 500
print("\nFrom 500 to 3000:")
print(orders.query("amount >= @smallest and amount <= 3000"))

print("\nTrue counts as 1, so the sum counts rows:", delivered.sum())

try:
    orders[delivered and orders["area"] == "Dhaka"]
except ValueError as error:
    print("\nWith 'and' instead of '&':", error)
