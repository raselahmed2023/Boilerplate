import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { UserService } from "../src/services/user-service.ts";
import type { User } from "../src/types/user.ts";
import { Repository } from "../src/utils/repository.ts";

let users: UserService;

beforeEach(() => {
  users = new UserService(new Repository<User>());
});

test("one email address can have only one account", async () => {
  await users.register({ name: "Tanvir Ahmed", email: "tanvir@example.com", role: "customer" });
  const second = await users.register({ name: "Tanvir", email: " Tanvir@Example.com ", role: "staff" });
  assert.deepEqual(second, { ok: false, error: "tanvir@example.com already has an account." });
});

test("an update changes only what was given", async () => {
  const created = await users.register({ name: "Ruma Akter", email: "ruma@example.com", role: "customer" });
  assert.ok(created.ok);

  const updated = await users.update(created.value.id, { phone: "01712345678" });
  assert.deepEqual(updated, { ok: true, value: { ...created.value, phone: "01712345678" } });
});

test("users are listed by name", async () => {
  for (const name of ["Shirin", "Imran", "Ruma"]) {
    await users.register({ name, email: `${name}@example.com`, role: "customer" });
  }
  const names = (await users.listByName()).map((user) => user.name);
  assert.deepEqual(names, ["Imran", "Ruma", "Shirin"]);
});
