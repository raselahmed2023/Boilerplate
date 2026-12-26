"""Proves what the lesson about Copy-on-Write says, with the pandas you have."""

import numpy as np
import pytest
from pandas.errors import ChainedAssignmentError


def test_a_part_is_independent(sales):
    october = sales[sales["month"] == "2026-10"]
    october["amount"] = 0
    assert sales["amount"].sum() == 8480


def test_a_column_is_independent(sales):
    amounts = sales["amount"]
    amounts.iloc[0] = 0
    assert sales.loc[0, "amount"] == 2400


def test_memory_is_shared_until_somebody_writes(sales):
    renamed = sales.rename(columns={"amount": "taka"})
    assert np.shares_memory(renamed["taka"], sales["amount"])

    renamed.loc[0, "taka"] = 0
    assert not np.shares_memory(renamed["taka"], sales["amount"])
    assert sales.loc[0, "amount"] == 2400


def test_two_steps_change_nothing_and_one_step_does(sales):
    with pytest.warns(ChainedAssignmentError):
        sales["amount"][0] = 0
    assert sales.loc[0, "amount"] == 2400

    sales.loc[0, "amount"] = 0
    assert sales.loc[0, "amount"] == 0


def test_the_numpy_array_is_read_only(sales):
    with pytest.raises(ValueError, match="read-only"):
        sales["amount"].to_numpy()[0] = 0
