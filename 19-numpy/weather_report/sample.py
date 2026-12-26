"""Invents the sample numbers. They look a little like the weather of Bangladesh, but nobody measured them."""

import numpy as np

from weather_report.calculate import month_of
from weather_report.models import Dates, Numbers, Weather

DISTRICTS = ("Dhaka", "Chattogram", "Sylhet", "Rajshahi", "Khulna", "Rangpur")

# The chance of rain on one day, from January to December
RAIN_CHANCE = np.array([0.04, 0.07, 0.12, 0.27, 0.42, 0.62, 0.72, 0.68, 0.52, 0.24, 0.06, 0.03])

# One number for each district, in the order of DISTRICTS
RAIN_ON_A_WET_DAY = np.array([14.0, 20.0, 27.0, 10.0, 12.0, 16.0])
AVERAGE_TEMPERATURE = np.array([26.0, 26.2, 25.0, 25.8, 26.4, 24.6])
WINTER_SUMMER_SWING = np.array([5.2, 3.9, 4.6, 6.6, 5.4, 6.4])


def dates_of(year: int) -> Dates:
    return np.arange(f"{year}-01-01", f"{year + 1}-01-01", dtype="datetime64[D]")


def invent_rain(rng: np.random.Generator, dates: Dates) -> Numbers:
    size = (len(dates), len(DISTRICTS))
    is_wet = rng.random(size) < RAIN_CHANCE[month_of(dates)][:, np.newaxis]
    amount = rng.gamma(shape=1.2, scale=RAIN_ON_A_WET_DAY / 1.2, size=size)
    return np.where(is_wet, amount, 0.0).round(1)


def invent_temperature(rng: np.random.Generator, dates: Dates) -> Numbers:
    day = np.arange(len(dates))
    season = -np.cos(2 * np.pi * (day - 15) / 365)  # -1 in January, 1 in July
    usual = AVERAGE_TEMPERATURE + WINTER_SUMMER_SWING * season[:, np.newaxis]
    return rng.normal(loc=usual, scale=1.3).round(1)


def make_gaps(rng: np.random.Generator, values: Numbers, count: int) -> Numbers:
    """Returns a copy in which some numbers are missing, as if a station had failed."""
    with_gaps = values.copy()
    places = rng.choice(values.size, size=count, replace=False)
    with_gaps.flat[places] = np.nan
    return with_gaps


def invent_weather(year: int, seed: int) -> Weather:
    rng = np.random.default_rng(seed)
    dates = dates_of(year)
    rain = make_gaps(rng, invent_rain(rng, dates), count=20)
    temperature = make_gaps(rng, invent_temperature(rng, dates), count=15)
    return Weather(DISTRICTS, dates, rain, temperature)
