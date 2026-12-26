roads = [("Uttara", "Banani", 25), ("Uttara", "Mirpur", 30), ("Banani", "Gulshan", 10),
         ("Gulshan", "Badda", 12), ("Mirpur", "Farmgate", 35), ("Banani", "Farmgate", 25)]

# An adjacency list: a dict of dicts
city = {}
for start, end, minutes in roads:
    city.setdefault(start, {})[end] = minutes
    city.setdefault(end, {})[start] = minutes  # The way back

for area, neighbors in city.items():
    print(f"{area:<9} degree {len(neighbors)}  {neighbors}")

# An adjacency matrix: one row and one column for each area
areas = list(city)
print("\n" + " " * 9, *(f"{area[:3]:>3}" for area in areas))
for start in areas:
    print(f"{start:<9}", *(f"{city[start].get(end, 0):>3}" for end in areas))

vertices, edges = len(city), len(roads)
print("\nPlaces in the matrix:", vertices**2, "| entries in the list:", 2 * edges)
print("All degrees together:", sum(map(len, city.values())), "= 2E")
print("Uttara to Banani:", city["Uttara"].get("Banani"), "| Uttara to Badda:", city["Uttara"].get("Badda"))

# A directed graph: "load" needs "pack", but not the other way round
needs = {"take order": [], "pack": ["take order"], "load": ["pack"]}
print("Before loading:", needs["load"])
