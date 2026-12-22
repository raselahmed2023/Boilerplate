// Connects the addresses under /api/orders to the code that answers them.
import { Router } from "express";
import { validate } from "../middlewares/validate.js";
import { checkNewOrder, checkOrderQuery, checkStatusChange } from "../utils/validators.js";

export function orderRoutes(controller, staffOnly) {
  const router = Router();

  // Anyone can place an order.
  router.post("/", validate("body", checkNewOrder), controller.create);

  // Orders contain names and phone numbers, so only staff can see them.
  router.use(staffOnly);
  router.get("/", validate("query", checkOrderQuery), controller.list);
  router.get("/:id", controller.get);
  router.patch("/:id/status", validate("body", checkStatusChange), controller.changeStatus);

  return router;
}
