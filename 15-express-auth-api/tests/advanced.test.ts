// Proves what the advanced lessons say about the files in advanced/.
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import type { AddressInfo } from "node:net";
import { after, beforeEach, test, type TestContext } from "node:test";

import cookieParser from "cookie-parser";
import cors from "cors";
import express, { type Express } from "express";
import jwt from "jsonwebtoken";

import { quietRegister, sameSecret } from "../advanced/account-enumeration.ts";
import { onlyOurScripts, ownWebsiteOnly, reasonPage } from "../advanced/csrf-and-xss.ts";
import { oauthRoutes, toChallenge, type Person, type Provider } from "../advanced/oauth-and-pkce.ts";
import { createSigningKeys, readToken } from "../advanced/signing-key-rotation.ts";
import { codeFor, createTotpSecret, toQrText, TWO_FACTOR_TABLE, useCode } from "../advanced/two-factor-codes.ts";
import { createAuthService } from "../src/features/auth/auth.service.ts";
import { createPasswords, type Passwords } from "../src/features/auth/passwords.ts";
import { createAccessTokens } from "../src/features/auth/tokens.ts";
import { errorHandler } from "../src/shared/middlewares.ts";
import { JWT_SECRET, startApi } from "./helpers.ts";

const WEBSITE = "http://localhost:3000";
const api = await startApi();
beforeEach(api.reset);
after(api.close);

