// Accounts, logins and everything that somebody could try in order to break in.
import assert from "node:assert/strict";
import { after, beforeEach, test } from "node:test";

import jwt from "jsonwebtoken";

import type { Passwords } from "../src/features/auth/passwords.ts";
import { fieldsOf, JWT_SECRET, PASSWORD, startApi, type Answer } from "./helpers.ts";

const api = await startApi();
const { send, logIn, join, mails, db } = api;
beforeEach(api.reset);
after(api.close);

const me = async (token: string) => (await send("GET /api/users/me", { token })).status;
const refresh = (cookie: string) => send("POST /api/auth/refresh", { cookie });
const withoutId = ({ status, body }: Answer) => ({ status, ...body.error, requestId: null });

test("a new patient registers, logs in and sees the account, but never the password", async () => {
  const body = { name: " Nusrat Jahan ", email: " Nusrat@Example.com ", password: PASSWORD };
  const registered = await send("POST /api/auth/register", { body });
  assert.equal(registered.status, 201);
  assert.deepEqual(Object.keys(registered.body.data).sort(), ["email", "id", "name", "role", "status"]);
  assert.equal(registered.body.data.name, "Nusrat Jahan");
  assert.equal(registered.body.data.role, "patient");

  const { token } = await logIn("nusrat@example.com");
  const account = await send("GET /api/users/me", { token });
  assert.deepEqual(account.body.data, registered.body.data);
  const [row] = await db.query<{ password_hash: string }>("SELECT password_hash FROM users");
  assert.match(row!.password_hash, /^\$2b\$/);
});

test("wrong values are refused, each with its field", async () => {
  const answer = await send("POST /api/auth/register", { body: { name: "N", email: "nobody", password: "short", role: "admin" } });
  assert.equal(answer.status, 422);
  assert.deepEqual(fieldsOf(answer).sort(), ["email", "name", "password", "role"]);
});

test("a password longer than bcrypt can read is refused, counted in bytes", async () => {
  const tryPassword = async (password: string, i: number) =>
    (await send("POST /api/auth/register", { body: { name: "Mim", email: `mim${i}@example.com`, password } })).status;
  assert.deepEqual(await Promise.all(["a".repeat(72), "a".repeat(73), "ক".repeat(24), "ক".repeat(25)].map(tryPassword)), [201, 422, 201, 422]);
});

test("an email address belongs to one account, even if two people register at once", async () => {
  const register = (email: string) => send("POST /api/auth/register", { body: { name: "Mim Akter", email, password: PASSWORD } });
  const answers = await Promise.all([register("mim@example.com"), register("MIM@example.com"), register("mim@example.com")]);
  assert.deepEqual(answers.map(({ status }) => status).sort(), [201, 409, 409]);
});

test("a wrong password and an unknown address get the same answer after the same work", async () => {
  await join("nusrat");
  const compared: (string | undefined)[] = [];
  const passwords: Passwords = { hash: async () => "", matches: async (_, hash) => (compared.push(hash), false) };
  const other = await api.start({ passwords });
  const wrong = await other.send("POST /api/auth/login", { body: { email: "nusrat@example.com", password: "wrong" } });
  const unknown = await other.send("POST /api/auth/login", { body: { email: "nobody@example.com", password: "wrong" } });
  await other.close();

  assert.equal(wrong.status, 401);
  assert.deepEqual(withoutId(wrong), withoutId(unknown));
  assert.equal(compared.length, 2);
  assert.equal(compared[1], undefined);
});

test("a token that is changed, unsigned, expired or made by someone else is refused", async () => {
  const { id, token } = await join("nusrat");
  const { sid } = jwt.decode(token) as { sid: string };
  const make = (secret: string, options: jwt.SignOptions) => jwt.sign({ sid }, secret, { subject: id, issuer: "clinic-api", expiresIn: 60, ...options });
  const [head, , signature] = token.split(".");
  const payload = Buffer.from(JSON.stringify({ sid, sub: id, role: "admin" })).toString("base64url");

  assert.equal(await me(make(JWT_SECRET, {})), 200);
  const forged = {
    changed: `${head}.${payload}.${signature}`,
    unsigned: make("", { algorithm: "none" }),
    expired: make(JWT_SECRET, { expiresIn: -1 }),
    "other secret": make("x".repeat(40), {}),
    "other algorithm": make(JWT_SECRET, { algorithm: "HS512" }),
    "other issuer": make(JWT_SECRET, { issuer: "somebody" }),
    "not a token": "abc",
  };
  for (const [name, value] of Object.entries(forged)) assert.equal(await me(value), 401, name);
  assert.equal((await send("GET /api/users/me")).status, 401);
  assert.equal((await send("GET /api/users/me")).headers.get("WWW-Authenticate"), "Bearer");
});

test("the refresh token lives in a cookie that scripts and other websites can't use", async () => {
  await join("nusrat");
  const body = { email: "nusrat@example.com", password: PASSWORD };
  const secure = await api.start({ isProduction: true });
  const answer = await secure.send("POST /api/auth/login", { body });
  await secure.close();
  const cookie = answer.headers.getSetCookie()[0]!;
  for (const part of ["HttpOnly", "Secure", "SameSite=Strict", "Path=/api/auth"]) assert.ok(cookie.includes(part), part);
  assert.equal(JSON.stringify(answer.body).includes(cookie.split("=")[1]!.split(";")[0]!), false);
  assert.equal(answer.headers.get("Cache-Control"), "no-store");
});

