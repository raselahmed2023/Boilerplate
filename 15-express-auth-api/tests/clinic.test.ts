// Who may do what, and the rules for appointments. Also the parts that every request shares.
import assert from "node:assert/strict";
import { after, beforeEach, test } from "node:test";

import type { RequestHandler, Router } from "express";

import { readConfig } from "../src/config.ts";
import type { Database } from "../src/db/database.ts";
import { migrate } from "../src/db/migrate.ts";
import { appointmentRoutes } from "../src/features/appointments/appointments.routes.ts";
import { authRoutes } from "../src/features/auth/auth.routes.ts";
import { doctorRoutes } from "../src/features/doctors/doctors.routes.ts";
import { userRoutes } from "../src/features/users/users.routes.ts";
import { operations } from "../src/openapi.ts";
import { fieldsOf, PASSWORD, startApi } from "./helpers.ts";

const api = await startApi();
const { send, join, db } = api;
beforeEach(api.reset);
after(api.close);

const DOCTOR = { name: "Dr. Farzana Haque", specialty: "Child health", room: "101" };
const at = (time: string) => `2099-03-10T${time}:00+06:00`;
const addDoctor = async () => {
  await db.query("INSERT INTO doctors (name, specialty, room) VALUES ($1, $2, $3)", Object.values(DOCTOR));
  return 1;
};
const book = (token: string, startsAt = at("10:30"), doctorId = 1) =>
  send("POST /api/appointments", { token, body: { doctorId, startsAt, reason: "A cough for two weeks" } });
const setStatus = (token: string, id: number, status: string) =>
  send(`PATCH /api/appointments/${id}/status`, { token, body: { status } });

test("each role reaches its own routes and no others", async () => {
  await addDoctor();
  const [patient, receptionist, admin] = [await join("mim"), await join("rafi", "receptionist"), await join("tanvir", "admin")];
  const report = `GET /api/appointments/report?from=${encodeURIComponent(at("00:00"))}&until=${encodeURIComponent(at("23:00"))}`;
  const expected: [route: string, body: unknown, ...statuses: number[]][] = [
    // Nobody, patient, receptionist, admin
    ["GET /api/doctors", undefined, 200, 200, 200, 200],
    ["GET /api/users/me", undefined, 401, 200, 200, 200],
    ["GET /api/users", undefined, 401, 403, 403, 200],
    [`PATCH /api/users/${patient.id}`, { status: "active" }, 401, 403, 403, 200],
    ["POST /api/doctors", DOCTOR, 401, 403, 403, 201],
    ["PUT /api/doctors/1", DOCTOR, 401, 403, 403, 200],
    ["DELETE /api/doctors/1", undefined, 401, 403, 403, 204],
    ["GET /api/appointments", undefined, 401, 200, 200, 200],
    [report, undefined, 401, 403, 200, 200],
  ];
  for (const [route, body, ...statuses] of expected) {
    const got = [];
    for (const token of ["", patient.token, receptionist.token, admin.token]) got.push((await send(route, { body, token })).status);
    assert.deepEqual(got, statuses, route);
  }
});

test("a new role works at once, and a blocked account stops at once", async () => {
  const [admin, mim] = [await join("tanvir", "admin"), await join("mim")];
  const change = (id: string, body: unknown) => send(`PATCH /api/users/${id}`, { token: admin.token, body });

  assert.equal((await change(mim.id, { role: "receptionist" })).body.data.role, "receptionist");
  assert.equal((await send("GET /api/users/me", { token: mim.token })).body.data.role, "receptionist");

  assert.equal((await change(mim.id, { status: "blocked" })).body.data.status, "blocked");
  assert.equal((await send("GET /api/users/me", { token: mim.token })).status, 401);
  assert.equal((await send("POST /api/auth/refresh", { cookie: mim.cookie })).status, 401);
  assert.equal((await send("POST /api/auth/login", { body: { email: mim.email, password: PASSWORD } })).status, 403);
  // Someone who guesses the password must not learn that the account is blocked.
  assert.equal((await send("POST /api/auth/login", { body: { email: mim.email, password: "wrong" } })).status, 401);

  assert.equal((await change(admin.id, { role: "patient" })).status, 403);
  assert.equal((await change(mim.id, {})).status, 422);
  assert.equal((await change(crypto.randomUUID(), { status: "active" })).status, 404);
});

