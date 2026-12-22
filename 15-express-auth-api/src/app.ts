// Puts the API together. Every request passes through this list from top to bottom.
import cookieParser from "cookie-parser";
import cors from "cors";
import express, { type Express } from "express";
import helmet from "helmet";
import swaggerUi from "swagger-ui-express";

import type { Database } from "./db/database.ts";
import { appointmentRoutes } from "./features/appointments/appointments.routes.ts";
import { createAppointmentService } from "./features/appointments/appointments.service.ts";
import { createAuthController } from "./features/auth/auth.controller.ts";
import { authRoutes } from "./features/auth/auth.routes.ts";
import { createAuthService } from "./features/auth/auth.service.ts";
import { requireLogin } from "./features/auth/guards.ts";
import type { Passwords } from "./features/auth/passwords.ts";
import { createAccessTokens } from "./features/auth/tokens.ts";
import { doctorRoutes } from "./features/doctors/doctors.routes.ts";
import { userRoutes } from "./features/users/users.routes.ts";
import { createOpenApi } from "./openapi.ts";
import type { Mailer } from "./shared/mailer.ts";
import { errorHandler, limitRequests, requestLogger, routeNotFound } from "./shared/middlewares.ts";

// Everything that the app needs from outside. Tests pass a database in memory and a mailer that sends nothing.
export interface AppParts {
  db: Database;
  passwords: Passwords;
  mailer: Mailer;
  jwtSecret: string;
  allowedOrigin: string;
  isProduction?: boolean;
  trustedProxies?: number;
  maxAttempts?: number;
}

export function createApp(parts: AppParts): Express {
  const { db, passwords, mailer, jwtSecret, allowedOrigin } = parts;
  const { isProduction = false, trustedProxies = 0, maxAttempts = 20 } = parts;

  const auth = createAuthService({
    db,
    passwords,
    mailer,
    accessTokens: createAccessTokens(jwtSecret),
    websiteUrl: allowedOrigin,
  });
  const loginOnly = requireLogin(auth);

  const app = express();
  // Behind NGINX, every request seems to come from NGINX. This finds the real address of the visitor.
  app.set("trust proxy", trustedProxies);

  app.use(requestLogger);
  app.use(helmet());
  app.use(cors({ origin: allowedOrigin, credentials: true, exposedHeaders: ["Location", "X-Request-Id"] }));
  app.use(express.json({ limit: "20kb" }));
  app.use(cookieParser());

  // Asks the database too, because the API is useless without it.
  app.get("/health", async (req, res) => {
    await db.query("SELECT 1");
    res.json({ data: { status: "ok" } });
  });

  const openApi = createOpenApi();
  app.get("/api/openapi.json", (req, res) => void res.json(openApi));
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(openApi));

  app.use(
    "/api/auth",
    authRoutes(createAuthController(auth, { isProduction }), {
      loginOnly,
      limitFailures: limitRequests(maxAttempts, { onlyFailed: true }),
      limitAll: limitRequests(maxAttempts, { onlyFailed: false }),
    }),
  );
  app.use("/api/users", userRoutes(db, loginOnly));
  app.use("/api/doctors", doctorRoutes(db, loginOnly));
  app.use("/api/appointments", appointmentRoutes(createAppointmentService(db), loginOnly));

  // These two come last: unknown addresses, then every error.
  app.use(routeNotFound);
  app.use(errorHandler);

  return app;
}
