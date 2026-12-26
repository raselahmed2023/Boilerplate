"""All calculations. Every function gets arrays and returns new ones, and none of them changes its input."""

from collections.abc import Callable

import numpy as np
from numpy.typing import NDArray

from weather_report.models import Dates, Numbers

RAINY_DAY = 1.0  # From this many mm on, a day counts as rainy

# A day with less than 1 mm is dry, with less than 10 mm light, and so on.
KIND_LIMITS = np.array([1.0, 10.0, 50.0])
KINDS = np.array(["dry", "light", "steady", "heavy"])


def month_of(dates: Dates) -> NDArray[np.int64]:
    """The month of each date as a number from 0 (January) to 11 (December)."""
    return dates.astype("datetime64[M]").astype(np.int64) % 12


def total_rain(rain: Numbers) -> Numbers:
    return np.nansum(rain, axis=0)


def rainy_days(rain: Numbers) -> NDArray[np.intp]:
    return np.count_nonzero(rain >= RAINY_DAY, axis=0)


def missing(values: Numbers) -> NDArray[np.intp]:
    return np.count_nonzero(np.isnan(values), axis=0)


def by_month(calculate: Callable[..., Numbers], dates: Dates, values: Numbers) -> Numbers:
    """Calculates one row for each month. The result has the shape (12, districts)."""
    months = month_of(dates)
    return np.stack([calculate(values[months == month], axis=0) for month in range(12)])


def by_week(rain: Numbers) -> Numbers:
    """Adds up the rain of each whole week. The result has the shape (weeks, districts)."""
    days, districts = rain.shape
    weeks = days // 7
    whole_weeks = rain[: weeks * 7].reshape(weeks, 7, districts)
    return np.nansum(whole_weeks, axis=1)


def wettest_days(rain: Numbers, count: int) -> tuple[NDArray[np.intp], ...]:
    """The rows and the columns of the highest values, the wettest day first."""
    amounts = np.nan_to_num(rain, nan=-1).ravel()
    order = np.argsort(amounts)[::-1]
    return np.unravel_index(order[:count], rain.shape)


def count_kinds(rain_of_one_district: Numbers) -> dict[str, int]:
    """How many days were dry, light, steady or heavy."""
    measured = rain_of_one_district[~np.isnan(rain_of_one_district)]
    kinds = KINDS[np.digitize(measured, KIND_LIMITS)]
    names, counts = np.unique(kinds, return_counts=True)
    return dict(zip(names.tolist(), counts.tolist(), strict=True))


def without_gaps(temperature: Numbers) -> Numbers:
    """Fills each gap with the average of its district."""
    filled = temperature.copy()
    rows, columns = np.nonzero(np.isnan(filled))
    filled[rows, columns] = np.nanmean(temperature, axis=0)[columns]
    return filled


def yearly_curve(temperature: Numbers) -> Numbers:
    """A smooth curve through the temperatures of each district, found with least squares."""
    angle = 2 * np.pi * np.arange(len(temperature)) / len(temperature)
    waves = np.column_stack([np.ones_like(angle), np.cos(angle), np.sin(angle)])  # (365, 3)
    weights, *_ = np.linalg.lstsq(waves, without_gaps(temperature))  # (3, 6)
    return waves @ weights  # (365, 3) @ (3, 6) gives (365, 6)
