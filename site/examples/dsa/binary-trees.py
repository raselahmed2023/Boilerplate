from collections import deque

class Node:
    def __init__(self, value, left=None, right=None):
        self.value, self.left, self.right = value, left, right

center = Node("Center",
              Node("North", Node("Uttara"), Node("Mirpur")),
              Node("South", None, Node("Sadarghat")))

# Short, but each level copies its lists. The project visits the nodes in O(n)
def preorder(node):
    return [node.value, *preorder(node.left), *preorder(node.right)] if node else []

def inorder(node):
    return [*inorder(node.left), node.value, *inorder(node.right)] if node else []

def postorder(node):
    return [*postorder(node.left), *postorder(node.right), node.value] if node else []

for walk in (preorder, inorder, postorder):
    print(f"{walk.__name__:<10}", *walk(center))

# Level order: the queue holds one level at the start of each round
waiting = deque([center])
level = 1
while waiting:
    print("Level", level, [node.value for node in waiting])
    for _ in range(len(waiting)):
        node = waiting.popleft()
        waiting.extend(child for child in (node.left, node.right) if child)
    level += 1

def height(node):
    return 1 + max(height(node.left), height(node.right)) if node else 0

def leaves(node):
    if node is None:
        return 0
    if node.left is None and node.right is None:
        return 1
    return leaves(node.left) + leaves(node.right)

print("Height:", height(center), "| leaves:", leaves(center))
