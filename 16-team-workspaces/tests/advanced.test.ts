// The advanced lessons: limits, fair use, the audit log, the outbox and the export.
// The PostgreSQL inside Node.js runs one transaction after the other. To see the locks at work,
// set TEST_DATABASE_URL to an empty database on a real server.
import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import { after, beforeEach, mock, test } from "node:test";

import { eq, sql } from "drizzle-orm";
import express from "express";

import { AUDIT_LOG_SETUP, auditLog, changeTask, history, record } from "../advanced/audit-log.ts";
import { exportWorkspace } from "../advanced/export-workspace.ts";
import { fairUse } from "../advanced/fair-use.ts";
import { deliverAll, deliverNext, finishTask, outbox, OUTBOX_SETUP, type Message } from "../advanced/outbox.ts";
import { acceptWithinPlan } from "../advanced/plan-limits.ts";
import { inWorkspace } from "../src/db/client.ts";
import { invitations, members, sessions, tasks, users } from "../src/db/schema.ts";
import { requireLogin } from "../src/features/accounts/accounts.routes.ts";
import { enterWorkspace, type Membership } from "../src/features/workspaces/guard.ts";
import { errorHandler } from "../src/shared/errors.ts";
import { startApi, type Person } from "./helpers.ts";

const api = await startApi();
const { must, join, bring, createWorkspace, newestToken, db } = api;
// The two extra tables exist only while these tests run.
const dropTables = () => db.execute(sql`DROP TABLE IF EXISTS audit_log, outbox`);

beforeEach(async () => {
  await dropTables();
  await api.reset();
  for (const statement of [...AUDIT_LOG_SETUP, ...OUTBOX_SETUP]) await db.execute(statement);
});
after(async () => {
  await dropTables();
  await api.close();
});

interface Company {
  owner: Person;
  path: string;
  me: Membership;
  taskId: number;
}

async function company(ownerName: string, name: string): Promise<Company> {
  const owner = await join(ownerName);
  const path = await createWorkspace(owner, name);
  const project = await must(owner, `POST ${path}/projects`, { name: "Wedding cards" });
  const task = await must(owner, `POST ${path}/tasks`, { projectId: project.id, title: `Work of ${name}` });
  return { owner, path, me: { workspaceId: path.split("/")[2]!, userId: owner.id, role: "owner" }, taskId: task.id };
}

const twoCompanies = async () => [await company("karim", "Rupali Prints"), await company("sadia", "Green Courier")] as const;
const statusOf = async (id: number) => (await db.select().from(tasks).where(eq(tasks.id, id)))[0]!.status;
const peopleIn = (workspaceId: string) => db.$count(members, eq(members.workspaceId, workspaceId));

// Does something twice at the same moment. For half a second, reading works but saving has to wait.
// So neither of the two can finish before the other one has looked.
async function atOnce<Result>(work: (i: number) => Promise<Result>) {
  const ready = Promise.withResolvers<void>();
  const pause = db.transaction(async (tx) => {
    await tx.execute(sql`LOCK TABLE members, outbox IN SHARE MODE`);
    ready.resolve();
    await new Promise((resolve) => setTimeout(resolve, 500));
  });
  await ready.promise;
  const answers = await Promise.allSettled([work(0), work(1)]);
  await pause;
  return answers;
}

// A workspace with two people and two more on their way: one of them fits into the free plan.
async function almostFull() {
  const { owner, path, me } = await company("karim", "Rupali Prints");
  await bring(owner, path, "nusrat");
  const guests = [];
  for (const name of ["tanvir", "mim"]) {
    const person = await join(name);
    await must(owner, `POST ${path}/invitations`, { email: person.email });
    guests.push({ user: { id: person.id, name, email: person.email }, token: newestToken() });
  }
  return { workspaceId: me.workspaceId, guests };
}

test("plan limits: without a lock, two people take the last seat", async () => {
  const { workspaceId, guests } = await almostFull();
  // Two requests arrive at once. Both count first, and both see a free seat.
  const seen = await Promise.all(guests.map(() => peopleIn(workspaceId)));
  assert.deepEqual(seen, [2, 2]);
  for (const { user } of guests) await db.insert(members).values({ workspaceId, userId: user.id, role: "member" });
  assert.equal(await peopleIn(workspaceId), 4);
});

