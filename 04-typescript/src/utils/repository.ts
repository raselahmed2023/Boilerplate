import type { Entity } from "../types/entity.ts";

/** Keeps records in memory. Replace the inside with a database; callers stay the same. */
export class Repository<T extends Entity> {
  readonly #records = new Map<string, T>();

  async save(record: T): Promise<T> {
    this.#records.set(record.id, record);
    return record;
  }

  async findById(id: string): Promise<T | undefined> {
    return this.#records.get(id);
  }

  async findAll(matches: (record: T) => boolean = () => true): Promise<T[]> {
    return [...this.#records.values()].filter(matches);
  }
}
