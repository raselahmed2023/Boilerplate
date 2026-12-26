import numpy as np
import pytest

from weather_report import storage
from weather_report.models import Weather, WeatherError
from weather_report.sample import invent_weather


def same(first, second):
    return (
        first.districts == second.districts
        and np.array_equal(first.dates, second.dates)
        and np.array_equal(first.rain, second.rain, equal_nan=True)
        and np.array_equal(first.temperature, second.temperature, equal_nan=True)
    )


@pytest.fixture
def weather():
    return invent_weather(2025, 4)


def test_csv_files_and_archives_keep_everything(weather, tmp_path):
    storage.write_folder(tmp_path / "csv", weather)
    storage.write_archive(tmp_path / "weather.npz", weather)

    assert same(weather, storage.read_weather(tmp_path / "csv"))
    assert same(weather, storage.read_weather(tmp_path / "weather.npz"))


def test_the_files_say_that_the_numbers_are_invented(weather, tmp_path):
    storage.write_folder(tmp_path, weather)
    for name in ("rain.csv", "temperature.csv"):
        assert (tmp_path / name).read_text(encoding="utf-8").startswith("# Invented sample numbers.")


def test_a_wrong_number_is_reported_with_its_file(weather, tmp_path):
    storage.write_folder(tmp_path, weather)
    path = tmp_path / "rain.csv"
    path.write_text(path.read_text(encoding="utf-8").replace("0.0", "wet", 1), encoding="utf-8")

    with pytest.raises(WeatherError, match=r"rain\.csv contains something that is not a number.*'wet'"):
        storage.read_weather(tmp_path)


def test_a_table_with_a_missing_column_is_refused(weather):
    with pytest.raises(WeatherError, match=r"rain table has the shape \(365, 5\), but \(365, 6\)"):
        Weather(weather.districts, weather.dates, weather.rain[:, :5], weather.temperature)


def test_a_damaged_archive_is_refused(weather, tmp_path):
    path = tmp_path / "weather.npz"
    storage.write_archive(path, weather)
    whole = path.read_bytes()
    for part in (whole[:3000], b""):
        path.write_bytes(part)
        with pytest.raises(WeatherError, match="not a weather archive"):
            storage.read_weather(path)


def test_problems_have_clear_messages(weather, tmp_path):
    with pytest.raises(WeatherError, match=r"rain\.csv could not be read"):
        storage.read_weather(tmp_path / "nowhere")

    (tmp_path / "text.npz").write_text("not an archive", encoding="utf-8")
    with pytest.raises(WeatherError, match="not a weather archive"):
        storage.read_weather(tmp_path / "text.npz")

    storage.write_folder(tmp_path, weather)
    path = tmp_path / "temperature.csv"
    path.write_text("\n".join(path.read_text(encoding="utf-8").splitlines()[:-1]), encoding="utf-8")
    with pytest.raises(WeatherError, match="different districts or dates"):
        storage.read_weather(tmp_path)
