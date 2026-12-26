import heapq
from math import inf

city = {
    "Uttara": {"Mirpur": 30, "Banani": 25},
    "Mirpur": {"Uttara": 30, "Farmgate": 35},
    "Banani": {"Uttara": 25, "Mohakhali": 10},
    "Mohakhali": {"Banani": 10, "Farmgate": 15},
    "Farmgate": {"Mirpur": 35, "Mohakhali": 15},
}

def dijkstra(roads, start):
    best, came_from = {start: 0}, {}
    waiting = [(0, start)]
    while waiting:
        minutes, area = heapq.heappop(waiting)
        if minutes > best[area]:
            print(f"{minutes:>3}  {area}: old entry, skipped")
            continue
        print(f"{minutes:>3}  {area}")
        for neighbor, road in roads[area].items():
            if minutes + road < best.get(neighbor, inf):
                best[neighbor] = minutes + road
                came_from[neighbor] = area
                heapq.heappush(waiting, (minutes + road, neighbor))
    return best, came_from

best, came_from = dijkstra(city, "Uttara")
way = ["Farmgate"]
while way[-1] in came_from:
    way.append(came_from[way[-1]])
print(best["Farmgate"], "minutes:", " > ".join(reversed(way)), "\n")

# Bellman-Ford looks at every trip V - 1 times and allows negative costs
trips = [("Gulshan", "Banani", -30), ("Shop", "Banani", 40), ("Shop", "Gulshan", 60)]
cost = {"Shop": 0, "Banani": inf, "Gulshan": inf}
for turn in range(1, len(cost)):
    for origin, target, price in trips:
        cost[target] = min(cost[target], cost[origin] + price)
    print("After turn", turn, cost)
