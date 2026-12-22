"""The rules for orders."""

from datetime import UTC, datetime
from uuid import UUID, uuid4

from app.core.errors import ConflictError, NotFoundError
from app.schemas.order import Area, NewOrder, Order, OrderPage, OrderStatus, Pagination
from app.services.product_service import ProductService

DELIVERY_CHARGES = {Area.INSIDE_DHAKA: 60, Area.OUTSIDE_DHAKA: 120}

NEXT_STATUSES = {
    OrderStatus.PENDING: {OrderStatus.PACKED, OrderStatus.CANCELLED},
    OrderStatus.PACKED: {OrderStatus.SHIPPED, OrderStatus.CANCELLED},
    OrderStatus.SHIPPED: {OrderStatus.DELIVERED},
    OrderStatus.DELIVERED: set(),
    OrderStatus.CANCELLED: set(),
}


class OrderService:
    def __init__(self, products: ProductService) -> None:
        self._products = products
        self._orders: dict[UUID, Order] = {}

    async def create(self, new_order: NewOrder) -> Order:
        # The prices come from our own data, never from the client.
        lines = await self._products.take_from_stock(new_order.items)
        subtotal = sum(line.line_total for line in lines)
        delivery_charge = DELIVERY_CHARGES[new_order.area]

        order = Order(
            id=uuid4(),
            status=OrderStatus.PENDING,
            customer=new_order.customer,
            area=new_order.area,
            items=lines,
            subtotal=subtotal,
            delivery_charge=delivery_charge,
            total=subtotal + delivery_charge,
            created_at=datetime.now(UTC),
        )
        self._orders[order.id] = order
        return order

    async def list_orders(self, status: OrderStatus | None, page: int, limit: int) -> OrderPage:
        matching = [
            order
            for order in reversed(self._orders.values())  # Newest first
            if status is None or order.status == status
        ]
        start = (page - 1) * limit
        return OrderPage(
            data=matching[start : start + limit],
            pagination=Pagination(page=page, limit=limit, total=len(matching)),
        )

    async def get(self, order_id: UUID) -> Order:
        try:
            return self._orders[order_id]
        except KeyError:
            raise NotFoundError(f'Order "{order_id}" was not found.') from None

    async def change_status(self, order_id: UUID, status: OrderStatus) -> Order:
        order = await self.get(order_id)
        if status not in NEXT_STATUSES[order.status]:
            raise ConflictError(f'An order can\'t go from "{order.status}" to "{status}".')
        order.status = status
        if status is OrderStatus.CANCELLED:
            await self._products.return_to_stock(order.items)
        return order
