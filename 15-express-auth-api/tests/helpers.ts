// Starts the whole API for the tests: a real server on a free port, with a database in memory.
import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";

import { createApp, type AppParts } from "../src/app.ts";
import { openDatabase } from "../src/db/database.ts";
import { migrate } from "../src/db/migrate.ts";
import { createPasswords } from "../src/features/auth/passwords.ts";
import type { Role } from "../src/features/users/users.repository.ts";
import type { Mail } from "../src/shared/mailer.ts";

export const PASSWORD = "three quiet green rickshaws";
export const JWT_SECRET = "only-for-the-tests-0123456789-abcdef";

export interface Answer {
  status: number;
  // The tests check the shape themselves.
  body: any;
  headers: Headers;
  cookie: string;
}

interface Options {
  body?: unknown;
  token?: string;
  cookie?: string;
  origin?: string;
}

// TEST_DATABASE_URL must name an empty database, because its tables are cleared before each test.
export async function startApi() {
  const db = await openDatabase(process.env["TEST_DATABASE_URL"] ?? "memory://");
  await migrate(db);
  const mails: Mail[] = [];

  const start = async (changes: Partial<AppParts> = {}) => {
    const app = createApp({
      db,
      // Weak on purpose: it makes the tests fast.
      passwords: createPasswords(4),
      mailer: { send: async (mail) => void mails.push(mail) },
      jwtSecret: JWT_SECRET,
      allowedOrigin: "http://localhost:3000",
      maxAttempts: 1000,
      ...changes,
    });
    const server = app.listen(0, "127.0.0.1");
    await new Promise((resolve) => server.once("listening", resolve));
    const address = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

    const send = async (route: string, { body, token, cookie, origin }: Options = {}): Promise<Answer> => {
      const [method = "GET", path = "/"] = route.split(" ");
      const headers = new Headers();
      if (body !== undefined) headers.set("Content-Type", "application/json");
      if (token) headers.set("Authorization", `Bearer ${token}`);
      if (cookie) headers.set("Cookie", cookie);
      if (origin) headers.set("Origin", origin);
      const text = typeof body === "string" ? body : JSON.stringify(body);
      const response = await fetch(address + path, { method, headers, ...(body !== undefined && { body: text }) });
      const answer = await response.text();
      return {
        status: response.status,
        body: response.headers.get("Content-Type")?.includes("json") ? JSON.parse(answer) : answer,
        headers: response.headers,
        cookie: response.headers.getSetCookie()[0]?.split(";")[0] ?? "",
      };
    };
    return { send, close: () => new Promise((resolve) => server.close(resolve)) };
  };

  const main = await start();
  const { send } = main;

  const logIn = async (email: string, password = PASSWORD) => {
    const answer = await send("POST /api/auth/login", { body: { email, password } });
    assert.equal(answer.status, 200, JSON.stringify(answer.body));
    return { token: answer.body.data.accessToken as string, cookie: answer.cookie };
  };

  return {
    db,
    mails,
    send,
    start,
    logIn,
    // Creates an account and logs in with it.
    async join(name: string, role: Role = "patient") {
      const email = `${name}@example.com`;
      const answer = await send("POST /api/auth/register", { body: { name, email, password: PASSWORD } });
      assert.equal(answer.status, 201, JSON.stringify(answer.body));
      const id: string = answer.body.data.id;
      await db.query("UPDATE users SET role = $2 WHERE id = $1", [id, role]);
      return { id, email, ...(await logIn(email)) };
    },
    async reset() {
      mails.length = 0;
      await db.run("TRUNCATE users, sessions, password_resets, doctors, appointments RESTART IDENTITY");
    },
    async close() {
      await main.close();
      await db.close();
    },
  };
}

export const fieldsOf = (answer: Answer): string[] => answer.body.error.details.map((problem: any) => problem.field);
