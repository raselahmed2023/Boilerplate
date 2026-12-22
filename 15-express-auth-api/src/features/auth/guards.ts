// Two questions before a protected route runs. Who are you? And may you do this?
import type { RequestHandler, Response } from "express";

import { forbidden, unauthorized } from "../../shared/app-error.ts";
import type { Role } from "../users/users.repository.ts";
import type { AuthService, CurrentLogin } from "./auth.service.ts";

export const requireLogin =
  (auth: AuthService): RequestHandler =>
  async (req, res, next) => {
    const [scheme, token] = (req.get("Authorization") ?? "").split(" ");
    if (scheme !== "Bearer" || !token) throw unauthorized();
    res.locals["login"] = await auth.identify(token);
    next();
  };

// Comes after requireLogin.
export const requireRole =
  (...roles: Role[]): RequestHandler =>
  (req, res, next) => {
    if (!roles.includes(currentLogin(res).user.role)) throw forbidden();
    next();
  };

export function currentLogin(res: Response): CurrentLogin {
  const login: CurrentLogin | undefined = res.locals["login"];
  if (!login) throw new Error("Put requireLogin in front of this route.");
  return login;
}
