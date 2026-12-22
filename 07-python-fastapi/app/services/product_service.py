"""The products and their stock."""

from collections.abc import Iterable

from app.core.errors import ConflictError, NotFoundError
from app.schemas.order import NewOrderItem, OrderLine
from app.schemas.product import Product

PRODUCTS = [
    Product(id="tote-bag", name="Jute tote bag", price=850, stock=24),
    Product(id="storage-basket", name="Storage basket", price=650, stock=12),
    Product(id="coasters", name="Set of six coasters", price=320, stock=40),
    Product(id="table-runner", name="Table runner", price=480, stock=9),
    Product(id="floor-rug", name="Floor rug", price=2400, stock=3),
    Product(id="plant-pot-cover", name="Plant pot cover", price=380, stock=0),
]


class ProductService:
    """The methods are async so that a database can replace the dict later."""

    def __init__(self, products: Iterable[Product]) -> None:
        self._products = {product.id: product.model_copy() for product in products}

    async def list_products(self, search: str = "", in_stock: bool | None = None) -> list[Product]:
        return [
            product
            for product in self._products.values()
            if search.lower() in product.name.lower()
            and (in_stock is None or (product.stock > 0) == in_stock)
        ]

    async def get(self, product_id: str) -> Product:
        return self._find(product_id)

    async def take_from_stock(self, items: Iterable[NewOrderItem]) -> list[OrderLine]:
        """Takes every item or none of them.

        There is no await between checking and reducing the stock, so two
        orders can't both get the last item.
        """
        lines = [(self._find(item.product_id), item.quantity) for item in items]
        for product, quantity in lines:
            if product.stock < quantity:
                raise ConflictError(f'Only {product.stock} of "{product.name}" left in stock.')
        for product, quantity in lines:
            product.stock -= quantity

        return [
            OrderLine(
                product_id=product.id,
                name=product.name,
                unit_price=product.price,
                quantity=quantity,
                line_total=product.price * quantity,
            )
            for product, quantity in lines
        ]

    async def return_to_stock(self, items: Iterable[OrderLine]) -> None:
        for item in items:
            self._find(item.product_id).stock += item.quantity

    def _find(self, product_id: str) -> Product:
        try:
            return self._products[product_id]
        except KeyError:
            raise NotFoundError(f'Product "{product_id}" was not found.') from None
