// Login with another service, such as Google: the authorization code flow with state and PKCE.
import { createHash, randomBytes } from "node:crypto";

import { Router, type Response } from "express";
import { z } from "zod";

import { unauthorized } from "../src/shared/app-error.ts";

export interface Provider {
  authorizeUrl: string;
  tokenUrl: string;
  userInfoUrl: string;
  clientId: string;
  clientSecret: string;
  callbackUrl: string;
}

export interface Person {
  sub: string;
  email?: string | undefined;
  email_verified?: boolean | undefined;
}

const attemptShape = z.object({ state: z.string(), verifier: z.string() });
const tokenShape = z.object({ access_token: z.string() });
const personShape = z.object({ sub: z.string(), email: z.string().optional(), email_verified: z.boolean().optional() });

const createRandom = () => randomBytes(32).toString("base64url");
export const toChallenge = (verifier: string) => createHash("sha256").update(verifier).digest("base64url");

// Step 1: our website sends the browser to this address, where the person logs in.
export function startLogin(provider: Provider) {
  const attempt = { state: createRandom(), verifier: createRandom() };
  const query = new URLSearchParams({
    response_type: "code",
    client_id: provider.clientId,
    redirect_uri: provider.callbackUrl,
    scope: "openid email",
    state: attempt.state,
    code_challenge: toChallenge(attempt.verifier),
    code_challenge_method: "S256",
  });
  return { url: `${provider.authorizeUrl}?${query}`, attempt };
}

// Step 2: the browser comes back with a code. Our server exchanges it, without the browser seeing the token.
export async function finishLogin(provider: Provider, verifier: string, code: string): Promise<Person> {
  const answer = await fetch(provider.tokenUrl, {
    method: "POST",
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: provider.callbackUrl,
      client_id: provider.clientId,
      client_secret: provider.clientSecret,
      code_verifier: verifier,
    }),
  });
  if (!answer.ok) throw unauthorized("The login did not work. Please try again.");

  const { access_token: token } = tokenShape.parse(await answer.json());
  const person = await fetch(provider.userInfoUrl, { headers: { Authorization: `Bearer ${token}` } });
  if (!person.ok) throw unauthorized("The login did not work. Please try again.");
  return personShape.parse(await person.json());
}

// `onLogin` finds or creates our own user by `sub`, and then starts a session as after a password.
export function oauthRoutes(provider: Provider, onLogin: (person: Person, res: Response) => Promise<void>): Router {
  const router = Router();
  // "lax" and not "strict", because the browser comes back from another website.
  const cookie = { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 10 * 60 * 1000 } as const;

  router.get("/start", (req, res) => {
    const { url, attempt } = startLogin(provider);
    res.cookie("login_attempt", attempt, cookie).redirect(url);
  });

  router.get("/callback", async (req, res) => {
    res.clearCookie("login_attempt", cookie);
    const attempt = attemptShape.safeParse(req.cookies["login_attempt"]).data;
    const { state, code } = req.query;
    // Otherwise somebody could send you a link that logs you in to their account.
    if (!attempt || state !== attempt.state || typeof code !== "string") {
      throw unauthorized("This login was not started here.");
    }
    await onLogin(await finishLogin(provider, attempt.verifier, code), res);
  });

  return router;
}
