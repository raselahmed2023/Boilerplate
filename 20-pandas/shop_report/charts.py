"""Draws the two pictures of the report."""

from pathlib import Path

import matplotlib.pyplot as plt
import pandas as pd
from matplotlib.dates import DateFormatter
from matplotlib.ticker import StrMethodFormatter

COLORS = ["#257de0", "#f47230", "#00b894"]  # Easy to tell apart, also for colour-blind people


def draw_daily_sales(trend: pd.DataFrame, path: Path) -> None:
    figure, axes = plt.subplots(figsize=(9, 4), layout="constrained")
    axes.bar(trend.index, trend["sales"], width=0.8, color="#9dc8f7", label="One day")
    axes.plot(trend.index, trend["week_average"], linewidth=2, color="#0e3d7e", label="Average of 7 days")
    axes.set_title("Sales of each day", loc="left")
    axes.set_ylabel("Taka")
    axes.xaxis.set_major_formatter(DateFormatter("%d %b"))
    finish(figure, axes, path)


def draw_categories(table: pd.DataFrame, path: Path) -> None:
    """Expects one row for each category and one column for each month."""
    figure, axes = plt.subplots(figsize=(7, 4), layout="constrained")
    table.T.plot.bar(ax=axes, rot=0, width=0.7, color=COLORS, edgecolor="white", linewidth=2)
    axes.set_title("Sales of each category", loc="left")
    axes.set_xlabel("")
    axes.set_ylabel("Taka")
    finish(figure, axes, path)


def finish(figure: plt.Figure, axes: plt.Axes, path: Path) -> None:
    axes.yaxis.set_major_formatter(StrMethodFormatter("{x:,.0f}"))
    axes.grid(axis="y", color="#e4e4e4")
    axes.set_axisbelow(True)
    axes.spines[["top", "right", "left"]].set_visible(False)
    axes.legend(frameon=False, ncols=3, loc="lower right", bbox_to_anchor=(1, 1))
    figure.savefig(path, dpi=150)
    plt.close(figure)  # Otherwise every picture stays in memory
