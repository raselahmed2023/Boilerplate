/** Returns a sorted copy. `key` must be a real property of the records. */
export function sortBy<T, K extends keyof T>(records: readonly T[], key: K): T[] {
  return records.toSorted((a, b) => (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0));
}
