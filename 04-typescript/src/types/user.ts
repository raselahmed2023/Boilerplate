// What a user looks like, and which parts others may see or change.
import type { Entity } from "./entity.ts";

export type Role = "customer" | "staff";

export interface User extends Entity {
  name: string;
  email: string;
  role: Role;
  phone?: string;
}

export type NewUser = Omit<User, "id" | "createdAt">;
export type UserChanges = Partial<Pick<User, "name" | "phone">>;
export type PublicUser = Readonly<Pick<User, "id" | "name">>;
