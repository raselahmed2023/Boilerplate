// Puts the API together. Every request passes through this list from top to bottom.
import express, { type Express } from "express";
import helmet from "helmet";

import type { Database } from "./db/client.ts";
import { accountRoutes, requireLogin } from "./features/accounts/accounts.routes.ts";
import { acceptRoutes } from "./features/invitations/invitations.routes.ts";
import { workspaceRoutes } from "./features/workspaces/workspaces.routes.ts";
import { errorHandler, routeNotFound } from "./shared/errors.ts";
import type { Mailer } from "./shared/mailer.ts";

export interface AppParts {
  db: Database;
  mailer: Mailer;
  websiteUrl: string;
  passwordCost?: number;
}

export function createApp({ db, mailer, websiteUrl, passwordCost = 12 }: AppParts): Express {
  const loginOnly = requireLogin(db);
  const app = express();

  app.use(helmet());
  app.use(express.json({ limit: "20kb" }));

  app.use("/api/accounts", accountRoutes(db, loginOnly, passwordCost));
  app.use("/api/invitations", acceptRoutes(db, loginOnly));
  app.use("/api/workspaces", workspaceRoutes({ db, mailer, websiteUrl }, loginOnly));

  app.use(routeNotFound);
  app.use(errorHandler);
  return app;
}
