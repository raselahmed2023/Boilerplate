"""Big O: two ways to find an order number that was entered twice."""


def first_repeat_slow(numbers: list[int]) -> int | None:
    """O(n²) time, O(1) memory: compares each number with all earlier ones."""
    for index, number in enumerate(numbers):
        for earlier in range(index):
            if numbers[earlier] == number:
                return number
    return None


def first_repeat(numbers: list[int]) -> int | None:
    """O(n) time, O(n) memory: remembers the numbers that it has seen."""
    seen: set[int] = set()
    for number in numbers:
        if number in seen:
            return number
        seen.add(number)
    return None
