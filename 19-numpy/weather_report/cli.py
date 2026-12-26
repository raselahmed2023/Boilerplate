"""The commands you can type."""

import argparse
import sys
from collections.abc import Sequence
from pathlib import Path

import numpy as np

from weather_report import readings, report, storage
from weather_report.models import WeatherError
from weather_report.sample import invent_weather

SAMPLE_DATA = Path(__file__).parent.parent / "data"


def show_summary(args: argparse.Namespace) -> str:
    return report.summary(storage.read_weather(args.data))


def show_district(args: argparse.Namespace) -> str:
    return report.district_report(storage.read_weather(args.data), args.name)


def show_wettest_days(args: argparse.Namespace) -> str:
    return report.wettest_days(storage.read_weather(args.data), args.count)


def pack(args: argparse.Namespace) -> str:
    if args.file.suffix != ".npz":
        raise WeatherError("The name of the file must end with .npz.")
    storage.write_archive(args.file, storage.read_weather(args.data))
    return f"Saved {args.file} ({args.file.stat().st_size:,} bytes)."


def invent(args: argparse.Namespace) -> str:
    storage.write_folder(args.folder, invent_weather(args.year, args.seed))
    return f"Invented a year of weather in {args.folder}. Show it with --data {args.folder}"


def add_up_readings(args: argparse.Namespace) -> str:
    if not args.file.exists():
        if args.file.suffix != ".npy":
            raise WeatherError("The name of the file must end with .npy.")
        readings.invent_readings(args.file, args.days, seed=2025)
    totals = readings.daily_totals(args.file)
    megabytes = args.file.stat().st_size / 1_000_000
    return f"{args.file}: {megabytes:.1f} MB on the disk, {len(totals):,} days, {np.mean(totals):.1f} mm a day.\n{report.NOTE}"


def positive(text: str) -> int:
    number = int(text)
    if number < 1:
        raise argparse.ArgumentTypeError("must be 1 or more")
    return number


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="weather_report", description="Reports about a year of rain and temperature.")
    parser.add_argument("--data", type=Path, default=SAMPLE_DATA, help="a folder with CSV files, or an .npz file")
    commands = parser.add_subparsers(title="commands", required=True)

    command = commands.add_parser("summary", help="show all districts, the wettest first")
    command.set_defaults(run=show_summary)

    command = commands.add_parser("district", help="show the months of one district")
    command.add_argument("name")
    command.set_defaults(run=show_district)

    command = commands.add_parser("wettest", help="show the days with the most rain")
    command.add_argument("--count", type=positive, default=5)
    command.set_defaults(run=show_wettest_days)

    command = commands.add_parser("pack", help="save everything in one small .npz file")
    command.add_argument("file", type=Path)
    command.set_defaults(run=pack)

    command = commands.add_parser("invent", help="invent another year of weather")
    command.add_argument("folder", type=Path)
    command.add_argument("--year", type=int, default=2025)
    command.add_argument("--seed", type=positive, default=1, help="another number gives other weather")
    command.set_defaults(run=invent)

    command = commands.add_parser("readings", help="add up a large file of ten-minute readings")
    command.add_argument("file", type=Path, help="is created if it doesn't exist")
    command.add_argument("--days", type=positive, default=3650)
    command.set_defaults(run=add_up_readings)

    return parser


def main(argv: Sequence[str] | None = None) -> int:
    # Windows may use an older encoding that has no ° sign.
    for stream in (sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):
            stream.reconfigure(encoding="utf-8")

    args = build_parser().parse_args(argv)
    try:
        print(args.run(args))
    except (WeatherError, OSError) as error:  # OSError: for example, there is no such folder
        print(error, file=sys.stderr)
        return 1
    return 0
