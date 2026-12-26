/* Accounts and logins. The lessons of 15-express-auth-api explain the ideas behind this file. */
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { database } from "./database.js";
import { ApiError } from "./http.js";

const derive = promisify(scrypt);
const COST = { N: 2 ** 15, r: 8, p: 3, maxmem: 64 * 1024 * 1024 };
const LENGTH = 32;
const DAY = 24 * 60 * 60 * 1000;
const SESSION_DAYS = 30;
const COOKIE = "__Host-session";
const sha256 = (text) => createHash("sha256").update(text).digest("base64url");

/* Checking what people send ------------------------------------------------- */

// Letters of every language, so that Bangla names work too.
function readName(value) {
  const name = typeof value === "string" ? value.normalize("NFC").trim() : "";
  if (!/^[\p{L}\p{M}\p{N}_-]+$/u.test(name) || [...name].length < 3 || [...name].length > 24) {
    throw new ApiError(400, "BAD_NAME", "Use 3 to 24 letters or numbers for the user name.");
  }
  return { name, key: name.normalize("NFKC").toLowerCase() };
}

function readPassword(value) {
  if (typeof value !== "string" || value.length < 10 || value.length > 128) {
    throw new ApiError(400, "BAD_PASSWORD", "The password needs 10 to 128 characters.");
  }
  return value.normalize("NFC");
}

/* Passwords ------------------------------------------------------------------- */

async function hashPassword(password) {
  const salt = randomBytes(16);
  const { N, r, p } = COST;
  return { hash: (await derive(password, salt, LENGTH, COST)).toString("base64"), salt: salt.toString("base64"), N, r, p };
}

async function isPassword(password, { hash, salt, N, r, p }) {
  const result = await derive(password, Buffer.from(salt, "base64"), LENGTH, { ...COST, N, r, p });
  return timingSafeEqual(result, Buffer.from(hash, "base64"));
}

// An unknown name takes as long as a wrong password, so the time gives nothing away.
const NOBODY = { hash: Buffer.alloc(LENGTH).toString("base64"), salt: Buffer.alloc(16).toString("base64"), N: COST.N, r: COST.r, p: COST.p };

/* Slowing down guesses ----------------------------------------------------------- */

const WINDOW = 15 * 60 * 1000;

async function count(kind, value, limit) {
  const { attempts } = await database();
  const id = `${kind}:${sha256(value)}:${Math.floor(Date.now() / WINDOW)}`;
  const { total } = await attempts.findOneAndUpdate(
    { _id: id },
    { $inc: { total: 1 }, $setOnInsert: { endsAt: new Date(Date.now() + WINDOW) } },
    { upsert: true, returnDocument: "after" },
  );
  if (total > limit) throw new ApiError(429, "TOO_MANY", "Too many attempts. Wait 15 minutes, then try again.");
}

// Vercel sets this header itself, so visitors can't invent an address.
const visitor = (request) => request.headers.get("x-real-ip") ?? "unknown";

/* Sessions ------------------------------------------------------------------------- */

const cookie = (value, seconds) => `${COOKIE}=${value}; Path=/; Max-Age=${seconds}; HttpOnly; Secure; SameSite=Lax`;
export const endCookie = { "Set-Cookie": cookie("", 0) };
const readToken = (request) => request.headers.get("cookie")?.match(/(?:^|;\s*)__Host-session=([\w-]{43})(?:;|$)/)?.[1] ?? null;

// The browser gets a random token. The database keeps only its hash.
async function startSession(userId) {
  const { sessions } = await database();
  const token = randomBytes(32).toString("base64url");
  await sessions.insertOne({ _id: sha256(token), userId, endsAt: new Date(Date.now() + SESSION_DAYS * DAY) });
  return { "Set-Cookie": cookie(token, SESSION_DAYS * 24 * 60 * 60) };
}

export async function requireUser(request) {
  const token = readToken(request);
  if (token) {
    const { sessions, users } = await database();
    // MongoDB deletes old sessions about once a minute, so check the time as well.
    const session = await sessions.findOne({ _id: sha256(token), endsAt: { $gt: new Date() } });
    const user = session && (await users.findOne({ _id: session.userId }));
    if (user) return user;
  }
  throw new ApiError(401, "NOT_LOGGED_IN", "Log in first.");
}

export async function endSession(request) {
  const token = readToken(request);
  if (token) await (await database()).sessions.deleteOne({ _id: sha256(token) });
}

/* What people can do ------------------------------------------------------------------ */

// Everything about a user that may leave the server.
export const publicUser = ({ name, lessons, quizzes }) => ({ name, lessons, quizzes });

export async function register(request, body) {
  const { name, key } = readName(body.name);
  const password = readPassword(body.password);
  await count("register", visitor(request), 10);

  const { users } = await database();
  const user = { name, key, password: await hashPassword(password), lessons: [], quizzes: {}, createdAt: new Date() };
  try {
    const { insertedId } = await users.insertOne(user);
    return { user, headers: await startSession(insertedId) };
  } catch (error) {
    // The unique index decides, also when two people want a name at the same moment.
    if (error.code === 11000) throw new ApiError(409, "NAME_TAKEN", "This user name is taken.");
    throw error;
  }
}

export async function login(request, body) {
  const wrong = new ApiError(401, "WRONG_LOGIN", "The user name or the password is wrong.");
  if (typeof body.name !== "string" || typeof body.password !== "string" || body.name.length > 100 || body.password.length > 128) throw wrong;
  const key = body.name.normalize("NFC").trim().normalize("NFKC").toLowerCase();
  await Promise.all([count("login-name", key, 10), count("login-visitor", visitor(request), 50)]);

  const { users } = await database();
  const user = await users.findOne({ key });
  const right = await isPassword(body.password.normalize("NFC"), user?.password ?? NOBODY);
  if (!user || !right) throw wrong;
  return { user, headers: await startSession(user._id) };
}

export async function deleteUser(request, body) {
  const user = await requireUser(request);
  await count("delete", String(user._id), 10);
  if (typeof body.password !== "string" || body.password.length > 128 || !(await isPassword(body.password.normalize("NFC"), user.password))) {
    throw new ApiError(403, "WRONG_LOGIN", "The password is wrong.");
  }
  const { users, sessions } = await database();
  await users.deleteOne({ _id: user._id });
  await sessions.deleteMany({ userId: user._id });
}
