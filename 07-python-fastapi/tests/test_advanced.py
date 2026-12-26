"""The examples in advanced/, which belong to the advanced lessons."""

import asyncio
import json
import logging
import sqlite3
import tracemalloc
from contextlib import closing
from functools import partial
from uuid import uuid4

import pytest
from fastapi import WebSocketDisconnect
from fastapi.testclient import TestClient
from httpx2 import ASGITransport, AsyncClient

from advanced import background_tasks, csv_report, lifespan, live_status, transactions
from app.main import create_app


def test_one_client_serves_every_request_until_the_server_stops(monkeypatch, caplog):
    clients = []

    def connect_to_the_real_api(**options):
        client = AsyncClient(transport=ASGITransport(create_app()), **options)
        clients.append(client)
        return client

    monkeypatch.setattr(lifespan, "AsyncClient", connect_to_the_real_api)
    caplog.set_level(logging.INFO, logger="uvicorn.error")

    with TestClient(lifespan.app) as screen:
        assert "Ready to ask the order API" in caplog.messages  # Before the first request
        assert screen.get("/prices?search=rug").json() == ["Floor rug: ৳2,400"]
        assert len(screen.get("/prices").json()) == 6
        assert len(clients) == 1
        assert not clients[0].is_closed
    assert clients[0].is_closed


@pytest.fixture
def dues(tmp_path):
    file = tmp_path / "test.db"

    def saved(query):
        with closing(sqlite3.connect(file)) as database:
            return database.execute(query).fetchall()

    transactions.app.dependency_overrides[transactions.database_file] = lambda: file
    with TestClient(transactions.app, raise_server_exceptions=False) as client:
        yield client, saved
    transactions.app.dependency_overrides.clear()


def test_a_payment_is_saved_completely_or_not_at_all(dues):
    client, saved = dues
    paid = client.post("/api/payments", json={"customer": "Karim Uddin", "amount": 200})
    refused = client.post("/api/payments", json={"customer": "Karim Uddin", "amount": 900})

    assert (paid.status_code, paid.json()["due"]) == (201, 250)
    assert refused.status_code == 409
    assert saved("SELECT * FROM payments") == [("Karim Uddin", 200)]


def test_a_failed_commit_reaches_the_customer(dues):
    class FullDisk(sqlite3.Connection):
        def commit(self):
            raise sqlite3.OperationalError("database or disk is full")

    client, saved = dues
    with pytest.MonkeyPatch.context() as patch:
        patch.setattr(transactions.sqlite3, "connect", partial(sqlite3.connect, factory=FullDisk))
        assert client.post("/api/payments", json={"customer": "Karim Uddin", "amount": 200}).status_code == 500
    assert saved("SELECT * FROM payments") == []


def test_the_sms_is_sent_after_the_answer(monkeypatch, new_order):
    events = []

    async def send_sms(phone, text):
        events.append(text)

    async def receive():
        return {"type": "http.request", "body": json.dumps(new_order).encode()}

    async def send(message):
        events.append(message["type"])

    monkeypatch.setattr(background_tasks, "send_sms", send_sms)
    request = {
        "type": "http",
        "method": "POST",
        "path": "/api/orders",
        "query_string": b"",
        "headers": [(b"content-type", b"application/json")],
    }
    asyncio.run(background_tasks.app(request, receive, send))

    assert events == ["http.response.start", "http.response.body", "We have your order. Total: ৳2,080"]


def test_a_failed_sms_appears_only_in_the_log(monkeypatch, caplog, new_order):
    async def no_connection(phone, text):
        raise ConnectionError

    monkeypatch.setattr(background_tasks, "send_sms", no_connection)
    response = TestClient(background_tasks.app).post("/api/orders", json=new_order)

    assert response.status_code == 201
    assert caplog.messages == [f"No SMS was sent for order {response.json()['id']}"]


def test_customers_see_every_change_of_their_own_order(new_order, staff):
    with TestClient(live_status.app) as client:
        mine, other = (client.post("/api/orders", json=new_order).headers["Location"] for _ in range(2))

        with client.websocket_connect(f"{mine}/live") as customer:
            assert customer.receive_json() == {"status": "pending"}
            client.patch(f"{other}/status", json={"status": "cancelled"}, headers=staff)
            client.patch(f"{mine}/status", json={"status": "packed"}, headers=staff)
            assert customer.receive_json() == {"status": "packed"}
            assert len(live_status.watchers) == 1

        assert client.patch(f"{mine}/status", json={"status": "shipped"}, headers=staff).status_code == 200
        assert live_status.watchers == set()


def test_unknown_orders_cannot_be_watched():
    with TestClient(live_status.app) as client, pytest.raises(WebSocketDisconnect) as caught:
        with client.websocket_connect(f"/api/orders/{uuid4()}/live"):
            pass
    assert caught.value.code == 1008


def test_the_report_reads_only_the_rows_it_needs_now():
    rows_read = []

    def sales():
        for sale in csv_report.read_sales(30_000):
            rows_read.append(sale)
            yield sale

    first_part = next(csv_report.csv_parts(sales()))
    assert len(first_part.splitlines()) == 1001  # With the names of the columns
    assert len(rows_read) == 1000


def test_a_large_report_needs_little_memory():
    tracemalloc.start()
    size = sum(len(part) for part in csv_report.csv_parts(csv_report.read_sales(30_000)))
    _, most_memory = tracemalloc.get_traced_memory()
    tracemalloc.stop()

    assert size > 900_000
    assert most_memory < size / 2


def test_staff_can_download_the_report(staff):
    client = TestClient(csv_report.app)
    assert client.get("/api/reports/sales.csv").status_code == 401

    response = client.get("/api/reports/sales.csv?rows=2500", headers=staff)
    assert response.headers["Content-Disposition"] == 'attachment; filename="sales.csv"'
    assert len(response.text.splitlines()) == 2501
    assert response.text.splitlines()[1] == "2026-01-01,Jute tote bag,1,850"