test("plan limits: with the lock only one gets in, and the other invitation still works after an upgrade", async () => {
  const { workspaceId, guests } = await almostFull();
  const answers = await atOnce((i) => acceptWithinPlan(db, guests[i]!.user, guests[i]!.token));
  assert.deepEqual(answers.map(({ status }) => status).sort(), ["fulfilled", "rejected"]);
  assert.equal(await peopleIn(workspaceId), 3);

  const late = answers.findIndex(({ status }) => status === "rejected");
  assert.equal((answers[late] as PromiseRejectedResult).reason.code, "plan_full");
  await acceptWithinPlan(db, guests[late]!.user, guests[late]!.token, 10);
  assert.equal(await peopleIn(workspaceId), 4);
  await assert.rejects(acceptWithinPlan(db, guests[0]!.user, "made-up"), { code: "invalid_invitation" });
});

test("fair use: a busy workspace has to wait, the others don't notice", async (t) => {
  const [prints, courier] = await twoCompanies();
  const app = express();
  const report = [requireLogin(db), enterWorkspace(db), fairUse({ limit: 3, seconds: 60 })];
  app.get("/workspaces/:workspaceId/report", ...report, (req, res) => void res.json({ data: "ok" }));
  app.use(errorHandler);
  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  t.after(() => server.close());

  const ask = ({ token }: Person, path: string) =>
    fetch(`http://127.0.0.1:${(server.address() as AddressInfo).port}${path}/report`, { headers: { Authorization: `Bearer ${token}` } });
  const statuses = async (person: Person, path: string, times: number) => {
    const got = [];
    for (let i = 0; i < times; i += 1) got.push((await ask(person, path)).status);
    return got;
  };

  // All requests come from the same IP address. A stranger can't use up the limit of a company.
  assert.deepEqual(await statuses(courier.owner, prints.path, 5), [404, 404, 404, 404, 404]);
  assert.deepEqual(await statuses(prints.owner, prints.path, 4), [200, 200, 200, 429]);
  assert.deepEqual(await statuses(courier.owner, courier.path, 1), [200]);

  const refused = await ask(prints.owner, prints.path);
  const wait = Number(refused.headers.get("Retry-After"));
  assert.ok(wait > 0 && wait <= 60, `Retry-After: ${wait}`);

  mock.timers.enable({ apis: ["Date"], now: Date.now() + 60_000 });
  t.after(() => mock.timers.reset());
  assert.deepEqual(await statuses(prints.owner, prints.path, 1), [200]);
});

test("audit log: the change and its line are saved together, or not at all", async () => {
  const [prints] = await twoCompanies();
  await changeTask(db, prints.me, prints.taskId, { status: "done" });
  await assert.rejects(changeTask(db, prints.me, 999, { status: "done" }), { status: 404 });

  const lines = await inWorkspace(db, prints.me.workspaceId, history);
  assert.deepEqual(
    lines.map(({ actorId, action, details }) => ({ actorId, action, details })),
    [{ actorId: prints.owner.id, action: "task.changed", details: { id: prints.taskId, status: "done" } }],
  );

  // If the line can't be saved, the change disappears too.
  await assert.rejects(changeTask(db, { ...prints.me, userId: "nobody" }, prints.taskId, { status: "open" }));
  assert.equal(await statusOf(prints.taskId), "done");
});

test("audit log: inside a workspace, nobody can change a line or see those of others", async () => {
  const [prints, courier] = await twoCompanies();
  await changeTask(db, prints.me, prints.taskId, { status: "done" });
  const inPrints = <Result>(work: Parameters<typeof inWorkspace<Result>>[2]) => inWorkspace(db, prints.me.workspaceId, work);
  const denied = (error: Error) => /permission denied/.test(String(error.cause));

  await assert.rejects(inPrints(({ tx }) => tx.update(auditLog).set({ action: "nothing" })), denied);
  await assert.rejects(inPrints(({ tx }) => tx.delete(auditLog)), denied);
  assert.equal((await inPrints(history)).length, 1);

  assert.deepEqual(await inWorkspace(db, courier.me.workspaceId, ({ tx }) => tx.select().from(auditLog)), []);
  const forged = inPrints(({ tx }) => record({ tx, workspaceId: courier.me.workspaceId }, prints.owner.id, "task.changed", {}));
  await assert.rejects(forged, (error: Error) => /row-level security/.test(String(error.cause)));
});

