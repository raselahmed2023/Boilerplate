name = "Rent"
amount = 12500.5

print(f"{name} costs {amount}")
print(f"{amount:,.2f}")

# < aligns to the left, > to the right
for item, cost in [("Rent", 12500), ("Tea", 340)]:
    print(f"{item:<8}{cost:>10,}")

# = shows the name too, which is handy when you look for a mistake
print(f"{amount * 2 = }")

# Without the f, nothing is filled in
print("{name} costs {amount}")
