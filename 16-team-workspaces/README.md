# Team workspaces

[English](README.md) | [বাংলা](README.bn.md)

The API of a task board that many companies share. Each company has its own workspace with a team, roles and invitations. A printing shop and a courier service use the same program and the same database, and neither can see the work of the other.

It's written in TypeScript with Express, PostgreSQL and [Drizzle](https://orm.drizzle.team/).

**Step 4 of the [learning path](../LEARNING-PATH.md#step-4-a-complete-backend).** Read first: [Express API with login](../15-express-auth-api/README.md) and [Drizzle ORM](../11-drizzle-orm/README.md).

## How to run

You need [Node.js](https://nodejs.org/) 22.18 or newer. You don't have to install PostgreSQL: by default the project uses [PGlite](https://pglite.dev/), a real PostgreSQL inside Node.js.

```bash
cd 16-team-workspaces
npm install
npm run demo
```

The demo plays a short story with real requests. Two companies start, a team comes together, a stranger tries to look inside, somebody leaves and the owner hands over the company. Each line shows who asked for what, and what the API answered:

```text
4. The other company tries the same addresses
  Sadia: GET /workspaces/f982…/tasks → 404 This workspace was not found.
  Sadia: PATCH /workspaces/2cb2…/tasks/1 → 404 This task was not found.
```

Open [`src/demo.ts`](src/demo.ts) next to it and change the story.

To run it as a real server that keeps its data in the `data/` folder:

```bash
npm run migrate
npm start
```

## Commands

| Command | What it does |
|---|---|
| `npm run demo` | Plays the story with a database in memory |
| `npm run migrate` | Creates or updates the tables |
| `npm start` | Starts the API at `http://localhost:4000/api` |
| `npm run dev` | Starts it, and starts again after each change |
| `npm run generate` | Writes a migration after you change the schema |
| `npm run check` | Checks the types |
| `npm test` | Runs the tests with a database in memory |

## Who may do what

| Action | Owner | Admin | Member |
|---|---|---|---|
| Work on tasks | Yes | Yes | Yes |
| Leave the workspace | After handing over | Yes | Yes |
| Add and delete projects | Yes | Yes | No |
| Invite, change and remove members | Yes | Yes | No |
| Invite, change and remove admins | Yes | No | No |
| Rename the workspace | Yes | Yes | No |
| Hand over or delete the workspace | Yes | No | No |

## The API

All addresses begin with `/api`. Send the token from the login as `Authorization: Bearer <token>`.

| Address | Methods | What it does |
|---|---|---|
| `/accounts/register`, `/accounts/login`, `/accounts/logout` | `POST` | A small login |
| `/accounts/me` | `GET` | Shows your own account |
| `/workspaces` | `GET`, `POST` | Lists your workspaces, or creates one |
| `/workspaces/{id}` | `GET`, `PATCH`, `DELETE` | Shows, renames or deletes one |
| `/workspaces/{id}/transfer` | `POST` | Hands it over to another member |
| `/workspaces/{id}/members` | `GET` | Lists the team |
| `/workspaces/{id}/members/{userId}` | `PATCH`, `DELETE` | Changes a role, removes somebody, or lets you leave |
| `/workspaces/{id}/invitations` | `GET`, `POST` | Lists open invitations, or invites somebody |
| `/workspaces/{id}/invitations/{invitationId}` | `DELETE` | Withdraws an invitation |
| `/invitations/accept` | `POST` | Joins a workspace with the token from the mail |
| `/workspaces/{id}/projects` | `GET`, `POST` | Lists or adds projects |
| `/workspaces/{id}/projects/{projectId}` | `DELETE` | Deletes a project with its tasks |
| `/workspaces/{id}/tasks` | `GET`, `POST` | Lists or adds tasks. Filters: `projectId`, `status`, `assigneeId` |
| `/workspaces/{id}/tasks/{taskId}` | `PATCH`, `DELETE` | Changes or deletes a task |

## The tables

```mermaid
erDiagram
    users ||--o{ sessions : "logs in with"
    users ||--o{ members : "joins as"
    workspaces ||--|{ members : "has"
    workspaces ||--o{ projects : "owns"
    members ||--o{ invitations : "sends"
    projects ||--o{ tasks : "contains"
    members |o--o{ tasks : "works on"

    users {
        uuid id PK
        text name
        text email UK
        text password_hash
    }
    sessions {
        text token_hash PK
        uuid user_id FK
        timestamptz expires_at
    }
    workspaces {
        uuid id PK
        text name
    }
    members {
        uuid workspace_id PK, FK
        uuid user_id PK, FK
        text role
    }
    invitations {
        uuid id PK
        uuid workspace_id FK
        uuid invited_by FK
        text email
        text role
        text token_hash UK
        timestamptz expires_at
    }
    projects {
        integer id PK
        uuid workspace_id FK
        text name
    }
    tasks {
        integer id PK
        uuid workspace_id FK
        integer project_id FK
        uuid assignee_id FK
        text title
        text status
    }
```

[ER Diagrams](../14-postgresql/CONCEPTS.md#er-diagrams) explains how to read the lines.

## Read the code in this order

1. [`src/db/schema.ts`](src/db/schema.ts): the tables. Look for `workspaceId` and see how often it is part of a key.
2. [`src/features/workspaces/guard.ts`](src/features/workspaces/guard.ts) and [`permissions.ts`](src/features/workspaces/permissions.ts): who gets in, and who may do what.
3. [`src/features/workspaces/workspaces.routes.ts`](src/features/workspaces/workspaces.routes.ts): how one guard protects everything below it.
4. [`src/db/client.ts`](src/db/client.ts) and [`src/features/tasks/tasks.repository.ts`](src/features/tasks/tasks.repository.ts): how a query stays inside one workspace.
5. [`src/features/invitations/invitations.service.ts`](src/features/invitations/invitations.service.ts): how people come in.
6. [`src/features/members/members.service.ts`](src/features/members/members.service.ts) and [`workspaces.service.ts`](src/features/workspaces/workspaces.service.ts): how they leave, and how the owner changes.
7. [`tests/isolation.test.ts`](tests/isolation.test.ts): what happens when one company tries to get into another.

## Files

| File | What it contains |
|---|---|
| `src/db/` | The tables, the connection and `inWorkspace` |
| `src/features/accounts/` | A small login |
| `src/features/workspaces/` | Workspaces, the guard and the permissions |
| `src/features/members/`, `src/features/invitations/` | The team |
| `src/features/projects/`, `src/features/tasks/` | The work, always inside one workspace |
| `src/shared/` | Errors, mail and checks that every feature uses |
| `src/app.ts`, `src/server.ts` | Put the parts together and start the server |
| `src/demo.ts` | The story |
| `drizzle/` | Migrations. The second one adds row-level security |
| `advanced/` | The code of the advanced lessons: plan limits, fair use, audit log, outbox and export. The API doesn't use it |
| `tests/` | 31 tests with a real API and database |
| `CONCEPTS.md` | Every idea used here, explained |

## Try it

1. In `src/demo.ts`, let Sadia change the name of the printing shop with `PATCH`. Which status code comes back, and why isn't it `403`?
2. In `src/features/workspaces/permissions.ts`, allow members to edit projects. Run the demo again and look at chapter 3.
3. In `src/features/tasks/tasks.repository.ts`, remove `eq(tasks.workspaceId, workspaceId),` from `list`, and run `npm test`. One wall is broken, and a test notices. Still nobody sees foreign tasks, because row-level security filters them. Undo the change afterwards.

## Use a real PostgreSQL server

1. [Install PostgreSQL](https://www.postgresql.org/download/) 17 or newer, and create an empty database with `createdb -U postgres teams`.
2. Copy `.env.example` to `.env`, and set `DATABASE_URL=postgres://postgres:YOUR-PASSWORD@localhost:5432/teams`.
3. Run `npm run migrate` and `npm start` again.

The migration creates a database role called `workspace_data`. If you use another user than `postgres`, that user needs the right to create roles.

## Use it in your project

Copy this folder, and replace projects and tasks with your own features. For each new table:

1. Add `workspaceId`, and include it in every foreign key and every `unique`.
2. Write its queries with a `Scope`, and call them with `inWorkspace`.
3. Add a policy in a new migration. `npx drizzle-kit generate --custom` creates an empty one.
4. Add its routes to the list in `tests/isolation.test.ts`.

The login here is small on purpose. Before real people use it, take the login from [Express API with login](../15-express-auth-api/README.md), with its limits on wrong passwords and its way to choose a new one. Also write a `Mailer` for a real mail service, because this one only prints to the terminal.

---

**Next:** [Docker](../12-docker/README.md), or go back to the [learning path](../LEARNING-PATH.md).
