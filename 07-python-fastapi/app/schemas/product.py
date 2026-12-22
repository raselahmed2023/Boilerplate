"""What a product looks like in an answer."""

from app.schemas.common import ApiModel


class Product(ApiModel):
    id: str
    name: str
    price: int  # In whole taka
    stock: int


class ProductList(ApiModel):
    data: list[Product]
