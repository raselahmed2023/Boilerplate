// Connects the addresses under /api/products to the code that answers them.
import { Router } from "express";
import { validate } from "../middlewares/validate.js";
import { checkProductQuery } from "../utils/validators.js";

export function productRoutes(controller) {
  const router = Router();

  router.get("/", validate("query", checkProductQuery), controller.list);
  router.get("/:id", controller.get);

  return router;
}
