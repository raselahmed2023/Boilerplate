# Every call prints a line, indented by its depth
def power(base, exponent, depth=0):
    print(f"{'  ' * depth}power({base}, {exponent})")
    if exponent == 0:
        return 1
    half = power(base, exponent // 2, depth + 1)
    result = half * half if exponent % 2 == 0 else half * half * base
    print(f"{'  ' * depth}gives {result}")
    return result

power(2, 10)

# A box is a weight and a list of smaller boxes
order = (1, [(4, []), (2, [(3, []), (5, [])])])

def total_weight(box):
    weight, inside = box
    return weight + sum(total_weight(smaller) for smaller in inside)

print("All boxes together:", total_weight(order), "kg")

# Towers of Hanoi: the classic exam question needs 2ⁿ - 1 moves
def hanoi(discs, start, goal, spare):
    if discs == 0:
        return 0
    before = hanoi(discs - 1, start, spare, goal)
    return before + 1 + hanoi(discs - 1, spare, goal, start)

print("Moves for 3, 4 and 10 discs:", *(hanoi(discs, "A", "C", "B") for discs in (3, 4, 10)))

def endless(number):
    return endless(number + 1)

try:
    endless(0)
except RecursionError:
    print("RecursionError: this function has no base case")
