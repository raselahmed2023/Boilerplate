import csv
import json
from pathlib import Path

items = [{"name": "Lamp", "stock": 4}, {"name": "ফুলদানি", "stock": 7}]

# JSON keeps numbers as numbers
Path("stock.json").write_text(json.dumps(items, ensure_ascii=False), encoding="utf-8")
loaded = json.loads(Path("stock.json").read_text(encoding="utf-8"))
print(loaded[1]["name"], loaded[1]["stock"] + 1)

# CSV is a simple table, in which everything is text
with open("stock.csv", "w", newline="", encoding="utf-8") as file:
    writer = csv.DictWriter(file, fieldnames=["name", "stock"])
    writer.writeheader()
    writer.writerows(items)

with open("stock.csv", newline="", encoding="utf-8") as file:
    for row in csv.DictReader(file):
        print(row)
