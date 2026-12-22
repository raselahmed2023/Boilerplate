// The tables. Read them in three groups: people, workspaces, and the work inside a workspace.
import { sql } from "drizzle-orm";
import {
  check,
  foreignKey,
  index,
  integer,
  pgTable,
  primaryKey,
  text,
  timestamp,
  unique,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

const moment = (name: string) => timestamp(name, { withTimezone: true });

// 1. People. They exist once, however many workspaces they belong to.

export const users = pgTable("users", {
  id: uuid().primaryKey().defaultRandom(),
  name: text().notNull(),
  email: text().notNull().unique(),
  passwordHash: text("password_hash").notNull(),
});

export const sessions = pgTable("sessions", {
  tokenHash: text("token_hash").primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expiresAt: moment("expires_at").notNull(),
});

// 2. Workspaces, and who belongs to them

export const workspaces = pgTable("workspaces", {
  id: uuid().primaryKey().defaultRandom(),
  name: text().notNull(),
  createdAt: moment("created_at").notNull().defaultNow(),
});

export const members = pgTable(
  "members",
  {
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    role: text({ enum: ["owner", "admin", "member"] }).notNull(),
    joinedAt: moment("joined_at").notNull().defaultNow(),
  },
  (table) => [
    primaryKey({ columns: [table.workspaceId, table.userId] }),
    index("members_user_idx").on(table.userId),
    uniqueIndex("members_one_owner").on(table.workspaceId).where(sql`role = 'owner'`),
    check("members_role", sql`role IN ('owner', 'admin', 'member')`),
  ],
);

export const invitations = pgTable(
  "invitations",
  {
    id: uuid().primaryKey().defaultRandom(),
    workspaceId: uuid("workspace_id").notNull(),
    email: text().notNull(),
    role: text({ enum: ["admin", "member"] }).notNull(),
    tokenHash: text("token_hash").notNull().unique(),
    invitedBy: uuid("invited_by").notNull(),
    expiresAt: moment("expires_at").notNull(),
  },
  (table) => [
    unique("invitations_one_per_email").on(table.workspaceId, table.email),
    check("invitations_role", sql`role IN ('admin', 'member')`),
    // Someone who is removed takes their open invitations along.
    foreignKey({
      name: "invitations_invited_by",
      columns: [table.workspaceId, table.invitedBy],
      foreignColumns: [members.workspaceId, members.userId],
    }).onDelete("cascade"),
  ],
);

// 3. The work. Every table has a workspace_id, and every key includes it.

export const projects = pgTable(
  "projects",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    name: text().notNull(),
  },
  (table) => [
    // Two companies may both have a project called "Website".
    unique("projects_name").on(table.workspaceId, table.name),
    // The tasks below refer to this pair.
    unique("projects_workspace_id").on(table.workspaceId, table.id),
  ],
);

export const tasks = pgTable(
  "tasks",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    workspaceId: uuid("workspace_id").notNull(),
    projectId: integer("project_id").notNull(),
    title: text().notNull(),
    status: text({ enum: ["open", "done"] }).notNull().default("open"),
    assigneeId: uuid("assignee_id"),
  },
  (table) => [
    // A task can only belong to a project of the same workspace,
    foreignKey({
      name: "tasks_project",
      columns: [table.workspaceId, table.projectId],
      foreignColumns: [projects.workspaceId, projects.id],
    }).onDelete("cascade"),
    // and only a member of that workspace can work on it.
    foreignKey({
      name: "tasks_assignee",
      columns: [table.workspaceId, table.assigneeId],
      foreignColumns: [members.workspaceId, members.userId],
    }),
    index("tasks_board_idx").on(table.workspaceId, table.projectId, table.status),
    index("tasks_assignee_idx").on(table.workspaceId, table.assigneeId),
    check("tasks_status", sql`status IN ('open', 'done')`),
  ],
);

export type Role = (typeof members.$inferSelect)["role"];
export type User = Omit<typeof users.$inferSelect, "passwordHash">;
export type Workspace = typeof workspaces.$inferSelect;
export type Project = typeof projects.$inferSelect;
export type Task = typeof tasks.$inferSelect;
