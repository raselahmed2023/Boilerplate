// The rules for users: registering, changing and listing them.
import { randomUUID } from "node:crypto";
import { failure, success, type Result } from "../types/result.ts";
import type { NewUser, PublicUser, User, UserChanges } from "../types/user.ts";
import type { Repository } from "../utils/repository.ts";
import { sortBy } from "../utils/sort-by.ts";

export class UserService {
  readonly #users: Repository<User>;

  constructor(users: Repository<User>) {
    this.#users = users;
  }

  async register(details: NewUser): Promise<Result<User>> {
    const email = details.email.trim().toLowerCase();
    const [existing] = await this.#users.findAll((user) => user.email === email);
    if (existing) return failure(`${email} already has an account.`);

    const user = { ...details, email, id: randomUUID(), createdAt: new Date() };
    return success(await this.#users.save(user));
  }

  async update(id: string, changes: UserChanges): Promise<Result<User>> {
    const user = await this.#users.findById(id);
    if (!user) return failure("We couldn't find this user.");
    return success(await this.#users.save({ ...user, ...changes }));
  }

  /** Leaves out private details such as the email address. */
  async findPublic(id: string): Promise<PublicUser | undefined> {
    const user = await this.#users.findById(id);
    return user && { id: user.id, name: user.name };
  }

  async listByName(): Promise<User[]> {
    return sortBy(await this.#users.findAll(), "name");
  }
}
