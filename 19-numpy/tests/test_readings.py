import numpy as np
import pytest

from weather_report import readings
from weather_report.models import WeatherError


def test_blocks_give_the_same_totals_as_the_whole_file(tmp_path):
    path = tmp_path / "readings.npy"
    readings.invent_readings(path, days=10, seed=5)
    whole = np.load(path)

    assert whole.shape == (10, 144, 6)
    assert whole.dtype == np.float32
    for days_at_once in (1, 3, 100):
        totals = readings.daily_totals(path, days_at_once)
        np.testing.assert_allclose(totals, whole.sum(axis=1, dtype=np.float64))


def test_the_file_is_opened_without_loading_it(tmp_path):
    path = tmp_path / "readings.npy"
    readings.invent_readings(path, days=2, seed=5)
    opened = np.load(path, mmap_mode="r")

    assert isinstance(opened, np.memmap)
    with pytest.raises(ValueError, match="read-only"):
        opened[0, 0, 0] = 1


def test_another_file_is_refused(tmp_path):
    path = tmp_path / "readings.npy"
    path.write_text("not an array", encoding="utf-8")
    with pytest.raises(WeatherError, match="is not an .npy file"):
        readings.daily_totals(path)

    np.save(path, np.zeros(5))
    with pytest.raises(WeatherError, match="must hold one array"):
        readings.daily_totals(path)

    np.savez(tmp_path / "archive.npz", rain=np.zeros(5))
    with pytest.raises(WeatherError, match="must hold one array"):
        readings.daily_totals(tmp_path / "archive.npz")
