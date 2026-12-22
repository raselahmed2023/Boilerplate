// The rules for accounts and logins. Knows nothing about HTTP, cookies or SQL.
import { z } from "zod";

import type { Database } from "../../db/database.ts";
import { AppError, conflict, forbidden, unauthorized } from "../../shared/app-error.ts";
import type { Mailer } from "../../shared/mailer.ts";
import * as users from "../users/users.repository.ts";
import type { User } from "../users/users.repository.ts";
import type { Passwords } from "./passwords.ts";
import * as sessions from "./sessions.repository.ts";
import type { Session } from "./sessions.repository.ts";
import { createSecret, hashSecret, type AccessTokens } from "./tokens.ts";

export interface Login {
  accessToken: string;
  refreshToken: string;
  expiresAt: Date;
}

export interface CurrentLogin {
  user: User;
  sessionId: string;
}

interface Dependencies {
  db: Database;
  passwords: Passwords;
  accessTokens: AccessTokens;
  mailer: Mailer;
  websiteUrl: string;
}

export type AuthService = ReturnType<typeof createAuthService>;

export function createAuthService({ db, passwords, accessTokens, mailer, websiteUrl }: Dependencies) {
  // The refresh token names its session, so that an old token can still be recognised.
  const toLogin = (session: Session, secret: string): Login => ({
    accessToken: accessTokens.create(session.user_id, session.id),
    refreshToken: `${session.id}.${secret}`,
    expiresAt: session.expires_at,
  });

  return {
    async register(input: { name: string; email: string; password: string }): Promise<User> {
      const passwordHash = await passwords.hash(input.password);
      const user = await users.add(db, { name: input.name, email: input.email, passwordHash });
      if (!user) throw conflict("email_taken", "There is already an account with this email address.");
      return user;
    },

    async login({ email, password }: { email: string; password: string }): Promise<Login> {
      const found = await users.findForLogin(db, { email });
      const isRight = await passwords.matches(password, found?.passwordHash);

      // One answer for both mistakes. Otherwise anybody could find out who has an account.
      if (!found || !isRight || found.user.status === "deleted") {
        throw unauthorized("The email address or the password is wrong.");
      }
      if (found.user.status === "blocked") throw forbidden("This account is blocked. Please call the clinic.");

      const secret = createSecret();
      return toLogin(await sessions.start(db, found.user.id, hashSecret(secret)), secret);
    },

    async refresh(refreshToken: string): Promise<Login> {
      const [sessionId = "", oldSecret = ""] = refreshToken.split(".");
      if (!z.uuid().safeParse(sessionId).success) throw unauthorized();

      const newSecret = createSecret();
      const session = await sessions.rotate(db, sessionId, hashSecret(oldSecret), hashSecret(newSecret));
      if (!session) {
        // This token was used before, so there are two copies of it. One may be stolen: end the session for both.
        await sessions.revoke(db, sessionId);
        throw unauthorized();
      }
      return toLogin(session, newSecret);
    },

    // Finds out who sent a request. Asks the database each time, so blocking and logging out work at once.
    async identify(accessToken: string): Promise<CurrentLogin> {
      const token = accessTokens.read(accessToken);
      const user = token && (await users.findBySession(db, token.sessionId, token.userId));
      if (!user) throw unauthorized();
      return { user, sessionId: token.sessionId };
    },

    logout: ({ sessionId }: CurrentLogin): Promise<void> => sessions.revoke(db, sessionId),

    async changePassword(login: CurrentLogin, input: { currentPassword: string; newPassword: string }): Promise<void> {
      const found = await users.findForLogin(db, { id: login.user.id });
      if (!(await passwords.matches(input.currentPassword, found?.passwordHash))) {
        throw forbidden("The current password is wrong.");
      }
      const passwordHash = await passwords.hash(input.newPassword);
      await db.transaction(async (tx) => {
        await users.setPassword(tx, login.user.id, passwordHash);
        // Logs out every other device, in case somebody else knew the old password.
        await sessions.revokeAll(tx, login.user.id, login.sessionId);
      });
    },

    async forgotPassword(email: string): Promise<void> {
      const found = await users.findForLogin(db, { email });
      if (found?.user.status !== "active") return;

      const secret = createSecret();
      await sessions.addPasswordReset(db, found.user.id, hashSecret(secret));
      await mailer.send({
        to: email,
        subject: "Choose a new password",
        text: `Open this link within 30 minutes:\n${websiteUrl}/reset-password#token=${secret}\n\nIf you didn't ask for it, ignore this mail.`,
      });
    },

    async resetPassword(input: { token: string; newPassword: string }): Promise<void> {
      const passwordHash = await passwords.hash(input.newPassword);
      await db.transaction(async (tx) => {
        const userId = await sessions.usePasswordReset(tx, hashSecret(input.token));
        if (!userId) throw new AppError(400, "invalid_link", "This link has expired or was used already.");
        await users.setPassword(tx, userId, passwordHash);
        await sessions.revokeAll(tx, userId);
      });
    },
  };
}
