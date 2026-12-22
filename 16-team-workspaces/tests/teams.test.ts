// Teams: who may do what, how people come in, and how they leave.
import assert from "node:assert/strict";
import { after, beforeEach, test } from "node:test";

import { sql } from "drizzle-orm";

import type { Role } from "../src/db/schema.ts";
import { can, isAbove, type Permission } from "../src/features/workspaces/permissions.ts";
import { transfer } from "../src/features/workspaces/workspaces.service.ts";
import { startApi, type Person } from "./helpers.ts";

const api = await startApi();
const { send, must, join, bring, createWorkspace, newestToken, mails, db } = api;
beforeEach(api.reset);
after(api.close);

// A workspace with one person for each role
async function team() {
  const owner = await join("karim");
  const workspace = await createWorkspace(owner, "Rupali Prints");
  const admin = await bring(owner, workspace, "nusrat", "admin");
  const member = await bring(admin, workspace, "tanvir");
  return { owner, admin, member, workspace };
}

const rolesIn = async (who: Person, workspace: string) =>
  Object.fromEntries((await must(who, `GET ${workspace}/members`)).map((one: any) => [one.name, one.role]));

test("whoever creates a workspace owns it, and it appears in their own list only", async () => {
  const [karim, sadia] = [await join("karim"), await join("sadia")];
  const created = await must(karim, "POST /workspaces", { name: "Rupali Prints" });
  assert.equal(created.role, "owner");
  assert.deepEqual(await must(karim, "GET /workspaces"), [created]);
  assert.deepEqual(await must(sadia, "GET /workspaces"), []);
  assert.equal((await send(null, "GET /workspaces")).status, 401);
});

test("one person can have a different role in each workspace", async () => {
  const [karim, sadia] = [await join("karim"), await join("sadia")];
  const prints = await createWorkspace(karim, "Rupali Prints");
  await createWorkspace(sadia, "Green Courier");
  await must(karim, `POST ${prints}/invitations`, { email: sadia.email });
  await must(sadia, "POST /invitations/accept", { token: newestToken() });

  const mine = await must(sadia, "GET /workspaces");
  assert.deepEqual(mine.map((one: any) => [one.name, one.role]), [["Green Courier", "owner"], ["Rupali Prints", "member"]]);
});

test("the table of permissions says what each role may do", () => {
  const roles: Role[] = ["owner", "admin", "member"];
  const who = (permission: Permission) => roles.filter((role) => can(role, permission));
  assert.deepEqual(who("workspace:delete"), ["owner"]);
  assert.deepEqual(who("workspace:transfer"), ["owner"]);
  assert.deepEqual(who("members:manage"), ["owner", "admin"]);
  assert.deepEqual(who("tasks:edit"), roles);
  assert.deepEqual([isAbove("owner", "admin"), isAbove("admin", "admin"), isAbove("member", "admin")], [true, false, false]);
});

test("each route asks for the right role", async () => {
  const { owner, admin, member, workspace } = await team();
  const expected: [request: string, body: unknown, owner: number, admin: number, member: number][] = [
    [`GET ${workspace}`, undefined, 200, 200, 200],
    [`GET ${workspace}/members`, undefined, 200, 200, 200],
    [`GET ${workspace}/invitations`, undefined, 200, 200, 403],
    [`POST ${workspace}/invitations`, { email: "mim@example.com" }, 201, 201, 403],
    [`PATCH ${workspace}`, { name: "Rupali Print House" }, 200, 200, 403],
    [`PATCH ${workspace}/members/${member.id}`, { role: "member" }, 204, 204, 403],
    [`DELETE ${workspace}/projects/99`, undefined, 404, 404, 403],
    [`DELETE ${workspace}/tasks/99`, undefined, 404, 404, 404],
    [`POST ${workspace}/transfer`, { userId: crypto.randomUUID() }, 404, 403, 403],
    [`DELETE ${workspace}`, { name: "wrong" }, 422, 403, 403],
  ];
  for (const [request, body, ...statuses] of expected) {
    const got = [];
    for (const person of [owner, admin, member]) got.push((await send(person, request, body)).status);
    assert.deepEqual(got, statuses, request);
  }
});

