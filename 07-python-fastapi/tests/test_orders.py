import asyncio

import pytest

from app.core.errors import ConflictError
from app.schemas.order import NewOrder
from app.services.order_service import OrderService
from app.services.product_service import PRODUCTS, ProductService


def stock_of(client, product_id):
    return client.get(f"/api/products/{product_id}").json()["stock"]


def test_an_order_uses_the_shops_own_prices(client, new_order):
    new_order["items"][0]["unitPrice"] = 1
    response = client.post("/api/orders", json=new_order | {"total": 1})
    order = response.json()

    assert response.status_code == 201
    assert response.headers["Location"] == f"/api/orders/{order['id']}"
    assert (order["subtotal"], order["deliveryCharge"], order["total"]) == (2020, 60, 2080)
    assert stock_of(client, "tote-bag") == 22


def test_an_order_that_cannot_be_filled_takes_nothing(client, new_order):
    new_order["items"] = [{"productId": "tote-bag", "quantity": 1}, {"productId": "floor-rug", "quantity": 4}]
    response = client.post("/api/orders", json=new_order)

    assert response.status_code == 409
    assert response.json()["error"]["message"] == 'Only 3 of "Floor rug" left in stock.'
    assert stock_of(client, "tote-bag") == 24


def test_two_orders_cannot_both_get_the_last_items(new_order):
    async def place_three():
        orders = OrderService(ProductService(PRODUCTS))
        order = NewOrder.model_validate(new_order | {"items": [{"productId": "floor-rug", "quantity": 2}]})
        return await asyncio.gather(*(orders.create(order) for _ in range(3)), return_exceptions=True)

    results = asyncio.run(place_three())
    assert [isinstance(result, ConflictError) for result in results] == [False, True, True]


def test_validation_names_every_wrong_field(client):
    response = client.post(
        "/api/orders",
        json={
            "customer": {"name": " N ", "phone": "12345"},
            "area": "moon",
            "items": [{"productId": "tote-bag", "quantity": 0}],
        },
    )
    fields = [detail["field"] for detail in response.json()["error"]["details"]]

    assert response.status_code == 422
    assert fields == ["customer.name", "customer.phone", "area", "items.0.quantity"]


@pytest.mark.parametrize(
    "change",
    [
        {"customer": None},
        {"customer": {"name": "Nusrat Jahan", "phone": ["01712345678"]}},
        {"area": ["inside-dhaka"]},
        {"items": []},
        {"items": [{"productId": "tote-bag", "quantity": "2"}]},
        {"items": [{"productId": "tote-bag", "quantity": 1}] * 2},
    ],
)
def test_wrong_values_are_rejected(client, new_order, change):
    assert client.post("/api/orders", json=new_order | change).status_code == 422


def test_only_staff_can_read_orders(client, new_order, staff):
    address = client.post("/api/orders", json=new_order).headers["Location"]

    refused = client.get(address)
    assert refused.status_code == 401
    assert refused.headers["WWW-Authenticate"] == "Bearer"
    assert client.get("/api/orders", headers={"Authorization": "Bearer wrong"}).status_code == 401
    assert client.get(address, headers=staff).json()["total"] == 2080


def test_orders_come_newest_first_one_page_at_a_time(client, new_order, staff):
    order_ids = [client.post("/api/orders", json=new_order).json()["id"] for _ in range(3)]
    page = client.get("/api/orders?status=pending&page=2&limit=2", headers=staff).json()

    assert [order["id"] for order in page["data"]] == [order_ids[0]]
    assert page["pagination"] == {"page": 2, "limit": 2, "total": 3}
    assert client.get("/api/orders?limit=500", headers=staff).status_code == 422


def test_cancelling_returns_the_items(client, new_order, staff):
    address = client.post("/api/orders", json=new_order).headers["Location"]

    def change(status):
        return client.patch(f"{address}/status", json={"status": status}, headers=staff)

    assert change("packed").json()["status"] == "packed"
    assert change("cancelled").status_code == 200
    assert stock_of(client, "tote-bag") == 24
    assert change("shipped").status_code == 409
    assert change("lost").status_code == 422
