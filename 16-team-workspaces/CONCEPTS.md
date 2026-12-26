# Team workspaces: concepts

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

Many products are sold to companies, and each company brings a team. These concepts come from a task board that several companies share. A printing shop and a courier service use the same program and the same database, and neither ever sees the work of the other.

<!-- contents -->
**Beginner:** [SaaS, Tenants and Workspaces](#saas-tenants-and-workspaces) · [From Requirements to Tables](#from-requirements-to-tables) · [Three Ways to Separate Data](#three-ways-to-separate-data) · [Membership](#membership) · [Creating a Workspace](#creating-a-workspace) · [Switching Workspaces](#switching-workspaces)

**Intermediate:** [The Workspace Guard](#the-workspace-guard) · [Roles Inside a Workspace](#roles-inside-a-workspace) · [The Scoping Rule](#the-scoping-rule) · [Keys That Include the Workspace](#keys-that-include-the-workspace) · [Row-Level Security](#row-level-security) · [Inviting People](#inviting-people) · [Accepting an Invitation](#accepting-an-invitation) · [Removing a Member](#removing-a-member) · [Handing Over Ownership](#handing-over-ownership) · [Deleting a Workspace](#deleting-a-workspace) · [Fast Queries for Many Workspaces](#fast-queries-for-many-workspaces) · [Testing the Walls](#testing-the-walls)

**Advanced:** [The Limits of a Plan](#the-limits-of-a-plan) · [Fair Use for Every Workspace](#fair-use-for-every-workspace) · [The Audit Log](#the-audit-log) · [The Transactional Outbox](#the-transactional-outbox) · [Exporting a Workspace](#exporting-a-workspace)
<!-- /contents -->

## SaaS, Tenants and Workspaces
<!-- id: saas-and-tenants; level: beginner -->

**SaaS** (software as a service) means that customers don't install a program. They open a website, and you run one program for all of them.

Each customer is a **tenant**, like a family in an apartment building. Everybody shares the house, but every flat has its own door and its own key. In a product for teams, such a flat is often called a **workspace**.

A program that serves many tenants is called **multi-tenant**. It's cheaper to run and to update than one copy for each customer. In return, you have to build the walls yourself.

<!-- example -->
### Real-world example: a workspace in the database

```ts src/db/schema.ts
export const workspaces = pgTable("workspaces", {
  id: uuid().primaryKey().defaultRandom(),
  name: text().notNull(),
  createdAt: moment("created_at").notNull().defaultNow(),
});
```

One row is one company. Everything else in the product points to such a row.

<!-- mistake -->
### Common mistake: adding workspaces later

A product often starts with "one user, one list". When the first team arrives, every table, query and address has to change. If your customers may be teams one day, create a workspace for each new person from the start.

## From Requirements to Tables
<!-- id: from-requirements-to-tables; level: beginner -->

Before you write code, write down in plain sentences what the product must do. Then look for two things:

- **Nouns** become tables: company, person, project, task, invitation.
- **Words like "belongs to"** become keys: a task belongs to a project.

| Requirement | What it means for the tables |
|---|---|
| A person can work for several companies | People and companies are connected by a table of their own |
| Every company has exactly one owner | The role stands next to the membership, with a rule for "one owner" |
| People come in by invitation | Invitations are rows that wait, and that can end |
| When somebody leaves, the work stays | A task can exist without a person |

Draw the result as an [ER diagram](../14-postgresql/CONCEPTS.md#er-diagrams) before you create anything. The [README](README.md#the-tables) shows the one for this project.

<!-- example -->
### Real-world example: a requirement that became a column

```ts src/db/schema.ts
    title: text().notNull(),
    status: text({ enum: ["open", "done"] }).notNull().default("open"),
    assigneeId: uuid("assignee_id"),
```

`title` and `status` are `notNull()`, but `assigneeId` isn't. That one missing word says: "a task can wait for somebody".

<!-- mistake -->
### Common mistake: asking only about the good days

"What happens when the owner leaves?" is easy to answer on paper. It's hard to answer when a customer calls and nobody can open the workspace any more.

## Three Ways to Separate Data
<!-- id: isolation-models; level: beginner -->

How do you keep the data of many companies apart? There are three common ways:

| Way | Separation | Work for you | Good for |
|---|---|---|---|
| **A database for each tenant** | Strongest | Every update runs in every database | A few large customers, such as banks |
| **A schema for each tenant** | Strong | Many copies of the same tables | Some dozens of customers |
| **Shared tables** with a `workspace_id` | As good as your code | One set of tables | Many small and medium customers |

This project uses shared tables, like most young products. Because the walls depend on your code, it builds three of them: [the scoping rule](#the-scoping-rule), [keys that include the workspace](#keys-that-include-the-workspace) and [row-level security](#row-level-security).

<!-- example -->
### Real-world example: the column that separates everything

```ts src/db/schema.ts
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    name: text().notNull(),
  },
```

Projects and tasks both have this column, and it can never be empty.

<!-- mistake -->
### Common mistake: leaving the column out because you could look it up

A task belongs to a project, and the project knows its workspace. So why store it twice? Because then every query about tasks needs a join just to be safe, and one day somebody forgets it.

## Membership
<!-- id: membership; level: beginner -->

One person can belong to many workspaces, and one workspace has many people. That is a **many-to-many** relation, so it gets a table of its own: `members`.

The role belongs in this table too. Sadia owns a courier service and helps at the printing shop. That is one person with two roles.

<!-- example -->
### Real-world example: the table in the middle

```ts src/db/schema.ts
    role: text({ enum: ["owner", "admin", "member"] }).notNull(),
    joinedAt: moment("joined_at").notNull().defaultNow(),
  },
  (table) => [
    primaryKey({ columns: [table.workspaceId, table.userId] }),
```

The primary key is the pair of workspace and person. So nobody can be in the same workspace twice.

<!-- mistake -->
### Common mistake: a role on the user

If `users` has a column `role`, an admin of one company is an admin everywhere. Keep roles for the whole platform, such as your own support team, apart from the roles inside a workspace.

## Creating a Workspace
<!-- id: creating-a-workspace; level: beginner -->

Creating a workspace changes two tables: `workspaces` gets the company, and `members` gets its first person, the owner. If the program stops between the two, there is a workspace that nobody can open.

So both steps belong in one [transaction](../14-postgresql/CONCEPTS.md#transactions-and-locks): either both happen, or neither.

<!-- example -->
### Real-world example: a company and its owner

```ts src/features/workspaces/workspaces.service.ts
  return db.transaction(async (tx) => {
    const [workspace] = await tx.insert(workspaces).values({ name }).returning();
    await tx.insert(members).values({ workspaceId: workspace!.id, userId, role: "owner" });
    return { ...workspace!, role: "owner" };
  });
```

Both steps use `tx` and not `db`. Otherwise they wouldn't be part of the transaction.

<!-- mistake -->
### Common mistake: letting the client choose the owner

The owner is the person who is logged in. If the request contained an `ownerId`, anybody could create workspaces in the name of others.

## Switching Workspaces
<!-- id: switching-workspaces; level: beginner -->

Somebody with two companies has to say which one they mean. This API reads it from the address: `/workspaces/f982…/tasks`. To switch, the website simply uses another id. The server remembers nothing.

`GET /workspaces` gives the website the list for its menu, with the person's role in each one.

<!-- example -->
### Real-world example: the id is part of every address

```ts src/features/workspaces/workspaces.routes.ts
  // Everything below is inside one workspace. Nobody gets past this line without belonging to it.
  const inside = Router({ mergeParams: true });
  router.use("/:workspaceId", enterWorkspace(db), inside);
```

`mergeParams` lets the inner routes read `workspaceId` from the outer address.

<!-- mistake -->
### Common mistake: a "current workspace" on the server

Somebody opens the printing shop in one tab and the courier service in another. If the server remembers only the last one, a task lands in the wrong company. The address belongs to the tab, so it's always right.

## The Workspace Guard
<!-- id: workspace-guard; level: intermediate -->

A login says who you are. It doesn't say that you belong here. The **guard** asks that second question for every address inside a workspace. It looks for one row in `members` and finds your role at the same time.

It looks again with every request. So if somebody is removed, the very next click fails.

<!-- example -->
### Real-world example: strangers see nothing

```ts src/features/workspaces/guard.ts
    // "Not found" and not "forbidden": strangers shouldn't learn that this workspace exists.
    if (!membership) throw notFound("This workspace");
    res.locals["membership"] = membership;
    next();
```

A workspace that exists and one that was made up give exactly the same answer. A test compares the two.

<!-- mistake -->
### Common mistake: putting the role into the token

If the login token says "admin of Rupali Prints", it still says so after the person was removed. Either look it up each time, as here, or use tokens that end after a few minutes.

## Roles Inside a Workspace
<!-- id: workspace-roles; level: intermediate -->

Instead of asking "is this an admin?" in many places, ask "may this role do that?" and keep the answers in **one table**. If the rules change, you change one line.

<!-- example -->
### Real-world example: the table of permissions

```ts src/features/workspaces/permissions.ts
const ALLOWED = {
  "workspace:delete": ["owner"],
  "workspace:transfer": ["owner"],
  "workspace:rename": ["owner", "admin"],
  "members:manage": ["owner", "admin"],
  "projects:edit": ["owner", "admin"],
  "tasks:edit": ["owner", "admin", "member"],
} satisfies Record<string, Role[]>;
```

A route then says what it needs: `requirePermission("projects:edit")`. TypeScript knows all names, so it finds a typing mistake at once.

<!-- mistake -->
### Common mistake: forgetting who the change is about

"Admins may manage members" isn't enough. May an admin remove the owner? Here one more rule helps: you can only invite, change and remove people whose role is **below your own**.

## The Scoping Rule
<!-- id: scoping-rule; level: intermediate -->

The first wall is a simple rule: **every query names the workspace**. Not only lists, but also "find task 7", "change task 7" and "delete task 7". Task 7 may belong to somebody else.

People forget rules, so let TypeScript help. Every function in the repositories asks for a `Scope`, which holds the database and the workspace together. Nobody can call it without saying which workspace it's about.

<!-- example -->
### Real-world example: changing a task

```ts src/features/tasks/tasks.repository.ts
export async function change({ tx, workspaceId }: Scope, id: number, changes: TaskChanges): Promise<Task | undefined> {
  const [task] = await tx
    .update(tasks)
    .set(changes)
    .where(and(eq(tasks.workspaceId, workspaceId), eq(tasks.id, id)))
    .returning();
  return task;
}
```

With the id of a stranger's task, this finds nothing, and the answer is `404`.

<!-- mistake -->
### Common mistake: relying on ids that are hard to guess

A random UUID is hard to guess, but it isn't a secret. It appears in addresses, screenshots and emails. This project uses short numbers for tasks on purpose, so that a forgotten check shows up in the tests.

## Keys That Include the Workspace
<!-- id: workspace-keys; level: intermediate -->

The first wall protects what you read. But what if somebody creates a task in their own workspace and gives it the project of another company? A normal foreign key only checks that the project exists somewhere.

The second wall is a **composite foreign key**: the pair of workspace and project has to exist. Now the database refuses the mix.

<!-- example -->
### Real-world example: a task and its project

```ts src/db/schema.ts
    // A task can only belong to a project of the same workspace,
    foreignKey({
      name: "tasks_project",
      columns: [table.workspaceId, table.projectId],
      foreignColumns: [projects.workspaceId, projects.id],
    }).onDelete("cascade"),
```

The same trick makes sure that only members of the workspace can get a task.

<!-- mistake -->
### Common mistake: `unique` for the whole product

`unique` on the name of a project means that only one company in the world can have a "Website". Include the workspace here too: `unique("projects_name").on(table.workspaceId, table.name)`.

## Row-Level Security
<!-- id: row-level-security; level: intermediate -->

The third wall stands in PostgreSQL itself. With **row-level security** (RLS), you give a table a rule about which rows are visible. If a query forgets the `WHERE`, the rows of other companies still don't appear.

Two things have to happen before each piece of work: the program says which workspace is current, and it switches to a role that has to obey the rule. The owner of a table and superusers don't have to.

<!-- example -->
### Real-world example: entering a workspace

```ts src/db/client.ts
  return db.transaction(async (tx) => {
    // PostgreSQL now hides the rows of every other workspace. See drizzle/0001_row-level-security.sql.
    // Both settings end with the transaction, so the next request can't inherit them.
    await tx.execute(sql`SELECT set_config('app.workspace_id', ${workspaceId}, true)`);
    await tx.execute(sql`SET LOCAL ROLE workspace_data`);
    return work({ tx, workspaceId });
  });
```

The rule itself is short:

```sql drizzle/0001_row-level-security.sql
CREATE POLICY one_workspace ON tasks TO workspace_data
  USING (workspace_id = current_setting('app.workspace_id')::uuid);
```

<!-- mistake -->
### Common mistake: a setting that outlives the request

Connections come from a pool and are used again. Without `true` in `set_config` and without `LOCAL`, the next visitor on this connection would be in the wrong company.

## Inviting People
<!-- id: inviting-people; level: intermediate -->

An invitation is a row that waits: for this address, with this role, until this day. The person gets a link with a long random **token**. The database keeps only its hash, as with a [forgotten password](../15-express-auth-api/CONCEPTS.md#a-forgotten-password).

An invitation can end in four ways: somebody accepts it, somebody withdraws it, a newer one replaces it, or seven days go by.

<!-- example -->
### Real-world example: inviting again

```ts src/features/invitations/invitations.service.ts
  // A second invitation replaces the first, so only the newest link works.
  const [invitation] = await db
    .insert(invitations)
    .values({ ...values, workspaceId: me.workspaceId, email })
    .onConflictDoUpdate({ target: [invitations.workspaceId, invitations.email], set: values })
    .returning(PUBLIC);
```

This works because the table allows one invitation for each address in a workspace.

<!-- mistake -->
### Common mistake: telling the inviter too much

"This person has no account yet" sounds helpful. But then anybody can create a workspace and test which addresses use your product. The answer here is the same for every address outside the workspace.

## Accepting an Invitation
<!-- id: accepting-an-invitation; level: intermediate -->

The guard can't protect this address, because the person doesn't belong to the workspace yet. So accepting has checks of its own:

1. The person is logged in.
2. The token is right, and the seven days aren't over.
3. The invitation was sent to **this person's address**.

The third check matters when a mail is forwarded. Without it, anybody who gets the link gets in.

<!-- example -->
### Real-world example: finding and using it in one step

```ts src/features/invitations/invitations.service.ts
      .delete(invitations)
      .where(
        and(
          eq(invitations.tokenHash, hashSecret(token)),
          eq(invitations.email, user.email),
          gt(invitations.expiresAt, sql`now()`),
        ),
      )
      .returning();
```

The new member is added in the same transaction. So the invitation can't be used up without anybody joining.

<!-- mistake -->
### Common mistake: a role in the link

If the link says `?role=member`, somebody will change it to `admin`. The link carries only the token. Everything else stands in the database.

## Removing a Member
<!-- id: removing-a-member; level: intermediate -->

Removing somebody sounds like one `DELETE`. But look at what else this person has:

- **Tasks:** they belong to the company, so they stay and wait for somebody else.
- **Open invitations:** they end. Otherwise someone could invite their second address, be removed, and come back.
- **Work for other companies:** it stays as it is.

Leaving is the same action, only that people do it to themselves.

<!-- example -->
### Real-world example: keeping the tasks

```ts src/features/members/members.service.ts
    // The work belongs to the company, so the tasks stay and wait for somebody else.
    await tx
      .update(tasks)
      .set({ assigneeId: null })
      .where(and(eq(tasks.workspaceId, me.workspaceId), eq(tasks.assigneeId, userId)));
    await tx.delete(members).where(oneMember(me.workspaceId, userId));
```

The invitations need no code here. Their foreign key says `onDelete("cascade")`.

<!-- mistake -->
### Common mistake: deleting the user

The person still has an account and may work for others. Delete the row in `members`, never the one in `users`.

## Handing Over Ownership
<!-- id: handing-over-ownership; level: intermediate -->

A workspace has exactly one owner, always. That gives us two rules:

- The owner can't leave or be removed. They have to hand over first.
- Handing over is one step: the old owner becomes an admin, and the new one takes over.

<!-- example -->
### Real-world example: two changes, or none

```ts src/features/workspaces/workspaces.service.ts
    // The old owner steps down first, because the database allows only one owner.
    const [previous] = await setRole(tx, userId, "owner", "admin");
    if (!previous) throw forbidden("You don't own this workspace any more.");
    // An error here undoes the first step too, so the workspace always has an owner.
    const [next] = await setRole(tx, nextOwnerId, undefined, "owner");
    if (!next) throw notFound("This member");
```

If the new owner left a second ago, the last line throws an error, and the old owner stays the owner.

<!-- mistake -->
### Common mistake: trusting the code alone for "only one"

Two clicks at the same moment can lead to two owners. An index prevents it, whatever the code does: `uniqueIndex("members_one_owner")` counts only the rows with `role = 'owner'`.

## Deleting a Workspace
<!-- id: deleting-a-workspace; level: intermediate -->

One request can delete the work of a whole company. So three things protect it: only the owner may do it, the owner has to write the name of the workspace, and it happens in one transaction.

With `onDelete: "cascade"`, the database also deletes what belongs to the workspace. You don't have to remember every table.

<!-- example -->
### Real-world example: the right order

```ts src/features/workspaces/workspaces.service.ts
  await db.transaction(async (tx) => {
    // Projects and their tasks go first. Otherwise the tasks would still hold on to the members.
    await tx.delete(projects).where(eq(projects.workspaceId, workspaceId));
    await tx.delete(workspaces).where(eq(workspaces.id, workspaceId));
  });
```

Without the first line, PostgreSQL stops: it tries to delete a member who still has a task.

<!-- mistake -->
### Common mistake: no way back

Many products only mark a workspace as deleted and really delete it after 30 days, because people change their minds. If you promise such a time, also write the program that cleans up afterwards.

## Fast Queries for Many Workspaces
<!-- id: many-workspaces; level: intermediate -->

With shared tables, the tasks of all companies are in one place. If a thousand companies have a thousand tasks each, a query for one of them must not read a million rows.

An [index](../14-postgresql/CONCEPTS.md#indexes-and-explain) helps if it **begins with the workspace**. It's like a phone book that is sorted by city first and then by name.

<!-- example -->
### Real-world example: the index for the board

```ts src/db/schema.ts
    index("tasks_board_idx").on(table.workspaceId, table.projectId, table.status),
    index("tasks_assignee_idx").on(table.workspaceId, table.assigneeId),
```

The first one serves "the open tasks of this project". The second serves "the tasks of this person".

<!-- mistake -->
### Common mistake: one customer slows down all the others

Everybody shares the same database. If one company starts a huge export, the others wait. This is called the **noisy neighbor** problem. Limit how much one request can fetch, and how many requests one workspace can send.

## Testing the Walls
<!-- id: testing-the-walls; level: intermediate -->

For a shared product, the most important test is this: company A tries everything with company B, and nothing works.

The tests have a list with every request that is possible inside a workspace. One test sends all of them as a stranger. Another sends them from the person's own workspace, but with ids from somebody else's.

<!-- example -->
### Real-world example: trying every door

```ts tests/isolation.test.ts
  for (const [i, [request, body]] of requests(prints.path, prints).entries()) {
    const real = await send(courier.owner, request, body);
    const invented = await send(courier.owner, ...(requests(nowhere, prints)[i] as [string, unknown?]));
    assert.equal(real.status, 404, request);
    assert.deepEqual(real.body, invented.body, request);
  }
```

Each wall also has a test of its own. Otherwise a broken wall would hide behind the other two.

<!-- mistake -->
### Common mistake: testing with only one company

With one workspace in the database, a query without `WHERE` gives the right answer. Always create two, with the same names and different owners.

## The Limits of a Plan
<!-- id: plan-limits; level: advanced -->

Many products have a free **plan** with limits, for example three people for each workspace. The check looks easy: count the members, and add the new one if there is room.

But two people may accept their invitations at the same moment. Both requests count two members, both see a free seat, and in the end there are four people. This is a [race condition](../15-express-auth-api/CONCEPTS.md#two-requests-at-once). A unique index can't prevent it, because it can't count to three.

So the requests have to queue. The first one **locks** the row of the workspace with `FOR UPDATE`. The second one waits there until the first has finished, and only then does it count. Other companies don't wait, because each workspace has a row of its own.

<!-- example -->
### Real-world example: claiming a seat

```ts advanced/plan-limits.ts
// Call it in the same transaction that adds the person.
export async function claimSeat(tx: Database, workspaceId: string, seats = FREE_SEATS): Promise<void> {
  // Locks the workspace: a second request waits here until this transaction ends.
  const [workspace] = await tx.select().from(workspaces).where(eq(workspaces.id, workspaceId)).for("update");
  if (!workspace) throw notFound("This workspace");

  const taken = await tx.$count(members, eq(members.workspaceId, workspaceId));
  if (taken >= seats) throw conflict("plan_full", `This plan has room for ${seats} people.`);
}
```

If the plan is full, the error ends the transaction and nothing is saved. So the invitation still works after the company has moved to a bigger plan.

<!-- mistake -->
### Common mistake: checking only when somebody is invited

One seat is free, and three invitations are open. If the program checks only while inviting, all three people get in. Check the limit where the number really changes: when a person joins. A check during the invitation is only a friendly hint.

## Fair Use for Every Workspace
<!-- id: noisy-neighbors; level: advanced -->

All companies share one server. If a courier service sends thousands of requests with a script, the printing shop has to wait. This is the noisy neighbor problem.

A [limit for each IP address](../15-express-auth-api/CONCEPTS.md#rate-limits-and-security-headers) protects the login, but it doesn't solve this:

| Situation | Limit for each IP address | Limit for each workspace |
|---|---|---|
| Two companies share one internet connection | They use up each other's limit | Each has its own |
| One company sends from ten computers | It gets ten limits | It gets one |

So count the requests of each workspace too. Above the limit, the answer is `429`, and the header `Retry-After` says how many seconds to wait.

<!-- example -->
### Real-world example: 300 requests per minute

```ts advanced/fair-use.ts
export function fairUse({ limit = 300, seconds = 60 } = {}): RequestHandler {
  const windows = new Map<string, { used: number; endsAt: number }>();

  return (req, res, next) => {
    const { workspaceId } = currentMembership(res);
    const now = Date.now();
    let window = windows.get(workspaceId);
    if (!window || window.endsAt <= now) {
      window = { used: 0, endsAt: now + seconds * 1000 };
      windows.set(workspaceId, window);
    }

    window.used += 1;
    if (window.used > limit) {
      res.set("Retry-After", String(Math.ceil((window.endsAt - now) / 1000)));
      throw new AppError(429, "too_many_requests", "This workspace has sent too many requests. Please wait a moment.");
    }
    next();
  };
}
```

This code stands behind [the guard](#the-workspace-guard). In front of it, strangers could use up a company's limit, because the id of a workspace isn't a secret.

<!-- mistake -->
### Common mistake: a separate counter on every server

These numbers are kept in the memory of one server. With three servers, each one counts for itself, and a company gets three times as much. As soon as you run several servers, keep the numbers in one place that all of them reach, such as Redis.

## The Audit Log
<!-- id: audit-log; level: advanced -->

"Who marked this order as done?" Sooner or later, a customer asks such a question. An **audit log** has the answer: one line for each important action, with the person, the action and the time.

Three rules make it reliable:

- **The same transaction.** The change and its line are saved together, so neither exists without the other.
- **Only adding.** Inside a workspace, the program gets `GRANT SELECT, INSERT` on this table. PostgreSQL refuses `UPDATE` and `DELETE`.
- **Only your own.** [Row-level security](#row-level-security) hides the lines of other companies.

<!-- example -->
### Real-world example: changing a task leaves a line

```ts advanced/audit-log.ts
export async function changeTask(db: Database, me: Membership, id: number, changes: tasks.TaskChanges): Promise<Task> {
  return inWorkspace(db, me.workspaceId, async (scope) => {
    const task = await tasks.change(scope, id, changes);
    if (!task) throw notFound("This task");
    // The same transaction: if this line can't be saved, the task doesn't change either.
    await record(scope, me.userId, "task.changed", { id, ...changes });
    return task;
  });
}
```

`me` comes from the login and not from the request. Otherwise somebody could act in the name of a colleague.

<!-- mistake -->
### Common mistake: a program that owns its log

The owner of a table can always change it, whatever you have granted. This practice project uses one database user for everything. On a real server, let a second user create the tables, and give the program only the rights it needs. Then somebody who takes over the program can't wipe out the traces.

## The Transactional Outbox
<!-- id: outbox; level: advanced -->

When a print job is done, the courier's system should hear about it through a **webhook**, a request to an address of theirs. But a transaction can't include the network. If you save first and the server stops, the message is lost. If you send first and saving fails, you have reported something that never happened.

The **transactional outbox** solves this in two parts:

1. The change and its message are saved in one transaction. The message waits as a row in the table `outbox`.
2. A **worker**, a small program in the background, takes the waiting rows, sends them and marks them as sent.

Emails can go the same way.

<!-- example -->
### Real-world example: the worker sends one message

```ts advanced/outbox.ts
    const [message] = await tx
      .select()
      .from(outbox)
      .where(and(isNull(outbox.sentAt), lte(outbox.tryAt, sql`now()`)))
      .orderBy(asc(outbox.id))
      .limit(1)
      // A second worker skips this message and takes the next one.
      .for("update", { skipLocked: true });
    if (!message) return false;

    const sent = await send(message).then(() => true, () => false);
    const later = sql`now() + interval '1 minute' * ${2 ** message.attempts}`;
    await tx
      .update(outbox)
      .set(sent ? { sentAt: sql`now()` } : { attempts: message.attempts + 1, tryAt: later })
      .where(eq(outbox.id, message.id));
    return true;
```

If sending fails, the message stays and is due again after one minute, then after two, then after four.

<!-- mistake -->
### Common mistake: expecting each message exactly once

Sometimes a message arrives, but the answer gets lost. The worker can't know that, so it sends the message again. This is called **at-least-once delivery**. Send the `id` along, and let the receiver ignore an `id` that it has already handled.

## Exporting a Workspace
<!-- id: exporting-a-workspace; level: advanced -->

The data belongs to the customer. A company may want a copy for its own files, or take everything along when it leaves. Laws such as the European GDPR also give people a right to a copy of their data.

At the same time, one mistake here hands out a whole company. So only the owner may export, and you decide what goes in:

| In the export | Never in it |
|---|---|
| Members with name, email and role | Password hashes and sessions |
| Open invitations with address and role | Their tokens, not even as a hash |
| Projects and tasks | Other workspaces of the same people |

<!-- example -->
### Real-world example: one moment, one company

```ts advanced/export-workspace.ts
      const people = {
        members: await members.list(tx, workspaceId),
        invitations: await invitations.list(tx, workspaceId),
      };
      // From here on, row-level security hides the rows of every other company.
      const work = await inWorkspace(tx, workspaceId, async (scope) => ({
        projects: await projects.list(scope),
        tasks: await tasks.list(scope, {}),
      }));
      return { exportedAt: new Date(), workspace, ...people, ...work };
    },
    // All parts show the same moment, although other people keep working.
    { isolationLevel: "repeatable read", accessMode: "read only" },
```

With `repeatable read`, all queries see the database as it was at the start. Otherwise the file could contain a task whose project is missing.

<!-- mistake -->
### Common mistake: taking all columns and removing the secrets

Code that selects everything and then deletes `passwordHash` is right today. Next month somebody adds another secret column, and it's in the next export. Name the columns that may leave, as `PUBLIC` in `invitations.service.ts` does.