test("people can only manage roles below their own", async () => {
  const { owner, admin, member, workspace } = await team();
  const second = await bring(owner, workspace, "mim", "admin");

  // An admin can't touch the owner or another admin, and can't create new admins.
  assert.equal((await send(admin, `DELETE ${workspace}/members/${owner.id}`)).status, 409);
  assert.equal((await send(admin, `PATCH ${workspace}/members/${owner.id}`, { role: "member" })).status, 403);
  assert.equal((await send(admin, `DELETE ${workspace}/members/${second.id}`)).status, 403);
  assert.equal((await send(admin, `PATCH ${workspace}/members/${member.id}`, { role: "admin" })).status, 403);
  assert.equal((await send(admin, `PATCH ${workspace}/members/${admin.id}`, { role: "member" })).status, 403);
  assert.equal((await send(admin, `POST ${workspace}/invitations`, { email: "a@example.com", role: "admin" })).status, 403);
  assert.equal((await send(member, `DELETE ${workspace}/members/${admin.id}`)).status, 403);
  // Nobody becomes an owner this way.
  assert.equal((await send(owner, `PATCH ${workspace}/members/${member.id}`, { role: "owner" })).status, 422);

  await must(owner, `PATCH ${workspace}/members/${member.id}`, { role: "admin" });
  assert.deepEqual(await rolesIn(owner, workspace), { karim: "owner", nusrat: "admin", tanvir: "admin", mim: "admin" });
});

test("an invitation works once, and only for the invited address", async () => {
  const [karim, nusrat, sadia] = [await join("karim"), await join("nusrat"), await join("sadia")];
  const workspace = await createWorkspace(karim, "Rupali Prints");
  const invitation = await must(karim, `POST ${workspace}/invitations`, { email: "Nusrat@Example.com", role: "admin" });
  const token = newestToken();
  assert.deepEqual(Object.keys(invitation).sort(), ["email", "expiresAt", "id", "role"]);
  assert.equal(mails[0]!.to, "nusrat@example.com");

  const accept = (person: Person | null, text: string) => send(person, "POST /invitations/accept", { token: text });
  assert.equal((await accept(null, token)).status, 401);
  assert.equal((await accept(sadia, token)).status, 400);
  assert.equal((await accept(nusrat, "made-up")).status, 400);
  assert.equal((await accept(nusrat, token)).status, 200);
  assert.equal((await accept(nusrat, token)).status, 400);
  assert.deepEqual(await rolesIn(nusrat, workspace), { karim: "owner", nusrat: "admin" });
  assert.equal((await send(karim, `POST ${workspace}/invitations`, { email: nusrat.email })).status, 409);
});

test("an invitation can end: withdrawn, replaced or too old", async () => {
  const [karim, nusrat] = [await join("karim"), await join("nusrat")];
  const workspace = await createWorkspace(karim, "Rupali Prints");
  const invite = async (role: string) => {
    const { id } = await must(karim, `POST ${workspace}/invitations`, { email: nusrat.email, role });
    return { id, token: newestToken() };
  };
  const accept = async (token: string) => (await send(nusrat, "POST /invitations/accept", { token })).status;

  const first = await invite("admin");
  await must(karim, `DELETE ${workspace}/invitations/${first.id}`);
  assert.equal(await accept(first.token), 400);
  assert.equal((await send(karim, `DELETE ${workspace}/invitations/${first.id}`)).status, 404);

  const second = await invite("admin");
  const third = await invite("member");
  assert.equal((await must(karim, `GET ${workspace}/invitations`)).length, 1);
  assert.equal(await accept(second.token), 400);

  await db.execute(sql`UPDATE invitations SET expires_at = now() - interval '1 second'`);
  assert.equal(await accept(third.token), 400);
  assert.equal((await must(nusrat, "GET /workspaces")).length, 0);
  // Inviting again also starts the seven days again.
  assert.equal(await accept((await invite("member")).token), 200);
});

test("admins can't change the invitation of a future admin", async () => {
  const { owner, admin, workspace } = await team();
  const { id } = await must(owner, `POST ${workspace}/invitations`, { email: "mim@example.com", role: "admin" });
  assert.equal((await send(admin, `DELETE ${workspace}/invitations/${id}`)).status, 403);
  assert.equal((await send(admin, `POST ${workspace}/invitations`, { email: "mim@example.com" })).status, 403);
});

test("nobody keeps a back door: open invitations end with the right to invite", async () => {
  const { owner, admin, workspace } = await team();
  const guest = await join("mim");
  const invite = async (inviter: Person) => {
    await must(inviter, `POST ${workspace}/invitations`, { email: guest.email });
    return newestToken();
  };
  const accept = async (token: string) => (await send(guest, "POST /invitations/accept", { token })).status;

  const beforeDemotion = await invite(admin);
  await must(owner, `PATCH ${workspace}/members/${admin.id}`, { role: "member" });
  assert.equal(await accept(beforeDemotion), 400);

  await must(owner, `PATCH ${workspace}/members/${admin.id}`, { role: "admin" });
  const beforeRemoval = await invite(admin);
  await must(owner, `DELETE ${workspace}/members/${admin.id}`);
  assert.equal(await accept(beforeRemoval), 400);
});

