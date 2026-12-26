/* Sends real requests to the functions in api/, with a MongoDB that runs only for the tests. */
import assert from "node:assert/strict";
import { after, before, beforeEach, test } from "node:test";
import { MongoMemoryServer } from "mongodb-memory-server-core";

const HOST = "tutorials.example";
let mongo;
let api;
let data;
let database;

before(async () => {
  mongo = await MongoMemoryServer.create({ binary: { version: "7.0.20" } });
  process.env.MONGODB_URI = mongo.getUri();
  process.env.MONGODB_DATABASE = "test";
  const load = (name) => import(`../../api/${name}.js`);
  api = { account: await load("account"), session: await load("session"), progress: await load("progress"), health: await load("health") };
  database = await import("../../server/database.js");
  data = await database.database();
});
after(async () => {
  await database?.disconnect();
  await mongo?.stop();
});
beforeEach(() => Promise.all([data.users.deleteMany({}), data.sessions.deleteMany({}), data.attempts.deleteMany({})]));

async function send(name, method, { body, cookie, headers = {} } = {}) {
  const response = await api[name][method](new Request(`https://${HOST}/api/${name}`, {
    method,
    headers: { host: HOST, origin: `https://${HOST}`, "sec-fetch-site": "same-origin", "x-real-ip": "203.0.113.7", ...(body !== undefined && { "content-type": "application/json" }), ...(cookie && { cookie }), ...headers },
    body: body === undefined ? undefined : typeof body === "string" ? body : JSON.stringify(body),
  }));
  const { data: result, error } = await response.json();
  return { status: response.status, data: result, code: error?.code, setCookie: response.headers.get("set-cookie"), cookie: response.headers.get("set-cookie")?.split(";")[0] };
}
const MIM = { name: "Mim_24", password: "a long password" };
const join = async (values = MIM) => (await send("account", "POST", { body: values })).cookie;

test("creates an account and logs in with it", async () => {
  const created = await send("account", "POST", { body: MIM });
  assert.equal(created.status, 201);
  assert.deepEqual(created.data, { name: "Mim_24", lessons: [], quizzes: {} });
  assert.match(created.setCookie, /^__Host-session=[\w-]{43}; Path=\/; Max-Age=\d+; HttpOnly; Secure; SameSite=Lax$/);

  assert.equal((await send("session", "GET", { cookie: created.cookie })).data.name, "Mim_24");
  // Capital letters don't matter in the name.
  assert.equal((await send("session", "POST", { body: { ...MIM, name: "mim_24" } })).status, 200);
  assert.equal((await send("account", "POST", { body: { name: "মিম-আক্তার", password: "a long password" } })).status, 201);
});

test("stores no password and no token", async () => {
  const cookie = await join();
  const everything = JSON.stringify([await data.users.find().toArray(), await data.sessions.find().toArray()]);
  assert.ok(!everything.includes(MIM.password));
  assert.ok(!everything.includes(cookie.split("=")[1]));
});

test("gives the same answer to a wrong password and an unknown name", async () => {
  await join();
  for (const body of [{ ...MIM, password: "another password" }, { name: "nobody", password: "a long password" }, { name: { $ne: null }, password: { $ne: null } }, {}]) {
    const { status, code } = await send("session", "POST", { body });
    assert.deepEqual([status, code], [401, "WRONG_LOGIN"]);
  }
});

test("refuses bad names, bad passwords and names that are taken", async () => {
  await join();
  const code = async (body) => (await send("account", "POST", { body })).code;
  assert.equal(await code({ name: "ab", password: MIM.password }), "BAD_NAME");
  assert.equal(await code({ name: "<script>", password: MIM.password }), "BAD_NAME");
  assert.equal(await code({ name: ["array"], password: MIM.password }), "BAD_NAME");
  assert.equal(await code({ name: "rafi", password: "short" }), "BAD_PASSWORD");
  assert.equal(await code({ name: "MIM_24", password: MIM.password }), "NAME_TAKEN");
});

