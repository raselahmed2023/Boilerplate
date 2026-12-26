"""Runs the commands and compares the reports with totals that plain Python worked out."""

import csv
import importlib.util
import math
from pathlib import Path

import pytest

from weather_report.cli import SAMPLE_DATA, main


@pytest.fixture
def run(capsys):
    """Runs a command and returns its exit code, output and errors."""

    def run_command(*words):
        code = main([str(word) for word in words])
        return code, *capsys.readouterr()

    return run_command


def rows_of(name):
    with (SAMPLE_DATA / f"{name}.csv").open(encoding="utf-8", newline="") as file:
        file.readline()
        return list(csv.DictReader(file))


def numbers_of(rows, district):
    values = [float(row[district]) for row in rows]
    return [value for value in values if not math.isnan(value)]


def test_the_summary_agrees_with_plain_python(run):
    code, output, _ = run("summary")
    lines = {line.split()[0]: line.split()[1:] for line in output.splitlines()[1:7]}
    rain, temperature = rows_of("rain"), rows_of("temperature")

    assert code == 0
    assert list(lines) == ["Sylhet", "Chattogram", "Dhaka", "Rangpur", "Khulna", "Rajshahi"]
    for district, shown in lines.items():
        mm, degrees = numbers_of(rain, district), numbers_of(temperature, district)
        gaps = 2 * 365 - len(mm) - len(degrees)
        expected = [f"{sum(mm):,.1f}", str(sum(value >= 1 for value in mm)), f"{sum(degrees) / len(degrees):.1f}"]
        assert shown == [*expected, f"{min(degrees):.1f}", f"{max(degrees):.1f}", str(gaps)]


def test_the_report_of_a_district_agrees_with_plain_python(run):
    code, output, _ = run("district", "sylhet")
    july = [row for row in rows_of("rain") if row["date"].startswith("2025-07")]
    line = next(line for line in output.splitlines() if line.startswith("July"))

    assert code == 0
    assert line.split()[2] == f"{sum(numbers_of(july, 'Sylhet')):.1f}"


def test_the_wettest_days_come_first(run):
    output = run("wettest", "--count", "3")[1]
    amounts = sorted((float(row[name]) for row in rows_of("rain") for name in list(row)[1:] if row[name] != "nan"), reverse=True)

    assert [float(line.split()[-2]) for line in output.splitlines()[:3]] == amounts[:3]


def test_gaps_are_never_among_the_wettest_days(run):
    output = run("wettest", "--count", "9999")[1]
    assert "nan" not in output
    assert len(output.splitlines()) - 2 == 6 * 365 - 20  # Without the note, and without the 20 gaps


def test_every_report_says_that_the_numbers_are_invented(run):
    for words in (["summary"], ["district", "Dhaka"], ["wettest"]):
        assert "Invented sample numbers, not real measurements." in run(*words)[1]


def test_an_unknown_district_is_explained(run):
    code, output, errors = run("district", "Dhaca")
    assert (code, output) == (1, "")
    assert errors.startswith('There is no district "Dhaca". Choose one of: Dhaka, ')


def test_a_folder_that_does_not_exist_is_explained(run, tmp_path):
    code, output, errors = run("pack", tmp_path / "nowhere" / "weather.npz")
    assert (code, output) == (1, "")
    assert "No such file or directory" in errors


def test_packed_and_invented_data_can_be_shown(run, tmp_path):
    assert run("pack", tmp_path / "weather.npz")[0] == 0
    assert run("--data", tmp_path / "weather.npz", "summary")[1] == run("summary")[1]
    assert run("pack", tmp_path / "weather.zip")[0] == 1

    assert run("invent", tmp_path / "other", "--seed", "9")[0] == 0
    code, output, _ = run("--data", tmp_path / "other", "summary")
    assert code == 0
    assert output != run("summary")[1]


def test_readings_are_created_and_added_up(run, tmp_path):
    code, output, _ = run("readings", tmp_path / "big.npy", "--days", "40")
    assert code == 0
    assert "0.1 MB on the disk, 40 days" in output
    assert run("readings", tmp_path / "big.txt")[0] == 1


def test_the_speed_experiment_calculates_the_same_in_every_way(capsys):
    path = Path(__file__).parent.parent / "experiments" / "speed.py"
    spec = importlib.util.spec_from_file_location("speed", path)
    speed = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(speed)

    values = speed.np.array([29.9, 30.0, 35.5])
    assert speed.count_hot_loop(values) == speed.count_hot(values) == 2
    result = speed.np.empty(3)
    assert speed.to_fahrenheit_into(values, result) is result
    assert result == pytest.approx(speed.to_fahrenheit(values))

    speed.main(size=1000)
    assert "float64: 8,000 bytes, float32: 4,000 bytes" in capsys.readouterr().out
