from collections import deque

# A stack: the last change is undone first
changes = ["add lamp", "add rug", "remove lamp"]
print("Undo:", changes.pop(), "| then:", changes.pop())

# A queue: the first order is packed first
orders = deque(["1041", "1042", "1043"])
orders.append("1044")
print("Pack:", orders.popleft(), "| waiting:", list(orders))

def brackets_match(text):
    closes = {")": "(", "]": "[", "}": "{"}
    still_open = []
    for sign in text:
        if sign in closes.values():
            still_open.append(sign)
        elif sign in closes:
            if not still_open or still_open.pop() != closes[sign]:
                return False
    return not still_open

for rule in ("(weight + 2) * [fee]", "([)]", "((fee)", ""):
    print(f"{rule!r:<24}{brackets_match(rule)}")

# A circular queue with three places: nothing ever moves
places, front, length = [None] * 3, 0, 0
for action in ("in A", "in B", "out", "in C", "in D", "out"):
    if action == "out":
        places[front] = None
        front = (front + 1) % len(places)
        length -= 1
    else:
        places[(front + length) % len(places)] = action[-1]
        length += 1
    print(f"{action:<5}{places}  front: {front}")
