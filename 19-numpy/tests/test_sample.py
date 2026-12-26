import numpy as np

from weather_report.sample import DISTRICTS, dates_of, invent_weather


def test_the_same_seed_gives_the_same_weather():
    first, again, other = invent_weather(2025, 7), invent_weather(2025, 7), invent_weather(2025, 8)
    np.testing.assert_array_equal(first.rain, again.rain)
    np.testing.assert_array_equal(first.temperature, again.temperature)
    assert not np.array_equal(first.rain, other.rain, equal_nan=True)


def test_the_numbers_are_possible():
    weather = invent_weather(2024, 1)
    assert weather.rain.shape == weather.temperature.shape == (366, len(DISTRICTS))
    assert np.nanmin(weather.rain) == 0
    assert 0 < np.nanmin(weather.temperature) < np.nanmax(weather.temperature) < 50
    assert np.isnan(weather.rain).sum() == 20
    assert np.isnan(weather.temperature).sum() == 15


def test_a_year_has_all_its_days():
    assert len(dates_of(2024)) == 366
    assert str(dates_of(2025)[-1]) == "2025-12-31"
