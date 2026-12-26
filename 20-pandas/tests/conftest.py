from pathlib import Path

import matplotlib
import pandas as pd
import pytest

from shop_report.build import prepare_orders

matplotlib.use("Agg")  # Draws into files and never opens a window

DATA = Path(__file__).parent.parent / "data"


@pytest.fixture
def products():
    return pd.DataFrame({
        "code": ["RUG-01", "MUG-01", "JAR-01"],
        "name": ["Floor rug", "Clay mug", "Spice jar"],
        "category": ["Home", "Kitchen", "Kitchen"],
        "price": [2400, 220, 180],
        "cost": [1700, 110, 90],
    })


@pytest.fixture
def areas():
    return pd.DataFrame({"area": ["Dhaka", "Sylhet", "Bandarban"], "division": ["Dhaka", "Sylhet", "Chattogram"], "delivery_charge": [60, 130, 150]})


@pytest.fixture
def raw():
    """Three orders as they come from the website and the phone, all as text."""
    return pd.DataFrame({
        "order_id": ["W-1", "P-2", "W-1 "],
        "ordered_on": ["2026-10-05", "06/10/2026", "2026-10-05"],
        "customer": ["nusrat  JAHAN", "Arif Chowdhury", "nusrat  JAHAN"],
        "area": [" DHAKA", None, " DHAKA"],
        "product_code": ["rug-01 ", "MUG-01", "rug-01 "],
        "quantity": ["2 pcs", "৩", "2 pcs"],
        "unit_price": ["৳2,400", None, "৳2,400"],
        "payment": ["COD", None, "COD"],
        "status": ["Delivered", "delivered", "Delivered"],
    }, dtype="str")


@pytest.fixture
def sales():
    """Five finished orders whose totals are easy to work out by hand."""
    return pd.DataFrame({
        "order_id": ["W-1", "W-2", "W-3", "W-4", "W-5"],
        "ordered_on": pd.to_datetime(["2026-09-01", "2026-09-03", "2026-10-01", "2026-10-01", "2026-10-02"]),
        "customer": ["Nusrat Jahan", "Arif Chowdhury", "Nusrat Jahan", "Joy Tripura", "Nusrat Jahan"],
        "name": ["Floor rug", "Clay mug", "Clay mug", "Floor rug", "Spice jar"],
        "category": ["Home", "Kitchen", "Kitchen", "Home", "Kitchen"],
        "quantity": [1, 2, 3, 2, 1],
        "unit_price": [2400, 220, 220, 2400, 180],
        "cost": [1700, 110, 110, 1700, 90],
        "payment": ["cash", "cash", "wallet", "card", "cash"],
        "status": ["delivered"] * 5,
        "amount": [2400, 440, 660, 4800, 180],
        "profit": [700, 220, 330, 1400, 90],
        "month": ["2026-09", "2026-09", "2026-10", "2026-10", "2026-10"],
    })


@pytest.fixture(scope="session")
def real_orders():
    """The orders in data/, cleaned and joined."""
    return prepare_orders(DATA)
