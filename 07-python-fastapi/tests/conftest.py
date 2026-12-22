"""Shared by all tests."""

import os

# The settings are read as soon as the app is imported, so these come first.
os.environ["API_KEY"] = "a-key-used-only-in-tests"
os.environ["ALLOWED_ORIGIN"] = "http://localhost:5173"

import pytest
from fastapi.testclient import TestClient

from app.main import create_app


@pytest.fixture
def client():
    """Every test gets a new app, so tests can't affect each other."""
    return TestClient(create_app(), raise_server_exceptions=False)


@pytest.fixture
def staff():
    return {"Authorization": "Bearer a-key-used-only-in-tests"}


@pytest.fixture
def new_order():
    return {
        "customer": {"name": "Nusrat Jahan", "phone": "01712345678"},
        "area": "inside-dhaka",
        "items": [{"productId": "tote-bag", "quantity": 2}, {"productId": "coasters", "quantity": 1}],
    }
