"""Two pointers: two places in a list that move towards or behind each other."""


def pair_with_weight(weights: list[int], total: int) -> tuple[int, int] | None:
    """O(n) time, O(1) memory. The weights must be sorted."""
    left, right = 0, len(weights) - 1
    while left < right:
        weight = weights[left] + weights[right]
        if weight == total:
            return weights[left], weights[right]
        if weight < total:
            left += 1
        else:
            right -= 1
    return None


def drop_repeats(numbers: list[int]) -> int:
    """O(n) time, O(1) memory: keeps one of each number in a sorted list."""
    if not numbers:
        return 0
    write = 1
    for read in range(1, len(numbers)):
        if numbers[read] != numbers[write - 1]:
            numbers[write] = numbers[read]
            write += 1
    del numbers[write:]
    return write


def merge_sorted(first: list[int], second: list[int]) -> list[int]:
    """O(n + m): takes the smaller front number of two sorted lists."""
    merged = []
    i = j = 0
    while i < len(first) and j < len(second):
        if first[i] <= second[j]:
            merged.append(first[i])
            i += 1
        else:
            merged.append(second[j])
            j += 1
    return merged + first[i:] + second[j:]
