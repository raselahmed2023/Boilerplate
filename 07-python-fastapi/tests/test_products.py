def ids(response):
    return [product["id"] for product in response.json()["data"]]


def test_products_can_be_searched_and_filtered(client):
    assert ids(client.get("/api/products", params={"search": "RUN"})) == ["table-runner"]
    assert ids(client.get("/api/products", params={"inStock": False})) == ["plant-pot-cover"]
    assert len(ids(client.get("/api/products"))) == 6


def test_an_unknown_product_is_not_found(client):
    response = client.get("/api/products/lamp")
    assert response.status_code == 404
    assert response.json()["error"]["message"] == 'Product "lamp" was not found.'
