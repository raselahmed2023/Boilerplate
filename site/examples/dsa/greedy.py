# Which deliveries fit into one day? Always take the one that ends first
slots = {"A": (9, 11), "B": (10, 12), "C": (11, 12), "D": (11, 13), "E": (12, 14)}

free_from, chosen = 0, []
for name, (start, end) in sorted(slots.items(), key=lambda item: item[1][1]):
    fits = start >= free_from
    print(f"{name} {start:>2} to {end}  {'take it' if fits else 'overlaps'}")
    if fits:
        chosen.append(name)
        free_from = end
print("Deliveries:", *chosen, "\n")

def greedy_change(amount, notes):
    change = []
    for note in sorted(notes, reverse=True):
        count, amount = divmod(amount, note)
        change += [note] * count
    return change

def fewest_notes(amount, notes):  # Dynamic programming: always right
    best = [0]
    for part in range(1, amount + 1):
        best.append(1 + min((best[part - note] for note in notes if note <= part), default=amount))
    return best[amount]

taka = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000]
print("৳785:", greedy_change(785, taka))
wrong = [amount for amount in range(1, 2001) if len(greedy_change(amount, taka)) != fewest_notes(amount, taka)]
print("Amounts up to ৳2000 for which greedy is wrong:", len(wrong))

odd = [1, 3, 4]
print("6 with notes of 1, 3 and 4:", greedy_change(6, odd), "but", fewest_notes(6, odd), "notes are enough")
