// Reads requests about orders and sends the answers. The rules are in the service.

export function createOrderController(orderService) {
  return {
    async create(req, res) {
      const order = await orderService.create(res.locals.body);
      res.status(201).location(`/api/orders/${order.id}`).json(order);
    },

    async list(req, res) {
      res.json(await orderService.list(res.locals.query));
    },

    async get(req, res) {
      res.json(await orderService.get(req.params.id));
    },

    async changeStatus(req, res) {
      res.json(await orderService.changeStatus(req.params.id, res.locals.body.status));
    },
  };
}
