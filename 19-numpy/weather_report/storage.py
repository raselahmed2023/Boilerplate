"""Reads and writes the weather: CSV files for people, one .npz file for NumPy."""

from pathlib import Path
from zipfile import BadZipFile

import numpy as np

from weather_report.models import Dates, Numbers, Weather, WeatherError

NOTE = "# Invented sample numbers. Nobody measured them. {what}, one line for each day.\n"
FILES = {"rain": "Rain in mm", "temperature": "Temperature in °C"}


def read_table(path: Path) -> tuple[tuple[str, ...], Dates, Numbers]:
    """Reads the names of the districts, the dates and the numbers of one CSV file."""
    try:
        with path.open(encoding="utf-8") as file:
            file.readline()  # The note that the numbers are invented
            districts = tuple(file.readline().strip().split(",")[1:])
        options = {"delimiter": ",", "skiprows": 2, "encoding": "utf-8"}
        dates = np.loadtxt(path, usecols=0, dtype="datetime64[D]", ndmin=1, **options)
        values = np.loadtxt(path, usecols=range(1, len(districts) + 1), ndmin=2, **options)
    except OSError as error:
        raise WeatherError(f"{path} could not be read: {error.strerror}.") from error
    except ValueError as error:
        raise WeatherError(f"{path} contains something that is not a number: {error}") from error
    return districts, dates, values


def read_folder(folder: Path) -> Weather:
    districts, dates, rain = read_table(folder / "rain.csv")
    other_districts, other_dates, temperature = read_table(folder / "temperature.csv")
    if districts != other_districts or not np.array_equal(dates, other_dates):
        raise WeatherError(f"The two files in {folder} have different districts or dates.")
    return Weather(districts, dates, rain, temperature)


def write_folder(folder: Path, weather: Weather) -> None:
    folder.mkdir(parents=True, exist_ok=True)
    for name, what in FILES.items():
        with (folder / f"{name}.csv").open("w", encoding="utf-8", newline="\n") as file:
            file.write(NOTE.format(what=what))
            file.write(",".join(["date", *weather.districts]) + "\n")
            for date, row in zip(weather.dates, getattr(weather, name), strict=True):
                file.write(",".join([str(date), *(f"{value:.1f}" for value in row)]) + "\n")


def write_archive(path: Path, weather: Weather) -> None:
    np.savez_compressed(
        path,
        districts=np.array(weather.districts),
        dates=weather.dates,
        rain=weather.rain,
        temperature=weather.temperature,
    )


def read_archive(path: Path) -> Weather:
    try:
        with path.open("rb") as file, np.load(file, allow_pickle=False) as archive:
            districts = tuple(archive["districts"].tolist())
            return Weather(districts, archive["dates"], archive["rain"], archive["temperature"])
    except (OSError, EOFError, ValueError, KeyError, BadZipFile) as error:
        raise WeatherError(f"{path} is not a weather archive: {error}") from error


def read_weather(path: Path) -> Weather:
    """Reads a folder with CSV files, or an .npz file."""
    return read_archive(path) if path.suffix == ".npz" else read_folder(path)