test("someone who is removed loses access at once, and the tasks stay without a person", async () => {
  const { admin, member, workspace } = await team();
  const project = await must(admin, `POST ${workspace}/projects`, { name: "Wedding cards" });
  const task = { projectId: project.id, title: "Choose the paper", assigneeId: member.id };
  await must(member, `POST ${workspace}/tasks`, task);
  const other = await createWorkspace(member, "Tanvir's side job");
  const { id: projectId } = await must(member, `POST ${other}/projects`, { name: "Website" });
  await must(member, `POST ${other}/tasks`, { projectId, title: "Start", assigneeId: member.id });

  await must(admin, `DELETE ${workspace}/members/${member.id}`);
  assert.equal((await send(member, `GET ${workspace}/tasks`)).status, 404);
  assert.deepEqual((await must(admin, `GET ${workspace}/tasks`)).map((one: any) => [one.title, one.assignee]), [["Choose the paper", null]]);
  assert.equal((await send(admin, `POST ${workspace}/tasks`, task)).status, 422);
  // The work for another company is none of our business.
  assert.equal((await must(member, `GET ${other}/tasks`))[0].assignee, "tanvir");
});

test("everybody can leave, except the owner", async () => {
  const { owner, member, workspace } = await team();
  await must(member, `DELETE ${workspace}/members/${member.id}`);
  assert.equal((await send(owner, `DELETE ${workspace}/members/${owner.id}`)).body.error.code, "owner_cannot_leave");
  assert.deepEqual(await rolesIn(owner, workspace), { karim: "owner", nusrat: "admin" });
});

test("ownership goes to another member, and never disappears on the way", async () => {
  const { owner, admin, member, workspace } = await team();
  const stranger = await join("sadia");
  assert.equal((await send(owner, `POST ${workspace}/transfer`, { userId: stranger.id })).status, 404);
  assert.equal((await send(owner, `POST ${workspace}/transfer`, { userId: owner.id })).status, 422);
  assert.equal((await rolesIn(owner, workspace))["karim"], "owner");

  // Two clicks at the same moment: one of them wins.
  const answers = await Promise.all([admin, member].map(({ id }) => send(owner, `POST ${workspace}/transfer`, { userId: id })));
  assert.deepEqual(answers.map(({ status }) => status).sort(), [204, 403]);
  const roles = await rolesIn(owner, workspace);
  assert.equal(roles["karim"], "admin");
  assert.equal(Object.values(roles).filter((role) => role === "owner").length, 1);
  // A click that was on its way while the ownership changed comes too late.
  const late = { workspaceId: workspace.split("/")[2]!, userId: owner.id, role: "owner" } as const;
  await assert.rejects(transfer(db, late, member.id), { status: 403 });
  // Even a mistake in the code can't create a second owner.
  await assert.rejects(db.execute(sql`UPDATE members SET role = 'owner'`));
});

test("the owner deletes a workspace by writing its name, and nothing stays behind", async () => {
  const { owner, member, workspace } = await team();
  const other = await createWorkspace(member, "Tanvir's side job");
  for (const [person, place] of [[owner, workspace], [member, other]] as const) {
    const project = await must(person, `POST ${place}/projects`, { name: "Website" });
    await must(person, `POST ${place}/tasks`, { projectId: project.id, title: "Start", assigneeId: member.id });
  }
  await must(owner, `POST ${workspace}/invitations`, { email: "mim@example.com" });

  assert.equal((await send(owner, `DELETE ${workspace}`, { name: "Rupali" })).status, 422);
  await must(owner, `DELETE ${workspace}`, { name: "Rupali Prints" });
  assert.deepEqual((await must(member, "GET /workspaces")).map((one: any) => one.name), ["Tanvir's side job"]);
  assert.equal((await must(member, `GET ${other}/tasks`)).length, 1);
  const { rows } = await db.execute(sql`
    SELECT (SELECT count(*)::int FROM tasks) AS tasks, (SELECT count(*)::int FROM members) AS members,
           (SELECT count(*)::int FROM invitations) AS invitations`) as unknown as { rows: unknown[] };
  assert.deepEqual(rows, [{ tasks: 1, members: 1, invitations: 0 }]);
});

test("accounts: passwords and tokens are never stored or shown", async () => {
  const karim = await join("karim");
  assert.deepEqual(await must(karim, "GET /accounts/me"), { id: karim.id, name: "karim", email: karim.email });
  const { rows } = await db.execute(sql`SELECT token_hash, password_hash FROM sessions JOIN users ON users.id = user_id`) as unknown as { rows: any[] };
  assert.notEqual(rows[0].token_hash, karim.token);
  assert.match(rows[0].password_hash, /^\$2b\$/);
  assert.equal((await send(null, "POST /accounts/login", { email: karim.email, password: "wrong" })).status, 401);
  await must(karim, "POST /accounts/logout");
  assert.equal((await send(karim, "GET /accounts/me")).status, 401);
});
