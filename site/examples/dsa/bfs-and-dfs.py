from collections import deque

city = {
    "Uttara": ["Banani", "Mirpur"], "Banani": ["Uttara", "Gulshan"],
    "Gulshan": ["Banani", "Badda"], "Mirpur": ["Uttara", "Farmgate"],
    "Farmgate": ["Mirpur", "Motijheel"], "Badda": ["Gulshan", "Motijheel"],
    "Motijheel": ["Farmgate", "Badda"],
    "Sylhet": [],
}

def bfs(start):
    distance = {start: 0}
    waiting = deque([start])
    while waiting:
        area = waiting.popleft()
        for neighbor in city[area]:
            if neighbor not in distance:
                distance[neighbor] = distance[area] + 1
                waiting.append(neighbor)
    return distance

def dfs(area, seen):
    seen[area] = True  # A dict keeps the order, and "in" takes O(1)
    for neighbor in city[area]:
        if neighbor not in seen:
            dfs(neighbor, seen)
    return list(seen)

print("BFS, with the number of roads:", bfs("Uttara"))
print("DFS:", dfs("Uttara", {}))
print("Can we reach Sylhet?", "Sylhet" in bfs("Uttara"))

# Topological order with DFS: first what a task needs, then the task
needs = {"deliver": ["load"], "load": ["pack", "plan route"], "pack": ["take order"], "plan route": ["take order"]}
order = {}

def visit(task):
    if task not in order:
        for earlier in needs.get(task, []):
            visit(earlier)
        order[task] = True

for task in needs:
    visit(task)
print("Work order:", " > ".join(order))
