// The walls between workspaces. Every test here tries to get from one company into another.
import assert from "node:assert/strict";
import { after, beforeEach, test } from "node:test";

import { eq } from "drizzle-orm";

import { inWorkspace, type Scope } from "../src/db/client.ts";
import { projects, tasks, users } from "../src/db/schema.ts";
import * as projectQueries from "../src/features/projects/projects.repository.ts";
import * as taskQueries from "../src/features/tasks/tasks.repository.ts";
import { brokenRule } from "../src/shared/errors.ts";
import { startApi, type Person } from "./helpers.ts";

const api = await startApi();
const { send, must, join, createWorkspace, db } = api;
beforeEach(api.reset);
after(api.close);

interface Company {
  owner: Person;
  path: string;
  id: string;
  projectId: number;
  taskId: number;
  invitationId: string;
}

async function company(ownerName: string, name: string): Promise<Company> {
  const owner = await join(ownerName);
  const path = await createWorkspace(owner, name);
  const project = await must(owner, `POST ${path}/projects`, { name: "Website" });
  const task = await must(owner, `POST ${path}/tasks`, { projectId: project.id, title: `Secret of ${name}`, assigneeId: owner.id });
  const invitation = await must(owner, `POST ${path}/invitations`, { email: `guest-of-${ownerName}@example.com` });
  return { owner, path, id: path.split("/")[2]!, projectId: project.id, taskId: task.id, invitationId: invitation.id };
}

const twoCompanies = async () => [await company("karim", "Rupali Prints"), await company("sadia", "Green Courier")] as const;

// Everything that can be done inside a workspace. Add new routes here.
const requests = (path: string, { owner, projectId, taskId, invitationId }: Company): [string, unknown?][] => [
  [`GET ${path}`],
  [`PATCH ${path}`, { name: "Mine now" }],
  [`DELETE ${path}`, { name: "Rupali Prints" }],
  [`POST ${path}/transfer`, { userId: owner.id }],
  [`GET ${path}/members`],
  [`PATCH ${path}/members/${owner.id}`, { role: "member" }],
  [`DELETE ${path}/members/${owner.id}`],
  [`GET ${path}/invitations`],
  [`POST ${path}/invitations`, { email: "friend@example.com" }],
  [`DELETE ${path}/invitations/${invitationId}`],
  [`GET ${path}/projects`],
  [`POST ${path}/projects`, { name: "Break-in" }],
  [`DELETE ${path}/projects/${projectId}`],
  [`GET ${path}/tasks`],
  [`POST ${path}/tasks`, { projectId, title: "Break-in" }],
  [`PATCH ${path}/tasks/${taskId}`, { status: "done" }],
  [`DELETE ${path}/tasks/${taskId}`],
];

test("a stranger gets the same 404 everywhere, as if the workspace didn't exist", async () => {
  const [prints, courier] = await twoCompanies();
  const nowhere = `/workspaces/${crypto.randomUUID()}`;
  for (const [i, [request, body]] of requests(prints.path, prints).entries()) {
    const real = await send(courier.owner, request, body);
    const invented = await send(courier.owner, ...(requests(nowhere, prints)[i] as [string, unknown?]));
    assert.equal(real.status, 404, request);
    assert.deepEqual(real.body, invented.body, request);
  }
  assert.equal((await send(courier.owner, "GET /workspaces/not-a-uuid")).status, 404);
  assert.equal((await must(prints.owner, `GET ${prints.path}/tasks`)).length, 1);
});

test("ids from another workspace find nothing in your own", async () => {
  const [prints, courier] = await twoCompanies();
  const withIds = requests(courier.path, prints).filter(([request]) =>
    /\/(members|invitations|projects|tasks)\/|POST .*\/(tasks|transfer)$/.test(request),
  );
  assert.equal(withIds.length, 8);
  for (const [request, body] of withIds) assert.equal((await send(courier.owner, request, body)).status, 404, request);

  const assign = { assigneeId: prints.owner.id };
  assert.equal((await send(courier.owner, `PATCH ${courier.path}/tasks/${courier.taskId}`, assign)).status, 422);
  assert.deepEqual(await must(courier.owner, `GET ${courier.path}/tasks?assigneeId=${prints.owner.id}`), []);
  assert.equal((await must(prints.owner, `GET ${prints.path}/tasks`))[0].status, "open");
});

