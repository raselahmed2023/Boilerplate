def pair_with_weight(weights, total):
    left, right = 0, len(weights) - 1
    while left < right:
        weight = weights[left] + weights[right]
        print(f"  {weights[left]} + {weights[right]} = {weight}")
        if weight == total:
            return weights[left], weights[right]
        if weight < total:
            left += 1
        else:
            right -= 1

print("Two parcels with 12 kg:")
print(pair_with_weight([2, 3, 4, 8, 11], 12))
print("The same parcels, not sorted, give a wrong answer:")
print(pair_with_weight([4, 11, 2, 8, 3], 12))

# Same direction: one pointer reads, the other one writes
def drop_repeats(numbers):
    write = 1
    for read in range(1, len(numbers)):
        if numbers[read] != numbers[write - 1]:
            numbers[write] = numbers[read]
            write += 1
    del numbers[write:]

scanned = [1041, 1041, 1042, 1045, 1045, 1045]
drop_repeats(scanned)
print("Each order once:", scanned)

# Three values: fix one, use two pointers for the rest
def three_with(prices, total):
    prices = sorted(prices)
    for index, price in enumerate(prices):
        left, right = index + 1, len(prices) - 1
        while left < right:
            found = price + prices[left] + prices[right]
            if found == total:
                return price, prices[left], prices[right]
            left, right = (left + 1, right) if found < total else (left, right - 1)

print("Three products for ৳1000:", three_with([250, 700, 120, 400, 350, 180], 1000))
