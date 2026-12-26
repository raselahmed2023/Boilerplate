class Node:
    def __init__(self, value):
        self.value, self.left, self.right = value, None, None

def add(node, value):
    if node is None:
        return Node(value)
    if value < node.value:
        node.left = add(node.left, value)
    elif value > node.value:
        node.right = add(node.right, value)
    return node

def build(values):
    root = None
    for value in values:
        root = add(root, value)
    return root

def inorder(node):
    return [*inorder(node.left), node.value, *inorder(node.right)] if node else []

def height(node):
    return 1 + max(height(node.left), height(node.right)) if node else 0

def way_to(node, wanted):
    way = []
    while node and node.value != wanted:
        way.append(node.value)
        node = node.left if wanted < node.value else node.right
    return way, "found" if node else "not there"

tree = build(prices := [400, 200, 700, 150, 300, 550])
print("Inorder is sorted:", inorder(tree))
for price in (300, 600):
    print(f"{price}:", *way_to(tree, price))
print("Height:", height(tree), "| if added in sorted order:", height(build(sorted(prices))))

# Is it a search tree? Comparing with the parent alone is not enough
def is_valid(node, low=float("-inf"), high=float("inf")):
    return node is None or (low < node.value < high
        and is_valid(node.left, low, node.value) and is_valid(node.right, node.value, high))

tree.left.right.value = 450  # Larger than its parent 200, but left of 400
print("Still valid?", is_valid(tree))
