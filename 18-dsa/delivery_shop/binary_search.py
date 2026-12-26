"""Binary search: halving the sorted part in which the answer must be."""


def find(numbers: list[int], wanted: int) -> int | None:
    """O(log n) time, O(1) memory. The numbers must be sorted."""
    low, high = 0, len(numbers) - 1
    while low <= high:
        middle = (low + high) // 2
        if numbers[middle] == wanted:
            return middle
        if numbers[middle] < wanted:
            low = middle + 1
        else:
            high = middle - 1
    return None


def first_at_least(numbers: list[int], wanted: int) -> int:
    """O(log n): the first place with this number or a larger one."""
    low, high = 0, len(numbers)
    while low < high:
        middle = (low + high) // 2
        if numbers[middle] < wanted:
            low = middle + 1
        else:
            high = middle
    return low


def trips_needed(weights: list[int], capacity: int) -> int:
    """O(n): loads the parcels in their order and counts the trips."""
    trips, load = 1, 0
    for weight in weights:
        if load + weight > capacity:
            trips += 1
            load = 0
        load += weight
    return trips


def smallest_van(weights: list[int], trips: int) -> int:
    """O(n log s) for a total weight of s: searches through the possible answers."""
    if not weights or trips < 1:
        raise ValueError("At least one parcel and one trip are needed.")
    low, high = max(weights), sum(weights)
    while low < high:
        middle = (low + high) // 2
        if trips_needed(weights, middle) <= trips:
            high = middle
        else:
            low = middle + 1
    return low
