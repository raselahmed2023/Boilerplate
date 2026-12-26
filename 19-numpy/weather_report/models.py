"""What a year of weather looks like in this program."""

from dataclasses import dataclass

import numpy as np
from numpy.typing import NDArray

Numbers = NDArray[np.float64]
Dates = NDArray[np.datetime64]


class WeatherError(Exception):
    """A problem that the program can explain to the user."""


@dataclass(frozen=True)
class Weather:
    districts: tuple[str, ...]
    dates: Dates  # Shape (days,)
    rain: Numbers  # Shape (days, districts), in mm. NaN means that nobody measured.
    temperature: Numbers  # The same shape, in °C

    def __post_init__(self) -> None:
        if len(self.dates) not in (365, 366):
            raise WeatherError(f"One whole year is needed, but there are {len(self.dates)} days.")
        shape = (len(self.dates), len(self.districts))
        for name, values in (("rain", self.rain), ("temperature", self.temperature)):
            if values.shape != shape:
                raise WeatherError(f"The {name} table has the shape {values.shape}, but {shape} was expected.")

    def column_of(self, district: str) -> int:
        """The number of a district's column. Large and small letters are the same."""
        names = [name.casefold() for name in self.districts]
        if district.casefold() not in names:
            raise WeatherError(f'There is no district "{district}". Choose one of: {", ".join(self.districts)}.')
        return names.index(district.casefold())