test("outbox: a task and its message are saved together, or not at all", async () => {
  const [prints, courier] = await twoCompanies();
  await finishTask(db, prints.me, prints.taskId);
  await assert.rejects(finishTask(db, courier.me, prints.taskId), { status: 404 });
  const waiting = await db.select().from(outbox);
  assert.deepEqual(waiting.map(({ event, data }) => [event, data]), [["task.done", { id: prints.taskId, title: "Work of Rupali Prints" }]]);

  await db.execute(sql`DELETE FROM outbox`);
  await db.execute(sql`REVOKE INSERT ON outbox FROM workspace_data`);
  await assert.rejects(finishTask(db, courier.me, courier.taskId));
  assert.equal(await statusOf(courier.taskId), "open");
});

test("outbox: after a lost answer the message comes again, with the same id", async () => {
  const [prints] = await twoCompanies();
  await finishTask(db, prints.me, prints.taskId);
  const arrived: number[] = [];
  const handled = new Set<number>();

  // The other side gets the message, but the first answer is lost on the way back.
  const deliver = async ({ id }: Message) => {
    arrived.push(id);
    handled.add(id);
    if (arrived.length === 1) throw new Error("The connection was closed.");
  };
  await deliverAll(db, deliver);
  assert.equal((await db.select().from(outbox))[0]!.attempts, 1);
  // It isn't due before the minute is over.
  assert.equal(await deliverNext(db, deliver), false);

  await db.execute(sql`UPDATE outbox SET try_at = now()`);
  await deliverAll(db, deliver);
  assert.equal(arrived.length, 2);
  assert.equal(handled.size, 1);
  assert.ok((await db.select().from(outbox))[0]!.sentAt);
  assert.equal(await deliverNext(db, deliver), false);
});

test("outbox: two workers never send the same message at once", async () => {
  const [prints, courier] = await twoCompanies();
  await finishTask(db, prints.me, prints.taskId);
  await finishTask(db, courier.me, courier.taskId);
  const sent: number[] = [];
  await atOnce(() => deliverNext(db, async ({ id }) => void sent.push(id)));
  assert.equal(sent.length, 2);
  assert.equal(new Set(sent).size, 2);
});

test("export: the owner gets all data of the company, nothing of others and no secrets", async () => {
  const [prints, courier] = await twoCompanies();
  // Sadia owns the courier service and helps at the printing shop.
  await must(prints.owner, `POST ${prints.path}/invitations`, { email: courier.owner.email });
  await must(courier.owner, "POST /invitations/accept", { token: newestToken() });
  await must(prints.owner, `POST ${prints.path}/invitations`, { email: "mim@example.com" });
  const token = newestToken();

  const data = await exportWorkspace(db, prints.me);
  assert.deepEqual(Object.keys(data), ["exportedAt", "workspace", "members", "invitations", "projects", "tasks"]);
  assert.equal(data.workspace!.name, "Rupali Prints");
  assert.deepEqual(data.members.map(({ name }) => name), ["karim", "sadia"]);
  assert.deepEqual(data.invitations.map(({ email }) => email), ["mim@example.com"]);
  assert.deepEqual(data.tasks.map(({ title }) => title), ["Work of Rupali Prints"]);

  const file = JSON.stringify(data);
  const secrets = [
    token,
    ...(await db.select().from(users)).map(({ passwordHash }) => passwordHash),
    ...(await db.select().from(sessions)).map(({ tokenHash }) => tokenHash),
    ...(await db.select().from(invitations)).map(({ tokenHash }) => tokenHash),
  ];
  assert.equal(secrets.length, 6);
  for (const secret of [...secrets, "Green Courier", courier.me.workspaceId]) assert.ok(!file.includes(secret), secret);

  // The keys are a list of what may leave the house. A new column doesn't get in by itself.
  assert.deepEqual(Object.keys(data.members[0]!), ["userId", "name", "email", "role", "joinedAt"]);
  assert.deepEqual(Object.keys(data.invitations[0]!), ["id", "email", "role", "expiresAt"]);
  await assert.rejects(exportWorkspace(db, { ...prints.me, role: "admin" }), { status: 403 });
});
