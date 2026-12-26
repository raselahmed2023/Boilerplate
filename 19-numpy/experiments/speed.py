"""Compares ways to do the same work. Run it with: python experiments/speed.py"""

from collections.abc import Callable
from timeit import repeat

import numpy as np


def count_hot_loop(celsius: np.ndarray) -> int:
    count = 0
    for degrees in celsius:
        if degrees >= 30:
            count += 1
    return count


def count_hot(celsius: np.ndarray) -> int:
    return int(np.count_nonzero(celsius >= 30))


def to_fahrenheit(celsius: np.ndarray) -> np.ndarray:
    return celsius * 1.8 + 32  # Needs new memory for the result


def to_fahrenheit_into(celsius: np.ndarray, result: np.ndarray) -> np.ndarray:
    np.multiply(celsius, 1.8, out=result)  # Writes into an array that already exists
    result += 32
    return result


def milliseconds(work: Callable[[], object], times: int = 5) -> float:
    """The fastest of several runs, because other programs disturb the slower ones."""
    return min(repeat(work, number=1, repeat=times)) * 1000


def main(size: int = 1_000_000) -> None:
    celsius = np.random.default_rng(1).normal(26, 4, size=size)
    smaller = celsius.astype(np.float32)
    result = np.empty_like(celsius)

    print(f"{size:,} temperatures")
    print(f"Counting with a loop:   {milliseconds(lambda: count_hot_loop(celsius)):8.2f} ms")
    print(f"Counting with NumPy:    {milliseconds(lambda: count_hot(celsius)):8.2f} ms")
    print(f"Fahrenheit, new array:  {milliseconds(lambda: to_fahrenheit(celsius)):8.2f} ms")
    print(f"Fahrenheit, same array: {milliseconds(lambda: to_fahrenheit_into(celsius, result)):8.2f} ms")
    print(f"float64: {celsius.nbytes:,} bytes, float32: {smaller.nbytes:,} bytes")


if __name__ == "__main__":
    main()
