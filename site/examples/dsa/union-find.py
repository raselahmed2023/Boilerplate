areas = ["Uttara", "Banani", "Gulshan", "Mirpur", "Farmgate"]
parent = {area: area for area in areas}
size = {area: 1 for area in areas}

def find(area):
    leader = area
    while parent[leader] != leader:
        leader = parent[leader]
    while parent[area] != leader:  # Path compression
        parent[area], area = leader, parent[area]
    return leader

def union(first, second):
    big, small = find(first), find(second)
    if big == small:
        return False
    if size[big] < size[small]:  # Union by size
        big, small = small, big
    parent[small] = big
    size[big] += size[small]
    return True

# Kruskal: from the shortest road to the longest, take what joins two groups
roads = [(25, "Uttara", "Banani"), (30, "Uttara", "Mirpur"), (10, "Banani", "Gulshan"),
         (35, "Mirpur", "Farmgate"), (25, "Banani", "Farmgate"), (28, "Gulshan", "Farmgate")]
total = 0
for minutes, start, end in sorted(roads):
    if union(start, end):
        total += minutes
        print(f"{minutes:>3}  {start} - {end}")
    else:
        print(f"{minutes:>3}  {start} - {end}: skipped, it would close a cycle")

print("Total:", total, "minutes with", len(areas) - 1, "roads")
print("Leaders:", {area: find(area) for area in areas})
print("Mirpur and Gulshan connected?", find("Mirpur") == find("Gulshan"))
