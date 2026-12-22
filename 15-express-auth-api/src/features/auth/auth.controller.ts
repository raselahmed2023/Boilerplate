// Translates between HTTP and the auth service: reads the request, calls the service and answers.
import type { CookieOptions, Request, Response } from "express";

import { unauthorized } from "../../shared/app-error.ts";
import { parse } from "../../shared/request.ts";
import * as schemas from "./auth.schemas.ts";
import type { AuthService, Login } from "./auth.service.ts";
import { currentLogin } from "./guards.ts";
import { ACCESS_TOKEN_SECONDS } from "./tokens.ts";

const COOKIE = "refresh_token";

export function createAuthController(auth: AuthService, { isProduction }: { isProduction: boolean }) {
  const cookie: CookieOptions = {
    httpOnly: true, // JavaScript on the page can't read it.
    secure: isProduction, // Only over HTTPS. On your own computer there is none.
    sameSite: "strict", // Other websites can't make the browser send it.
    path: "/api/auth", // Goes only to the routes that need it.
  };

  const sendLogin = (res: Response, { accessToken, refreshToken, expiresAt }: Login) => {
    res.cookie(COOKIE, refreshToken, { ...cookie, expires: expiresAt });
    res.set("Cache-Control", "no-store");
    res.json({ data: { accessToken, expiresInSeconds: ACCESS_TOKEN_SECONDS } });
  };

  return {
    async register(req: Request, res: Response) {
      const user = await auth.register(parse(schemas.registerBody, req.body));
      res.status(201).json({ data: user });
    },

    async login(req: Request, res: Response) {
      sendLogin(res, await auth.login(parse(schemas.loginBody, req.body)));
    },

    async refresh(req: Request, res: Response) {
      const refreshToken: unknown = req.cookies[COOKIE];
      if (typeof refreshToken !== "string") throw unauthorized();
      sendLogin(res, await auth.refresh(refreshToken));
    },

    async logout(req: Request, res: Response) {
      await auth.logout(currentLogin(res));
      res.clearCookie(COOKIE, cookie).status(204).end();
    },

    async changePassword(req: Request, res: Response) {
      await auth.changePassword(currentLogin(res), parse(schemas.changePasswordBody, req.body));
      res.status(204).end();
    },

    async forgotPassword(req: Request, res: Response) {
      const { email } = parse(schemas.forgotPasswordBody, req.body);
      // Answers first and works afterwards, so nobody can tell whether the address has an account.
      res.status(202).json({ data: { message: "If this address has an account, a mail is on its way." } });
      await auth.forgotPassword(email);
    },

    async resetPassword(req: Request, res: Response) {
      await auth.resetPassword(parse(schemas.resetPasswordBody, req.body));
      res.status(204).end();
    },
  };
}
