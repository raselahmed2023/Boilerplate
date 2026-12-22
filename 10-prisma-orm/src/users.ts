// Registers users, and loads what a customer's page needs.
import type { Database } from "./database.ts";

export interface NewUser {
  name: string;
  email: string;
  phone: string;
  address: string;
}

// A nested write: the user and the profile are saved together, or not at all.
export async function registerUser(db: Database, { name, email, phone, address }: NewUser) {
  return db.user.create({
    data: {
      name,
      email,
      profile: { create: { phone, address } },
    },
    include: { profile: true },
  });
}

export async function getUserPage(db: Database, email: string) {
  return db.user.findUnique({
    where: { email },
    select: {
      name: true,
      profile: { select: { address: true } },
      orders: {
        select: { id: true, status: true, total: true },
        orderBy: { id: "desc" },
        take: 5,
      },
    },
  });
}
