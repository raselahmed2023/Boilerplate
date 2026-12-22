// Starts the whole API for the tests: a real server on a free port, with a database in memory.
import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";

import { sql } from "drizzle-orm";

import { createApp } from "../src/app.ts";
import { openDatabase } from "../src/db/client.ts";
import type { Mail } from "../src/shared/mailer.ts";

const PASSWORD = "three quiet green rickshaws";

export interface Answer {
  status: number;
  // The tests check the shape themselves.
  body: any;
}

export interface Person {
  id: string;
  email: string;
  token: string;
}

// TEST_DATABASE_URL must name an empty database, because its tables are cleared before each test.
export async function startApi() {
  const { db, migrate, close } = openDatabase(process.env["TEST_DATABASE_URL"] ?? "memory://");
  await migrate();
  const mails: Mail[] = [];
  const app = createApp({
    db,
    mailer: { send: async (mail) => void mails.push(mail) },
    websiteUrl: "http://localhost:3000",
    // Weak on purpose: it makes the tests fast.
    passwordCost: 4,
  });
  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  const address = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api`;

  async function send(who: Person | null, request: string, body?: unknown): Promise<Answer> {
    const [method = "GET", path = "/"] = request.split(" ");
    const response = await fetch(address + path, {
      method,
      headers: { "Content-Type": "application/json", ...(who && { Authorization: `Bearer ${who.token}` }) },
      ...(body !== undefined && { body: JSON.stringify(body) }),
    });
    return { status: response.status, body: response.status === 204 ? null : await response.json() };
  }

  // Sends a request that has to work, and gives back its data.
  async function must(who: Person | null, request: string, body?: unknown): Promise<any> {
    const answer = await send(who, request, body);
    assert.ok(answer.status < 300, `${request}: ${answer.status} ${JSON.stringify(answer.body)}`);
    return answer.body?.data;
  }

  async function join(name: string): Promise<Person> {
    const email = `${name}@example.com`;
    const { id } = await must(null, "POST /accounts/register", { name, email, password: PASSWORD });
    const { token } = await must(null, "POST /accounts/login", { email, password: PASSWORD });
    return { id, email, token };
  }

  const newestToken = () => mails.at(-1)!.text.match(/#token=(\S+)/)![1]!;

  return {
    db,
    mails,
    send,
    must,
    join,
    newestToken,
    // Brings somebody into a workspace the normal way: with an invitation.
    async bring(inviter: Person, workspace: string, name: string, role: "admin" | "member" = "member") {
      const person = await join(name);
      await must(inviter, `POST ${workspace}/invitations`, { email: person.email, role });
      await must(person, "POST /invitations/accept", { token: newestToken() });
      return person;
    },
    async createWorkspace(owner: Person, name: string): Promise<string> {
      const { id } = await must(owner, "POST /workspaces", { name });
      return `/workspaces/${id}`;
    },
    async reset() {
      mails.length = 0;
      await db.execute(sql`TRUNCATE users, sessions, workspaces, members, invitations, projects, tasks RESTART IDENTITY`);
    },
    async close() {
      await new Promise((resolve) => server.close(resolve));
      await close();
    },
  };
}