test("an admin adds, finds, changes and removes doctors", async () => {
  const { token } = await join("tanvir", "admin");
  const added = await send("POST /api/doctors", { token, body: DOCTOR });
  assert.equal(added.headers.get("Location"), "/api/doctors/1");
  assert.deepEqual((await send("GET /api/doctors/1")).body.data, { id: 1, ...DOCTOR });
  assert.equal((await send("PUT /api/doctors/1", { token, body: { ...DOCTOR, room: "105" } })).body.data.room, "105");
  await send("POST /api/doctors", { token, body: { ...DOCTOR, name: "Dr. Imran Chowdhury", specialty: "Heart" } });

  assert.deepEqual((await send("GET /api/doctors?search=HEART")).body.meta, { page: 1, limit: 10, total: 1 });
  assert.equal((await send("GET /api/doctors?search=%25")).body.data.length, 0);
  assert.equal((await send("GET /api/doctors?limit=1&page=2")).body.data[0].name, "Dr. Imran Chowdhury");
  assert.equal((await send("GET /api/doctors?limit=1000")).status, 422);

  await book(token);
  assert.equal((await send("DELETE /api/doctors/1", { token })).body.error.code, "doctor_has_appointments");
  assert.equal((await send("DELETE /api/doctors/2", { token })).status, 204);
  assert.equal((await send("GET /api/doctors/2")).status, 404);
  assert.equal((await send("GET /api/doctors/two")).status, 422);
});

test("a patient books a free time in the future, on the half hour", async () => {
  await addDoctor();
  const { token, id } = await join("mim");
  const booked = await book(token);
  assert.equal(booked.status, 201);
  assert.equal(booked.body.data.startsAt, "2099-03-10T04:30:00.000Z");
  assert.equal(booked.body.data.patientId, id);
  assert.equal(booked.body.data.status, "booked");

  for (const wrong of ["2020-01-01T10:00:00Z", at("10:10"), "2099-03-10 10:30", "2099-03-10T10:30:00"]) {
    assert.deepEqual(fieldsOf(await book(token, wrong)), ["startsAt"], wrong);
  }
  assert.equal((await book(token, at("11:00"), 99)).status, 404);
});

test("two patients who click at the same moment can't both get the time", async () => {
  await addDoctor();
  const patients = [await join("mim"), await join("nusrat"), await join("sadia")];
  const answers = await Promise.all(patients.map(({ token }) => book(token)));
  assert.deepEqual(answers.map(({ status }) => status).sort(), [201, 409, 409]);
});

test("a cancelled appointment frees the time again", async () => {
  await addDoctor();
  const [mim, nusrat] = [await join("mim"), await join("nusrat")];
  const { body } = await book(mim.token);
  assert.equal((await book(nusrat.token)).body.error.code, "time_taken");
  assert.equal((await setStatus(mim.token, body.data.id, "cancelled")).status, 200);
  assert.equal((await book(nusrat.token)).status, 201);
});

test("patients can't see or change the appointments of others", async () => {
  await addDoctor();
  const [mim, nusrat, rafi] = [await join("mim"), await join("nusrat"), await join("rafi", "receptionist")];
  const { id } = (await book(mim.token)).body.data;
  await book(nusrat.token, at("11:00"));

  assert.equal((await send(`GET /api/appointments/${id}`, { token: nusrat.token })).status, 404);
  assert.equal((await setStatus(nusrat.token, id, "cancelled")).status, 404);
  assert.equal((await send(`GET /api/appointments/${id}`, { token: mim.token })).body.data.status, "booked");

  const list = async (token: string) => (await send("GET /api/appointments", { token })).body;
  assert.deepEqual((await list(nusrat.token)).data.map((one: any) => one.patient), ["nusrat"]);
  assert.equal((await list(nusrat.token)).meta.total, 1);
  assert.deepEqual((await list(rafi.token)).data.map((one: any) => one.patient), ["mim", "nusrat"]);
  assert.equal((await send(`GET /api/appointments?patientId=${mim.id}`, { token: nusrat.token })).status, 422);
});

