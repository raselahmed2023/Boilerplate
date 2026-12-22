// The two kinds of tokens: a short-lived JWT for each request, and random secrets for everything else.
import { createHash, randomBytes } from "node:crypto";

import jwt from "jsonwebtoken";

export const ACCESS_TOKEN_SECONDS = 15 * 60;
const ISSUER = "clinic-api";

export interface AccessTokens {
  create(userId: string, sessionId: string): string;
  read(token: string): { userId: string; sessionId: string } | null;
}

export function createAccessTokens(secret: string): AccessTokens {
  return {
    create: (userId, sessionId) =>
      jwt.sign({ sid: sessionId }, secret, {
        algorithm: "HS256",
        subject: userId,
        issuer: ISSUER,
        expiresIn: ACCESS_TOKEN_SECONDS,
      }),
    read: (token) => {
      try {
        // Naming the algorithm matters: the token itself must not choose how it is checked.
        const payload = jwt.verify(token, secret, { algorithms: ["HS256"], issuer: ISSUER });
        if (typeof payload === "string" || !payload.sub || typeof payload["sid"] !== "string") return null;
        return { userId: payload.sub, sessionId: payload["sid"] };
      } catch {
        return null; // Expired, changed or signed by someone else
      }
    },
  };
}

// 256 random bits. Nobody can guess them, so a fast hash is enough to store them safely.
export const createSecret = () => randomBytes(32).toString("base64url");
export const hashSecret = (secret: string) => createHash("sha256").update(secret).digest("hex");
