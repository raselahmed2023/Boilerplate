"""Turns arrays into text for people."""

import numpy as np

from weather_report import calculate
from weather_report.models import Weather

MONTHS = ("January", "February", "March", "April", "May", "June",
          "July", "August", "September", "October", "November", "December")  # fmt: skip
NOTE = "Invented sample numbers, not real measurements."


def format_date(date: np.datetime64) -> str:
    day = date.astype(object)  # An ordinary datetime.date
    return f"{day.day} {MONTHS[day.month - 1]}"


def summary(weather: Weather) -> str:
    rain, temperature = weather.rain, weather.temperature
    totals = calculate.total_rain(rain)
    wet = calculate.rainy_days(rain)
    average = np.nanmean(temperature, axis=0)
    lowest, highest = np.nanmin(temperature, axis=0), np.nanmax(temperature, axis=0)
    gaps = calculate.missing(rain) + calculate.missing(temperature)

    lines = [f"{'District':<12}{'Rain, mm':>10}{'Rainy days':>12}{'Average °C':>12}{'Lowest':>8}{'Highest':>9}{'Gaps':>6}"]
    for i in np.argsort(totals)[::-1]:
        lines.append(
            f"{weather.districts[i]:<12}{totals[i]:>10,.1f}{wet[i]:>12}{average[i]:>12.1f}"
            f"{lowest[i]:>8.1f}{highest[i]:>9.1f}{gaps[i]:>6}"
        )
    return "\n".join([*lines, "", NOTE])


def district_report(weather: Weather, name: str) -> str:
    column = weather.column_of(name)
    rain = calculate.by_month(np.nansum, weather.dates, weather.rain)[:, column]
    temperature = calculate.by_month(np.nanmean, weather.dates, weather.temperature)[:, column]
    bars = np.rint(rain / max(rain.max(), 1) * 30).astype(int)

    lines = [f"{weather.districts[column]}", "", f"{'Month':<11}{'°C':>5}{'Rain, mm':>10}"]
    for month, warm, amount, bar in zip(MONTHS, temperature, rain, bars, strict=True):
        lines.append(f"{month:<11}{warm:>5.1f}{amount:>10.1f}  {'#' * bar}".rstrip())

    kinds = calculate.count_kinds(weather.rain[:, column])
    weeks = calculate.by_week(weather.rain)[:, column]
    curve = calculate.yearly_curve(weather.temperature)[:, column]
    first_day = weather.dates[weeks.argmax() * 7]
    lines += [
        "",
        "Days: " + ", ".join(f"{kinds.get(kind, 0)} {kind}" for kind in calculate.KINDS.tolist()),
        f"Wettest week: starts on {format_date(first_day)}, {weeks.max():.1f} mm",
        f"Smooth curve: coolest on {format_date(weather.dates[curve.argmin()])} ({curve.min():.1f} °C), "
        f"warmest on {format_date(weather.dates[curve.argmax()])} ({curve.max():.1f} °C)",
    ]
    return "\n".join([*lines, "", NOTE])


def wettest_days(weather: Weather, count: int) -> str:
    measured = weather.rain.size - calculate.missing(weather.rain).sum()
    rows, columns = calculate.wettest_days(weather.rain, min(count, measured))
    lines = [
        f"{place:>3}. {format_date(weather.dates[row]):<13}{weather.districts[column]:<12}{weather.rain[row, column]:>7.1f} mm"
        for place, (row, column) in enumerate(zip(rows, columns, strict=True), start=1)
    ]
    return "\n".join([*lines, "", NOTE])
