// The addresses under /api/auth.
import { Router, type RequestHandler } from "express";

import type { createAuthController } from "./auth.controller.ts";

interface Guards {
  loginOnly: RequestHandler;
  // Counts wrong passwords and links.
  limitFailures: RequestHandler;
  // Counts every request, because each one creates an account or sends a mail.
  limitAll: RequestHandler;
}

export function authRoutes(
  controller: ReturnType<typeof createAuthController>,
  { loginOnly, limitFailures, limitAll }: Guards,
): Router {
  const router = Router();

  router.post("/register", limitAll, controller.register);
  router.post("/login", limitFailures, controller.login);
  router.post("/refresh", controller.refresh);
  router.post("/logout", loginOnly, controller.logout);
  router.post("/change-password", limitFailures, loginOnly, controller.changePassword);
  router.post("/forgot-password", limitAll, controller.forgotPassword);
  router.post("/reset-password", limitFailures, controller.resetPassword);

  return router;
}