test("an appointment follows its steps, and patients can only cancel", async () => {
  await addDoctor();
  const [mim, rafi] = [await join("mim"), await join("rafi", "receptionist")];
  const { id } = (await book(mim.token)).body.data;

  assert.equal((await setStatus(mim.token, id, "confirmed")).status, 403);
  assert.equal((await setStatus(rafi.token, id, "completed")).body.error.code, "wrong_status");
  assert.equal((await setStatus(rafi.token, id, "confirmed")).body.data.status, "confirmed");
  assert.equal((await setStatus(rafi.token, id, "completed")).body.data.status, "completed");
  assert.equal((await setStatus(mim.token, id, "cancelled")).status, 409);
  assert.equal((await send("GET /api/appointments?status=completed", { token: mim.token })).body.meta.total, 1);
  assert.equal((await send("GET /api/appointments?status=booked", { token: mim.token })).body.meta.total, 0);

  const until = encodeURIComponent("2099-03-11T00:00:00+06:00");
  const report = await send(`GET /api/appointments/report?from=${encodeURIComponent(at("00:00"))}&until=${until}`, { token: rafi.token });
  assert.deepEqual(report.body.data, [{ doctor: DOCTOR.name, appointments: 1, completed: 1, cancelled: 0 }]);
});

test("every route is in the API documentation", async () => {
  const guard: RequestHandler = (req, res, next) => next();
  const anything: any = new Proxy({}, { get: () => guard });
  const routers: Record<string, Router> = {
    "/auth": authRoutes(anything, { loginOnly: guard, limitFailures: guard, limitAll: guard }),
    "/users": userRoutes(anything, guard),
    "/doctors": doctorRoutes(anything, guard),
    "/appointments": appointmentRoutes(anything, guard),
  };
  const routes = Object.entries(routers).flatMap(([prefix, router]) =>
    (router.stack as any[])
      .filter(({ route }) => route)
      .map(({ route }) => `${Object.keys(route.methods)[0]!.toUpperCase()} ${prefix}${route.path.replace(/\/$/, "").replace(":id", "{id}")}`),
  );
  assert.deepEqual(routes.sort(), Object.keys(operations).sort());

  const document = await send("GET /api/openapi.json");
  assert.equal(document.body.openapi, "3.1.0");
  assert.match((await send("GET /docs/")).body, /Swagger UI/);
});

test("other websites get no permission from CORS", async () => {
  const allowed = await send("GET /health", { origin: "http://localhost:3000" });
  const other = await send("GET /health", { origin: "https://evil.example" });
  assert.equal(allowed.headers.get("Access-Control-Allow-Origin"), "http://localhost:3000");
  assert.notEqual(other.headers.get("Access-Control-Allow-Origin"), "https://evil.example");
});

test("every problem has the same shape, and an unexpected one shows no details", async (t) => {
  assert.equal((await send("GET /api/nothing")).status, 404);
  assert.equal((await send("POST /api/auth/login", { body: "{bad" })).body.error.code, "bad_request");
  assert.equal((await send("POST /api/auth/login", { body: { email: "a".repeat(30_000) } })).status, 413);

  const broken = { ...db, query: async () => Promise.reject(new Error("secret table name")) } as Database;
  const other = await api.start({ db: broken });
  const lines = t.mock.method(console, "log", () => {});
  const answer = await other.send("GET /api/doctors");
  await other.close();

  assert.equal(answer.status, 500);
  assert.equal(JSON.stringify(answer.body).includes("secret"), false);
  const logged = lines.mock.calls.map((call) => JSON.parse(String(call.arguments[0])));
  const line = logged.find(({ event }) => event === "server_error");
  assert.match(line.error, /secret table name/);
  assert.equal(line.requestId, answer.body.error.requestId);
});

test("the settings are checked, and migrations run only once", async () => {
  assert.throws(() => readConfig({}), /JWT_SECRET is missing. Run: npm run setup/);
  assert.throws(() => readConfig({ JWT_SECRET: "short", PORT: "abc" }), /PORT[\s\S]*JWT_SECRET needs at least 32/);
  assert.equal(readConfig({ JWT_SECRET: "x".repeat(32) }).port, 4000);
  assert.deepEqual(await migrate(db), []);
});