test("every list shows only what belongs to the workspace", async () => {
  const [, { owner, path, projectId, taskId }] = await twoCompanies();
  const list = async (what: string, field: string) => (await must(owner, `GET ${path}/${what}`)).map((one: any) => one[field]);
  assert.deepEqual(await list("members", "name"), ["sadia"]);
  assert.deepEqual(await list("invitations", "email"), ["guest-of-sadia@example.com"]);
  assert.deepEqual(await list("projects", "id"), [projectId]);
  assert.deepEqual(await list("tasks", "id"), [taskId]);
});

test("two companies can use the same name for a project, but one company can't use it twice", async () => {
  const [prints] = await twoCompanies();
  assert.equal((await send(prints.owner, `POST ${prints.path}/projects`, { name: "Website" })).body.error.code, "name_taken");
});

test("wall 1: every query names its workspace, even without help from the database", async () => {
  const [prints, courier] = await twoCompanies();
  // Without inWorkspace, so row-level security doesn't step in.
  const scope: Scope = { tx: db, workspaceId: courier.id };
  assert.deepEqual((await taskQueries.list(scope, {})).map(({ title }) => title), ["Secret of Green Courier"]);
  assert.deepEqual(await taskQueries.list(scope, { projectId: prints.projectId }), []);
  assert.equal(await taskQueries.change(scope, prints.taskId, { title: "Changed" }), undefined);
  assert.equal(await taskQueries.remove(scope, prints.taskId), false);
  assert.deepEqual((await projectQueries.list(scope)).map(({ id }) => id), [courier.projectId]);
  assert.equal(await projectQueries.remove(scope, prints.projectId), false);
});

test("wall 2: the keys refuse a task that would connect two workspaces", async () => {
  const [prints, courier] = await twoCompanies();
  const add = (values: { projectId: number; assigneeId?: string }) =>
    db.insert(tasks).values({ workspaceId: courier.id, title: "Mixed up", ...values }).then(() => "", brokenRule);
  assert.equal(await add({ projectId: prints.projectId }), "tasks_project");
  assert.equal(await add({ projectId: courier.projectId, assigneeId: prints.owner.id }), "tasks_assignee");
});

test("wall 3: PostgreSQL hides other workspaces from a query that forgot them", async () => {
  const [prints, courier] = await twoCompanies();
  const inCourier = <Result>(work: (scope: Scope) => Promise<Result>) => inWorkspace(db, courier.id, work);

  assert.deepEqual((await inCourier(({ tx }) => tx.select().from(tasks))).map(({ id }) => id), [courier.taskId]);
  assert.deepEqual((await inCourier(({ tx }) => tx.select().from(projects))).map(({ id }) => id), [courier.projectId]);
  assert.equal((await inCourier(({ tx }) => tx.update(tasks).set({ status: "done" }).returning())).length, 1);
  assert.equal((await inCourier(({ tx }) => tx.delete(projects).where(eq(projects.id, prints.projectId)).returning())).length, 0);
  await assert.rejects(inCourier(({ tx }) => tx.insert(projects).values({ workspaceId: prints.id, name: "Break-in" })));
  // This role can't read passwords either.
  await assert.rejects(inCourier(({ tx }) => tx.select().from(users)));
});

test("the current workspace ends with its transaction, also when many requests run at once", async () => {
  const [prints, courier] = await twoCompanies();
  const answers = await Promise.all(
    Array.from({ length: 20 }, async (_, i) => {
      const { owner, path } = i % 2 ? prints : courier;
      return (await must(owner, `GET ${path}/tasks`)).map((one: any) => one.title);
    }),
  );
  answers.forEach((titles, i) => assert.deepEqual(titles, [i % 2 ? "Secret of Rupali Prints" : "Secret of Green Courier"]));
  // Outside a workspace, the program is itself again.
  assert.equal((await db.select().from(tasks)).length, 2);
});