test("each refresh token works once, and using a copy ends the session", async () => {
  const { cookie: first } = await join("nusrat");
  const second = await refresh(first);
  assert.equal(second.status, 200);
  assert.notEqual(second.cookie, first);
  const third = await refresh(second.cookie);
  assert.equal(third.status, 200);

  assert.equal((await refresh(first)).status, 401); // Someone uses an old copy,
  assert.equal((await refresh(third.cookie)).status, 401); // so nobody can go on.
  assert.equal(await me(third.body.data.accessToken), 401);
  assert.ok(await logIn("nusrat@example.com"));
});

test("a refresh token that was made up or has expired is refused", async () => {
  const { cookie, token } = await join("nusrat");
  for (const value of ["", "refresh_token=abc", "refresh_token=.", `refresh_token=${crypto.randomUUID()}.abc`]) {
    assert.equal((await refresh(value)).status, 401, value);
  }
  await db.query("UPDATE sessions SET expires_at = now() - interval '1 second'");
  assert.equal(await me(token), 401);
  assert.equal((await refresh(cookie)).status, 401);
});

test("logging out works at once, and only on this device", async () => {
  const phone = await join("nusrat");
  const laptop = await logIn("nusrat@example.com");
  assert.equal((await send("POST /api/auth/logout", { token: phone.token })).status, 204);
  assert.equal(await me(phone.token), 401);
  assert.equal((await refresh(phone.cookie)).status, 401);
  assert.equal(await me(laptop.token), 200);
});

test("a changed password logs out the other devices", async () => {
  const phone = await join("nusrat");
  const laptop = await logIn("nusrat@example.com");
  const change = (currentPassword: string) =>
    send("POST /api/auth/change-password", { token: phone.token, body: { currentPassword, newPassword: "a much better password" } });

  assert.equal((await change("wrong")).status, 403);
  assert.equal(await me(laptop.token), 200);
  assert.equal((await change(PASSWORD)).status, 204);
  assert.deepEqual([await me(phone.token), await me(laptop.token)], [200, 401]);
  assert.equal((await send("POST /api/auth/login", { body: { email: phone.email, password: PASSWORD } })).status, 401);
  assert.ok(await logIn(phone.email, "a much better password"));
});

test("a forgotten password: one link, one use, and every device is logged out", async () => {
  const { email, token } = await join("nusrat");
  const ask = (address: string) => send("POST /api/auth/forgot-password", { body: { email: address } });
  const reset = (link: string) => send("POST /api/auth/reset-password", { body: { token: link, newPassword: "a much better password" } });
  const linkIn = async (count: number) => {
    // The mail goes out after the answer.
    for (let i = 0; i < 100 && mails.length < count; i++) await new Promise((resolve) => setTimeout(resolve, 10));
    assert.equal(mails.length, count);
    return mails.at(-1)!.text.match(/#token=(\S+)/)![1]!;
  };

  const [known, unknown] = [await ask(email), await ask("nobody@example.com")];
  assert.deepEqual([known.status, known.body], [unknown.status, unknown.body]);
  const old = await linkIn(1);
  await ask(email);
  const link = await linkIn(2);
  assert.equal(mails.every(({ to }) => to === email), true);

  assert.equal((await reset(old)).status, 400);
  assert.equal(await me(token), 200);
  assert.equal((await reset(link)).status, 204);
  assert.equal((await reset(link)).status, 400);
  assert.equal(await me(token), 401);
  assert.ok(await logIn(email, "a much better password"));

  await ask(email);
  const late = await linkIn(3);
  await db.query("UPDATE password_resets SET expires_at = now() - interval '1 second'");
  assert.equal((await reset(late)).status, 400);
});

test("the database holds no token that a thief could use", async () => {
  const { cookie, email } = await join("nusrat");
  await send("POST /api/auth/forgot-password", { body: { email } });
  for (let i = 0; i < 100 && mails.length < 1; i++) await new Promise((resolve) => setTimeout(resolve, 10));
  const stored = JSON.stringify([await db.query("SELECT * FROM sessions"), await db.query("SELECT * FROM password_resets")]);
  assert.equal(stored.includes(cookie.split(".")[1]!), false);
  assert.equal(stored.includes(mails[0]!.text.match(/#token=(\S+)/)![1]!), false);
});

test("guessing passwords is stopped, but a normal login doesn't count", async () => {
  await join("nusrat");
  const strict = await api.start({ maxAttempts: 3 });
  const login = async (password: string) =>
    (await strict.send("POST /api/auth/login", { body: { email: "nusrat@example.com", password } })).status;
  const forgot = async () => (await strict.send("POST /api/auth/forgot-password", { body: { email: "x@example.com" } })).status;

  const right = [await login(PASSWORD), await login(PASSWORD), await login(PASSWORD), await login(PASSWORD)];
  const guesses = [await login("a"), await login("b"), await login("c"), await login("d"), await login(PASSWORD)];
  const mailRequests = [await forgot(), await forgot(), await forgot(), await forgot()];
  await strict.close();
  assert.deepEqual(right, [200, 200, 200, 200]);
  assert.deepEqual(guesses, [401, 401, 401, 429, 429]);
  assert.deepEqual(mailRequests, [202, 202, 202, 429]);
});
