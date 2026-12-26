# A small hash map with chaining, to see where the pairs go
class HashTable:
    def __init__(self):
        self.buckets = [[] for _ in range(4)]
        self.length = 0

    def put(self, key, value):
        bucket = self.buckets[hash(key) % len(self.buckets)]
        for index, (known, _) in enumerate(bucket):
            if known == key:
                bucket[index] = (key, value)
                return
        bucket.append((key, value))
        self.length += 1
        if self.length > 0.75 * len(self.buckets):
            pairs = [pair for old in self.buckets for pair in old]
            self.buckets = [[] for _ in range(2 * len(self.buckets))]
            for known, kept in pairs:
                self.buckets[hash(known) % len(self.buckets)].append((known, kept))

    def get(self, key):
        for known, value in self.buckets[hash(key) % len(self.buckets)]:
            if known == key:
                return value

orders = HashTable()
for number, product in [(1041, "Lamp"), (1042, "Rug"), (1045, "Tea set"), (1050, "Clock")]:
    orders.put(number, product)
    print(f"After {number}:", [[key for key, _ in bucket] for bucket in orders.buckets])
print("Order 1045:", orders.get(1045), "| order 9:", orders.get(9))

# The typical interview task: two prices that make 500 together
def two_products_for(prices, voucher):
    places = {}
    for place, price in enumerate(prices):
        if voucher - price in places:
            return places[voucher - price], place
        places[price] = place

print("Two products for ৳500:", two_products_for([250, 180, 90, 320], 500))
