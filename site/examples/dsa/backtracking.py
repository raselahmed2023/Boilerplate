def exact_loads(weights, capacity):
    loads, chosen = [], []

    def try_from(start, left):
        print(f"{'  ' * len(chosen)}{chosen}, {left} kg left")
        if left == 0:
            loads.append(chosen[:])  # A copy: chosen will change again
            return
        for index in range(start, len(weights)):
            if weights[index] <= left:
                chosen.append(weights[index])               # choose
                try_from(index + 1, left - weights[index])  # go on
                chosen.pop()                                # undo

    try_from(0, capacity)
    return loads

print("Loads of exactly 7 kg:", exact_loads([2, 3, 4, 5], 7))

# Queens on a chessboard: no two in one row, column or diagonal
def queens(size):
    columns, tries = [], 0

    def fill():
        nonlocal tries
        row = len(columns)
        if row == size:
            return True
        for column in range(size):
            tries += 1
            if all(column != other and abs(column - other) != row - r for r, other in enumerate(columns)):
                columns.append(column)
                if fill():
                    return True
                columns.pop()
        return False

    return fill(), columns, tries

found, columns, tries = queens(6)
for column in columns:
    print(". " * column + "Q " + ". " * (5 - column))
print(f"{tries} tries instead of {6**6:,}. With 3 queens: {queens(3)[0]}")
