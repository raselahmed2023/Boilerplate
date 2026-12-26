import numpy as np
import pytest

from weather_report import calculate

nan = np.nan

# Four days (rows) in two districts (columns)
RAIN = np.array([[0.0, 12.0], [5.0, nan], [0.4, 60.0], [1.0, 0.0]])


def test_totals_have_one_number_for_each_district():
    assert calculate.total_rain(RAIN).tolist() == pytest.approx([6.4, 72.0])
    assert calculate.rainy_days(RAIN).tolist() == [2, 2]
    assert calculate.missing(RAIN).tolist() == [0, 1]


def test_month_of_a_date():
    dates = np.array(["2025-01-31", "2025-02-01", "2024-02-29", "2025-12-31"], dtype="datetime64[D]")
    assert calculate.month_of(dates).tolist() == [0, 1, 1, 11]


def test_by_month_groups_the_rows():
    dates = np.arange("2025-01-01", "2026-01-01", dtype="datetime64[D]")
    ones = np.ones((365, 2))
    result = calculate.by_month(np.nansum, dates, ones)

    assert result.shape == (12, 2)
    assert result[:, 0].tolist() == [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]


def test_by_week_leaves_out_the_days_after_the_last_whole_week():
    rain = np.arange(16.0).reshape(16, 1)
    assert calculate.by_week(rain).tolist() == [[sum(range(7))], [sum(range(7, 14))]]


def test_wettest_days_skips_missing_values():
    rows, columns = calculate.wettest_days(RAIN, 3)
    assert list(zip(rows.tolist(), columns.tolist(), strict=True)) == [(2, 1), (0, 1), (1, 0)]


def test_the_limits_belong_to_the_wetter_kind():
    rain = np.array([0.0, 0.9, 1.0, 9.9, 10.0, 49.9, 50.0, nan])
    assert calculate.count_kinds(rain) == {"dry": 2, "light": 2, "steady": 2, "heavy": 1}
    assert calculate.count_kinds(np.array([0.0, 0.0])) == {"dry": 2}


def test_gaps_are_filled_with_the_average_of_the_district():
    before = RAIN.copy()
    filled = calculate.without_gaps(RAIN)

    assert filled[1, 1] == pytest.approx(24)
    assert not np.shares_memory(filled, RAIN)
    np.testing.assert_array_equal(RAIN, before)


def test_the_curve_finds_a_wave_behind_noise():
    angle = 2 * np.pi * np.arange(365) / 365
    wave = 25 - 5 * np.cos(angle)
    noise = np.random.default_rng(3).normal(0, 1, size=365)
    both = np.column_stack([wave + noise, np.full(365, 20.0)])

    curve = calculate.yearly_curve(both)
    assert curve.shape == (365, 2)
    np.testing.assert_allclose(curve[:, 0], wave, atol=0.4)
    np.testing.assert_allclose(curve[:, 1], 20)
