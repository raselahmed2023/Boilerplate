"""One rain reading every ten minutes: a file that can be larger than the memory."""

from pathlib import Path

import numpy as np

from weather_report.models import Numbers, WeatherError
from weather_report.sample import DISTRICTS

READINGS_PER_DAY = 24 * 6


def invent_readings(path: Path, days: int, seed: int) -> None:
    """Writes an .npy file day by day, so that the memory never holds all of it."""
    rng = np.random.default_rng(seed)
    shape = (days, READINGS_PER_DAY, len(DISTRICTS))
    file = np.lib.format.open_memmap(path, mode="w+", dtype=np.float32, shape=shape)
    for day in range(days):
        is_wet = rng.random(shape[1:]) < 0.02
        file[day] = np.where(is_wet, rng.gamma(1.2, 1.5, size=shape[1:]), 0)
    file.flush()


def daily_totals(path: Path, days_at_once: int = 30) -> Numbers:
    """Adds up the readings of each day. The result has the shape (days, districts)."""
    try:
        readings = np.load(path, mmap_mode="r", allow_pickle=False)
    except (OSError, EOFError, ValueError) as error:
        raise WeatherError(f"{path} is not an .npy file: {error}") from error
    if getattr(readings, "ndim", 0) != 3:  # An .npz archive has no ndim at all
        raise WeatherError(f"{path} must hold one array with the shape (days, readings, districts).")

    totals = np.empty((readings.shape[0], readings.shape[2]))
    for start in range(0, len(readings), days_at_once):
        block = readings[start : start + days_at_once]  # Nothing is read from the disk yet
        totals[start : start + days_at_once] = block.sum(axis=1, dtype=np.float64)
    return totals
