// The addresses for accounts, and the guard that asks who sends a request.
import { Router, type Request, type RequestHandler, type Response } from "express";
import { z } from "zod";

import type { Database } from "../../db/client.ts";
import type { User } from "../../db/schema.ts";
import { unauthorized } from "../../shared/app-error.ts";
import { email, parse, text } from "../../shared/request.ts";
import * as accounts from "./accounts.service.ts";

const registerBody = z.strictObject({
  name: text("a name"),
  email,
  // bcrypt reads only the first 72 bytes.
  password: z
    .string("Write a password.")
    .min(12, "Use at least 12 characters.")
    .refine((password) => Buffer.byteLength(password) <= 72, "This password is too long."),
});
const loginBody = z.strictObject({ email, password: z.string("Write a password.").max(200) });

const tokenOf = (req: Request) => req.get("Authorization")?.match(/^Bearer (\S+)$/)?.[1];

export const requireLogin =
  (db: Database): RequestHandler =>
  async (req, res, next) => {
    const token = tokenOf(req);
    const user = token && (await accounts.findByToken(db, token));
    if (!user) throw unauthorized();
    res.locals["user"] = user;
    next();
  };

export function currentUser(res: Response): User {
  const user: User | undefined = res.locals["user"];
  if (!user) throw new Error("Put requireLogin in front of this route.");
  return user;
}

export function accountRoutes(db: Database, loginOnly: RequestHandler, passwordCost: number): Router {
  const router = Router();

  router.post("/register", async (req, res) => {
    res.status(201).json({ data: await accounts.register(db, parse(registerBody, req.body), passwordCost) });
  });

  router.post("/login", async (req, res) => {
    res.json({ data: { token: await accounts.logIn(db, parse(loginBody, req.body)) } });
  });

  router.post("/logout", loginOnly, async (req, res) => {
    await accounts.logOut(db, tokenOf(req)!);
    res.status(204).end();
  });

  router.get("/me", loginOnly, (req, res) => {
    res.json({ data: currentUser(res) });
  });

  return router;
}
