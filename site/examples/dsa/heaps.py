import heapq

heap = []

def push(item):
    heap.append(item)
    index = len(heap) - 1
    while index > 0 and heap[index] < heap[parent := (index - 1) // 2]:
        heap[index], heap[parent] = heap[parent], heap[index]
        index = parent

for due in ("15:30", "12:15", "18:00", "10:30", "11:00"):
    push(due)
    print(f"push {due} ->", *heap)
print("The smallest is first, but the rest is not sorted.\n")

# heapq does the same work in the standard library
while heap:
    print(heapq.heappop(heap), end="  ")
print("<- heap sort")

# The three largest of many: keep a small heap
fees = [120, 80, 190, 100, 60, 150, 210, 110]
best = []
for fee in fees:
    heapq.heappush(best, fee)
    if len(best) > 3:
        heapq.heappop(best)
print("Top three:", sorted(best, reverse=True), "or", heapq.nlargest(3, fees))

# Orders that are due at the same time need something unique in between
heapq.heapify(orders := [("11:00", 1042, {"area": "Dhanmondi"})])
heapq.heappush(orders, ("11:00", 1040, {"area": "Badda"}))
print(heapq.heappop(orders))
try:
    heapq.heappush([("11:00", {"area": "Badda"})], ("11:00", {"area": "Gulshan"}))
except TypeError as error:
    print("TypeError:", error)

# From Python 3.14 on, there are max heaps too
heapq.heapify_max(fees)
print("Highest fee:", heapq.heappop_max(fees))
