"""The order API, which also shows customers every change of their order at once.

uvicorn needs one more package for WebSockets: python -m pip install websockets
Then run: uvicorn advanced.live_status:app --port 4000
"""

from contextlib import suppress
from uuid import UUID

from fastapi import WebSocket, WebSocketDisconnect, WebSocketException, status

from app.core.errors import NotFoundError
from app.main import create_app
from app.schemas.order import Order, OrderStatus
from app.services.order_service import OrderService

# Who is watching which order. Every server process has a set of its own.
watchers: set[tuple[UUID, WebSocket]] = set()


class LiveOrders(OrderService):
    """Follows the usual rules and also tells everyone who is watching."""

    async def change_status(self, order_id: UUID, status: OrderStatus) -> Order:
        order = await super().change_status(order_id, status)
        for watched_id, socket in tuple(watchers):
            if watched_id == order_id:
                with suppress(WebSocketDisconnect, RuntimeError):  # This customer has just left
                    await socket.send_json({"status": status})
        return order


app = create_app()
app.state.orders = LiveOrders(app.state.products)


@app.websocket("/api/orders/{order_id}/live")
async def follow_order(socket: WebSocket, order_id: UUID) -> None:
    try:
        order = await app.state.orders.get(order_id)
    except NotFoundError:
        raise WebSocketException(status.WS_1008_POLICY_VIOLATION) from None

    await socket.accept()
    watchers.add((order_id, socket))
    try:
        await socket.send_json({"status": order.status})
        while True:
            await socket.receive_text()  # Waits until the customer leaves
    except WebSocketDisconnect:
        pass
    finally:
        watchers.discard((order_id, socket))
