// The API's addresses, and what each one answers.
import express, { type ErrorRequestHandler } from "express";

import { listProducts, placeOrder, readOrder, type Database } from "./shop.ts";

export function createApp(db: Database) {
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "10kb" }));

  // Docker asks this address whether the container is healthy.
  app.get("/health", async (_request, response) => {
    await db.query("SELECT 1");
    response.json({ status: "ok" });
  });

  app.get("/api/products", async (_request, response) => {
    response.json(await listProducts(db));
  });

  app.post("/api/orders", async (request, response) => {
    const input = readOrder(request.body);
    if (!input) {
      response.status(400).json({ error: "Send a slug, a quantity from 1 to 20 and a customer." });
      return;
    }
    const order = await placeOrder(db, input);
    if (!order) {
      response.status(409).json({ error: `Not enough stock of "${input.slug}".` });
      return;
    }
    response.status(201).json(order);
  });

  app.use((_request, response) => {
    response.status(404).json({ error: "There is nothing at this address." });
  });

  const onError: ErrorRequestHandler = (error, _request, response, _next) => {
    const status = Number(error.status);
    if (status >= 400 && status < 500) {
      response.status(status).json({ error: "The request could not be read." });
      return;
    }
    console.error(error);
    response.status(500).json({ error: "Something went wrong." });
  };
  app.use(onError);

  return app;
}
