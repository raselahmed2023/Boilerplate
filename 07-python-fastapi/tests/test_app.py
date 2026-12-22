import pytest
from pydantic import ValidationError

from app.core.config import Settings
from app.services.dependencies import get_product_service

SHOP = "http://localhost:5173"


def test_broken_json_is_a_bad_request(client):
    response = client.post("/api/orders", content="{oops", headers={"Content-Type": "application/json"})
    assert response.status_code == 400
    assert response.json()["error"]["code"] == "invalid_json"


def test_unknown_addresses_use_the_same_error_shape(client):
    response = client.get("/api/unknown")
    assert response.status_code == 404
    assert response.json() == {"error": {"code": "not_found", "message": "Not Found", "details": []}}


def test_unexpected_errors_reveal_nothing(client):
    async def broken_service():
        raise RuntimeError("password=secret")

    client.app.dependency_overrides[get_product_service] = broken_service
    response = client.get("/api/products")

    assert response.status_code == 500
    assert response.json()["error"]["code"] == "server_error"
    assert "secret" not in response.text


def test_browsers_may_call_the_api_only_from_the_allowed_website(client):
    assert client.get("/health", headers={"Origin": SHOP}).headers["Access-Control-Allow-Origin"] == SHOP
    assert "Access-Control-Allow-Origin" not in client.get("/health", headers={"Origin": "https://example.com"}).headers

    preflight = {"Origin": SHOP, "Access-Control-Request-Method": "PATCH"}
    assert client.options("/api/orders", headers=preflight).status_code == 200


def test_the_documentation_describes_the_api(client):
    api = client.get("/openapi.json").json()

    assert client.get("/docs").status_code == 200
    assert set(api["paths"]["/api/orders"]["post"]["responses"]) == {"201", "400", "404", "409", "422"}
    assert "security" in api["paths"]["/api/orders"]["get"]
    assert "security" not in api["paths"]["/api/orders"]["post"]


def test_a_short_key_is_refused_without_showing_it(monkeypatch):
    monkeypatch.setenv("API_KEY", "too-short")
    with pytest.raises(ValidationError) as caught:
        Settings(_env_file=None)
    assert "too-short" not in str(caught.value)