// Starts a small app for one test and stops it afterwards.
async function start(t: TestContext, addRoutes: (app: Express) => void): Promise<string> {
  const app = express();
  app.use(express.json(), express.urlencoded(), cookieParser());
  addRoutes(app);
  app.use(errorHandler);
  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  t.after(() => server.close());
  return `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
}

// Plays the other service. Like a real one, it remembers the challenge of each code and accepts a code only once.
async function startProvider(t: TestContext) {
  const clientSecret = randomBytes(16).toString("hex");
  const codes = new Map<string, string>();
  const tokens = new Set<string>();
  let exchanges = 0;
  const address = await start(t, (app) => {
    app.get("/authorize", (req, res) => {
      const { redirect_uri, state, code_challenge, code_challenge_method } = req.query as Record<string, string>;
      assert.equal(code_challenge_method, "S256");
      const code = randomBytes(8).toString("hex");
      codes.set(code, code_challenge!);
      res.redirect(`${redirect_uri}?${new URLSearchParams({ code, state: state! })}`);
    });
    app.post("/token", (req, res) => {
      exchanges += 1;
      const { code, code_verifier, client_secret } = req.body;
      const isRight = codes.get(code) === toChallenge(code_verifier) && client_secret === clientSecret;
      codes.delete(code);
      if (!isRight) return void res.status(400).json({ error: "invalid_grant" });
      const token = randomBytes(16).toString("hex");
      tokens.add(token);
      res.json({ access_token: token, token_type: "Bearer" });
    });
    app.get("/userinfo", (req, res) => {
      if (!tokens.has(req.get("Authorization")?.split(" ")[1] ?? "")) return void res.status(401).end();
      res.json({ sub: "person-7", email: "nusrat@example.com", email_verified: true });
    });
  });
  return { address, clientSecret, exchanges: () => exchanges };
}

async function startOauth(t: TestContext) {
  const other = await startProvider(t);
  const provider: Provider = {
    authorizeUrl: `${other.address}/authorize`,
    tokenUrl: `${other.address}/token`,
    userInfoUrl: `${other.address}/userinfo`,
    clientId: "clinic",
    clientSecret: other.clientSecret,
    callbackUrl: "", // Known after the start
  };
  const people: Person[] = [];
  const clinic = await start(t, (app) => {
    app.use("/login", oauthRoutes(provider, async (person, res) => void (people.push(person), res.json({ data: person }))));
  });
  provider.callbackUrl = `${clinic}/login/callback`;

  const open = (url: string, cookie = "") => fetch(url, { redirect: "manual", headers: { Cookie: cookie } });
  // Goes as far as the address with the code, but doesn't open it yet.
  const logInThere = async () => {
    const started = await open(`${clinic}/login/start`);
    const setCookie = started.headers.getSetCookie()[0]!;
    const back = await open(started.headers.get("Location")!);
    return { setCookie, cookie: setCookie.split(";")[0]!, callback: back.headers.get("Location")! };
  };
  return { ...other, open, logInThere, people };
}

test("oauth: the challenge is the one from RFC 7636, appendix B", () => {
  assert.equal(toChallenge("dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk"), "E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM");
});

test("oauth: a login goes through all steps, and its code works only once", async (t) => {
  const { open, logInThere, people } = await startOauth(t);
  const { setCookie, cookie, callback } = await logInThere();
  for (const part of ["HttpOnly", "Secure", "SameSite=Lax"]) assert.ok(setCookie.includes(part), part);

  const answer = await open(callback, cookie);
  assert.equal(answer.status, 200);
  assert.deepEqual(people, [{ sub: "person-7", email: "nusrat@example.com", email_verified: true }]);
  assert.match(answer.headers.getSetCookie()[0]!, /login_attempt=;/);
  assert.equal((await open(callback, cookie)).status, 401);
});

test("oauth: a link with somebody else's code logs nobody in", async (t) => {
  const { open, logInThere, exchanges, people } = await startOauth(t);
  const attacker = await logInThere();
  const victim = await logInThere();

  // State: the victim opens the attacker's link, with a login of their own or without one.
  assert.equal((await open(attacker.callback, victim.cookie)).status, 401);
  assert.equal((await open(attacker.callback)).status, 401);
  assert.equal(exchanges(), 0);

  // PKCE: the attacker has stolen the victim's code and puts it into a login of their own.
  const stolen = new URL(attacker.callback);
  stolen.searchParams.set("code", new URL(victim.callback).searchParams.get("code")!);
  assert.equal((await open(stolen.href, attacker.cookie)).status, 401);
  assert.equal(exchanges(), 1);
  assert.equal(people.length, 0);
});

test("two factors: the codes are those from RFC 6238, appendix B", () => {
  const secret = Buffer.from("12345678901234567890"); // The secret from the RFC. Never use it for a person.
  const expected: Record<number, string> = {
    59: "94287082",
    1111111109: "07081804",
    1111111111: "14050471",
    1234567890: "89005924",
    2000000000: "69279037",
    20000000000: "65353130",
  };
  for (const [seconds, code] of Object.entries(expected)) {
    assert.equal(codeFor(secret, Math.floor(Number(seconds) / 30), 8), code);
  }
  assert.equal(codeFor(secret, 1), "287082");
});

test("two factors: the QR text holds the secret in Base32", () => {
  assert.equal(
    toQrText(Buffer.from("foobar"), "nusrat@example.com"), // From RFC 4648
    "otpauth://totp/Clinic:nusrat%40example.com?secret=MZXW6YTBOI&issuer=Clinic",
  );
  assert.match(toQrText(createTotpSecret(), "a@b.example"), /secret=[A-Z2-7]{32}&/);
});

test("two factors: a code works once, also if it arrives five times at the same moment", async (t) => {
  const { db } = api;
  await db.run(TWO_FACTOR_TABLE);
  t.after(() => db.run("DROP TABLE two_factor"));
  const { id } = await api.join("nusrat");
  const secret = createTotpSecret();
  await db.query("INSERT INTO two_factor (user_id, secret) VALUES ($1, $2)", [id, secret]);
  const now = Date.now();
  const step = Math.floor(now / 30_000);
  const use = (code: string, time = now) => useCode(db, id, code, time);

  const wrong = String((Number(codeFor(secret, step)) + 1) % 1_000_000).padStart(6, "0");
  assert.equal(await use(codeFor(secret, step - 2)), false);
  assert.equal(await use(codeFor(secret, step + 2)), false);
  if (![step - 1, step + 1].some((each) => codeFor(secret, each) === wrong)) assert.equal(await use(wrong), false);

  // A phone whose clock is 30 seconds late, and then the current code
  assert.equal(await use(codeFor(secret, step - 1)), true);
  const answers = await Promise.all([1, 2, 3, 4, 5].map(() => use(codeFor(secret, step))));
  assert.equal(answers.filter(Boolean).length, 1);
  assert.equal(await use(codeFor(secret, step - 1)), false);
  assert.equal(await use(codeFor(secret, step + 1), now + 30_000), true);
  assert.equal(await useCode(db, crypto.randomUUID(), codeFor(secret, step)), false);
});

test("csrf: a request from another website is refused, although the cookie is right", async (t) => {
  const address = await start(t, (app) => {
    app.use(cors({ origin: WEBSITE, credentials: true }), ownWebsiteOnly);
    app.get("/appointments", (req, res) => void res.json({ data: [] }));
    app.post("/appointments", (req, res) => void res.status(201).json({ data: { cookie: req.cookies["session"] } }));
  });
  const cookie = `session=${randomBytes(8).toString("hex")}`;
  const post = (headers: Record<string, string>) =>
    fetch(`${address}/appointments`, { method: "POST", headers: { Cookie: cookie, ...headers }, body: new URLSearchParams({ doctor: "1" }) });

  assert.equal((await post({ Origin: "https://evil.example" })).status, 403); // A form
  assert.equal((await post({ Origin: WEBSITE, "X-Clinic-Website": "1" })).status, 201);
  assert.equal((await fetch(`${address}/appointments`)).status, 200);

  // A script on another website: the browser asks first, and the answer names only our website.
  const preflight = await fetch(`${address}/appointments`, {
    method: "OPTIONS",
    headers: {
      Origin: "https://evil.example",
      "Access-Control-Request-Method": "POST",
      "Access-Control-Request-Headers": "x-clinic-website",
    },
  });
  assert.equal(preflight.headers.get("Access-Control-Allow-Origin"), WEBSITE);
});

test("xss: a script in the text of a patient stays text, and wouldn't have the right nonce", async (t) => {
  const reason = `<script>alert("Fever")</script>`;
  const address = await start(t, (app) => {
    app.get("/appointment", onlyOurScripts, (req, res) => void res.send(reasonPage(reason, res.locals["nonce"])));
  });
  const open = async () => {
    const answer = await fetch(`${address}/appointment`);
    const nonce = answer.headers.get("Content-Security-Policy")!.match(/script-src 'nonce-([^']+)'/)![1]!;
    return { nonce, page: await answer.text() };
  };
  const [first, second] = [await open(), await open()];
  assert.ok(first.page.includes("&lt;script&gt;alert(&quot;Fever&quot;)&lt;/script&gt;"));
  assert.equal(first.page.match(/<script/g)!.length, 1);
  assert.ok(first.page.includes(`<script nonce="${first.nonce}"`));
  assert.notEqual(first.nonce, second.nonce);
});

test("signing keys: tokens survive one change of the key, but not two", () => {
  const signing = createSigningKeys();
  const listOfYesterday = signing.publicKeys();
  const token = signing.sign("nusrat");
  assert.equal(readToken(token, signing.publicKeys()), "nusrat");

  signing.rotate();
  assert.equal(readToken(token, signing.publicKeys()), "nusrat");
  // A program that still has the old list can read the new tokens too.
  assert.equal(readToken(signing.sign("mim"), listOfYesterday), "mim");

  signing.rotate();
  assert.equal(readToken(token, signing.publicKeys()), null);
  assert.equal(readToken(signing.sign("mim"), listOfYesterday), null);
});

test("signing keys: the public list can't make a token", () => {
  const signing = createSigningKeys();
  const { keys } = signing.publicKeys();
  assert.deepEqual(Object.keys(keys[0]!).sort(), ["alg", "crv", "kid", "kty", "use", "x", "y"]); // "d" would be private.

  const { kid } = jwt.decode(signing.sign("nusrat"), { complete: true })!.header;
  const asSecret = JSON.stringify(keys.find((key) => key.kid === kid));
  const forged = jwt.sign({}, asSecret, { algorithm: "HS256", keyid: kid!, subject: "admin", issuer: "clinic-api", expiresIn: 60 });
  assert.equal(readToken(forged, { keys }), null);

  const [head, , signature] = signing.sign("nusrat").split(".");
  const payload = Buffer.from(JSON.stringify({ sub: "admin", iss: "clinic-api" })).toString("base64url");
  assert.equal(readToken(`${head}.${payload}.${signature}`, { keys }), null);
  assert.equal(readToken(createSigningKeys().sign("admin"), { keys }), null);
  assert.equal(readToken("abc", { keys }), null);
});

const quietApp = (t: TestContext, passwords: Passwords) => {
  const { db, mails } = api;
  const auth = createAuthService({
    db,
    passwords,
    mailer: { send: async (mail) => void mails.push(mail) },
    accessTokens: createAccessTokens(JWT_SECRET),
    websiteUrl: WEBSITE,
  });
  return start(t, (app) => app.post("/register", quietRegister({ db, passwords, auth })));
};
const register = async (address: string, email: string) => {
  const body = JSON.stringify({ name: "Somebody", email });
  const answer = await fetch(`${address}/register`, { method: "POST", headers: { "Content-Type": "application/json" }, body });
  return { status: answer.status, text: await answer.text() };
};

test("enumeration: known and unknown addresses get the same answer, before any work is done", async (t) => {
  await api.join("nusrat");
  let release = () => {};
  const gate = new Promise<void>((resolve) => (release = resolve));
  const fast = createPasswords(4);
  // As long as the gate is closed, nobody knows yet whether the address is taken.
  const address = await quietApp(t, { ...fast, hash: async (password) => (await gate, fast.hash(password)) });

  const known = await register(address, "nusrat@example.com");
  const unknown = await register(address, "mim@example.com");
  assert.equal(known.status, 202);
  assert.deepEqual(known, unknown);
  assert.equal(api.mails.length, 0);

  release();
  for (let i = 0; i < 200 && api.mails.length < 2; i++) await new Promise((resolve) => setTimeout(resolve, 10));
  assert.deepEqual(api.mails.map(({ to }) => to).sort(), ["mim@example.com", "nusrat@example.com"]);
  const [mim, nusrat] = api.mails.toSorted((a, b) => a.to.localeCompare(b.to));
  const withoutLink = (text: string) => text.replace(/#token=\S+/, "");
  assert.equal(withoutLink(mim!.text), withoutLink(nusrat!.text));

  // Only the mailbox decides who gets in. Nusrat's old password still works.
  const [, token] = mim!.text.match(/#token=(\S+)/)!;
  const newPassword = "a much better password";
  assert.equal((await api.send("POST /api/auth/reset-password", { body: { token, newPassword } })).status, 204);
  assert.ok(await api.logIn("mim@example.com", newPassword));
  assert.ok(await api.logIn("nusrat@example.com"));
});

test("enumeration: secrets of any length can be compared", () => {
  const secret = randomBytes(16).toString("hex");
  assert.equal(sameSecret(secret, secret), true);
  for (const other of ["", secret.slice(1), `${secret}0`, randomBytes(16).toString("hex")]) assert.equal(sameSecret(secret, other), false);
});
