from collections import defaultdict

expenses = [("Rent", 12000), ("Tea", 300), ("Tea", 250)]  # list of tuples
stock = {"lamp": 4, "rug": 2}                             # dict
areas = {"Dhaka", "Sylhet", "Dhaka"}                      # set

print(expenses[0], len(expenses))
print(stock["lamp"], stock.get("vase"))
print(sorted(areas))

# defaultdict starts every new key with 0
totals = defaultdict(int)
for category, amount in expenses:
    totals[category] += amount
print(dict(totals))
