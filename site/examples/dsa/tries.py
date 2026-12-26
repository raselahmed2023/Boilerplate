class Node:
    def __init__(self):
        self.children = {}
        self.name = None  # Set where a complete name ends

root = Node()

def add(name):
    node = root
    for letter in name.lower():
        node = node.children.setdefault(letter, Node())
    node.name = name

def find(start):
    node = root
    for letter in start.lower():
        if letter not in node.children:
            return None
        node = node.children[letter]
    return node

def suggestions(node):
    if node is None:
        return []
    names = [node.name] if node.name else []
    for letter in sorted(node.children):
        names += suggestions(node.children[letter])
    return names

for area in ("Badda", "Banani", "Banasree", "Mirpur", "Mirpur DOHS", "Mohakhali"):
    add(area)

for typed in ("b", "ban", "mir", "x"):
    print(f"{typed!r}: {suggestions(find(typed))}")

print("Is 'Mir' an area?", find("Mir").name is not None)
print("Is 'Mirpur' an area?", find("Mirpur").name is not None)

def show(node, depth=0):
    for letter, child in sorted(node.children.items()):
        print("  " * depth + letter, "*" if child.name else "")
        show(child, depth + 1)

print("The part below 'ba':")
show(find("ba"))
