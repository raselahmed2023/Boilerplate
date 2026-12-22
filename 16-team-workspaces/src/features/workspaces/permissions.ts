// Who may do what inside a workspace. This one table is the only place that decides it.
import type { Role } from "../../db/schema.ts";

// From the most powerful role to the least
const ROLES: readonly Role[] = ["owner", "admin", "member"];

const ALLOWED = {
  "workspace:delete": ["owner"],
  "workspace:transfer": ["owner"],
  "workspace:rename": ["owner", "admin"],
  "members:manage": ["owner", "admin"],
  "projects:edit": ["owner", "admin"],
  "tasks:edit": ["owner", "admin", "member"],
} satisfies Record<string, Role[]>;

export type Permission = keyof typeof ALLOWED;

export const can = (role: Role, permission: Permission): boolean =>
  (ALLOWED[permission] as Role[]).includes(role);

// You can only invite, change and remove people whose role is below your own.
export const isAbove = (mine: Role, theirs: Role): boolean => ROLES.indexOf(mine) < ROLES.indexOf(theirs);
