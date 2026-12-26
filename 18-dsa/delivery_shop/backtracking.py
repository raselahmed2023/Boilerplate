"""Backtracking: try a choice, go on, and take it back if it doesn't work."""


def exact_loads(weights: list[int], capacity: int) -> list[list[int]]:
    """O(n·2ⁿ) at worst: every choice of parcels that fills the van exactly.

    The weights must be more than zero.
    """
    loads: list[list[int]] = []
    chosen: list[int] = []

    def try_from(start: int, left: int) -> None:
        if left == 0:
            loads.append(chosen[:])
            return
        for index in range(start, len(weights)):
            if weights[index] <= left:
                chosen.append(weights[index])
                try_from(index + 1, left - weights[index])
                chosen.pop()

    try_from(0, capacity)
    return loads


def place_queens(size: int) -> list[int] | None:
    """About n! at worst: the column of the queen in each row, so that none attacks another."""
    columns: list[int] = []

    def is_safe(column: int) -> bool:
        row = len(columns)
        return all(
            column != other and abs(column - other) != row - other_row
            for other_row, other in enumerate(columns)
        )

    def fill() -> bool:
        if len(columns) == size:
            return True
        for column in range(size):
            if is_safe(column):
                columns.append(column)
                if fill():
                    return True
                columns.pop()
        return False

    return columns if fill() else None
