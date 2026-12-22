// Puts the API together. Every request passes through this list from top to bottom.
import cors from "cors";
import express from "express";
import { createOrderController } from "./controllers/order-controller.js";
import { createProductController } from "./controllers/product-controller.js";
import { errorHandler } from "./middlewares/error-handler.js";
import { routeNotFound } from "./middlewares/not-found.js";
import { requestLogger } from "./middlewares/request-logger.js";
import { requireApiKey } from "./middlewares/require-api-key.js";
import { orderRoutes } from "./routes/order-routes.js";
import { productRoutes } from "./routes/product-routes.js";
import { OrderService } from "./services/order-service.js";
import { ProductService } from "./services/product-service.js";

// Builds the app without starting it, so tests can create their own copy.
export function createApp({ config, products, log = true }) {
  const productService = new ProductService(products);
  const orderService = new OrderService(productService);

  const app = express();
  app.disable("x-powered-by");

  // Middleware runs from top to bottom.
  if (log) app.use(requestLogger);
  app.use(cors({ origin: config.allowedOrigin, exposedHeaders: ["Location"] }));
  app.use(express.json({ limit: "20kb" }));

  app.get("/health", (req, res) => res.json({ status: "ok" }));
  app.use("/api/products", productRoutes(createProductController(productService)));
  app.use("/api/orders", orderRoutes(createOrderController(orderService), requireApiKey(config.apiKey)));

  // These two come last: unknown addresses, then every error.
  app.use(routeNotFound);
  app.use(errorHandler);

  return app;
}
