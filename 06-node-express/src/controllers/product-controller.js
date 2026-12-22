// Reads requests about products and sends the answers.

export function createProductController(productService) {
  return {
    async list(req, res) {
      res.json({ data: await productService.list(res.locals.query) });
    },

    async get(req, res) {
      res.json(await productService.get(req.params.id));
    },
  };
}