test("lets only one of two people have a name", async () => {
  const results = await Promise.all([send("account", "POST", { body: MIM }), send("account", "POST", { body: MIM })]);
  assert.deepEqual(results.map(({ status }) => status).sort(), [201, 409]);
});

test("joins progress from two devices and keeps the best score", async () => {
  const cookie = await join();
  const put = (body) => send("progress", "PUT", { cookie, body });
  await Promise.all([put({ lessons: ["html/forms", "css/units"], quizzes: { html: 9 } }), put({ lessons: ["html/forms", "html/tables"], quizzes: { html: 12, css: 3 } })]);
  const { data: saved } = await put({ lessons: [], quizzes: { html: 4 } });
  assert.deepEqual(saved.lessons.sort(), ["css/units", "html/forms", "html/tables"]);
  assert.deepEqual(saved.quizzes, { html: 12, css: 3 });
});

test("refuses progress that isn't valid", async () => {
  const cookie = await join();
  for (const body of [{ lessons: "html/forms" }, { lessons: ["$password"] }, { lessons: ["nothing/here"] }, { quizzes: { html: "12" } }, { quizzes: { "password.hash": 1 } }, { quizzes: { html: -1 } }, { quizzes: [] }, { quizzes: null }]) {
    assert.equal((await send("progress", "PUT", { cookie, body })).status, 400, JSON.stringify(body));
  }
});

test("needs a login, and one person can't reach another", async () => {
  const mim = await join();
  const rafi = await join({ name: "Rafi", password: "a long password" });
  assert.equal((await send("progress", "PUT", { body: { lessons: ["html/forms"] } })).status, 401);
  await send("progress", "PUT", { cookie: mim, body: { lessons: ["html/forms"], name: "Rafi" } });
  assert.deepEqual((await send("session", "GET", { cookie: rafi })).data, { name: "Rafi", lessons: [], quizzes: {} });
  assert.equal((await send("session", "GET", { cookie: `__Host-session=${"a".repeat(43)}` })).status, 401);
});

test("a login ends on the server too", async () => {
  const cookie = await join();
  const other = (await send("session", "POST", { body: MIM })).cookie;
  assert.match((await send("session", "DELETE", { cookie })).setCookie, /Max-Age=0/);
  assert.equal((await send("session", "GET", { cookie })).status, 401);
  assert.equal((await send("session", "GET", { cookie: other })).status, 200);

  await data.sessions.updateMany({}, { $set: { endsAt: new Date(Date.now() - 1000) } });
  assert.equal((await send("session", "GET", { cookie: other })).status, 401);
});

test("deletes an account only with its password", async () => {
  const cookie = await join();
  assert.equal((await send("account", "DELETE", { cookie, body: { password: "wrong password" } })).status, 403);
  assert.equal((await send("account", "DELETE", { cookie, body: { password: MIM.password } })).status, 200);
  assert.equal(await data.users.countDocuments(), 0);
  assert.equal(await data.sessions.countDocuments(), 0);
});

test("stops guessing after ten attempts", async () => {
  await join();
  const statuses = [];
  for (let i = 0; i < 11; i++) statuses.push((await send("session", "POST", { body: { ...MIM, password: `wrong password ${i}` } })).status);
  assert.deepEqual(statuses, [...Array(10).fill(401), 429]);
});

test("refuses other websites, other formats and very large bodies", async () => {
  assert.equal((await send("account", "POST", { body: MIM, headers: { "sec-fetch-site": "cross-site" } })).code, "OTHER_SITE");
  assert.equal((await send("account", "POST", { body: MIM, headers: { origin: "https://evil.example" } })).code, "OTHER_SITE");
  assert.equal((await send("account", "POST", { body: "name=mim", headers: { "content-type": "application/x-www-form-urlencoded" } })).code, "NOT_JSON");
  assert.equal((await send("account", "POST", { body: "{broken" })).code, "BAD_JSON");
  assert.equal((await send("account", "POST", { body: `{"name":"${"a".repeat(70_000)}"}` })).code, "TOO_LARGE");
});

test("says that the database works", async () => assert.equal((await send("health", "GET")).status, 200));
