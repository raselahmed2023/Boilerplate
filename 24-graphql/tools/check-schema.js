// Compares the schema with the one in the last commit, and stops if a change could break a client.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { BreakingChangeType, buildSchema, findSchemaChanges } from "graphql";

export function compareSchemas(before, after) {
  const changes = findSchemaChanges(buildSchema(before), buildSchema(after));
  return {
    breaking: changes.filter(({ type }) => Object.hasOwn(BreakingChangeType, type)).map(({ description }) => description),
    other: changes.filter(({ type }) => !Object.hasOwn(BreakingChangeType, type)).map(({ description }) => description),
  };
}

if (process.argv[1] === import.meta.filename) {
  const folder = new URL("..", import.meta.url);
  const before = execFileSync("git", ["show", "HEAD:./src/schema.graphql"], { cwd: folder, encoding: "utf8" });
  const after = readFileSync(new URL("src/schema.graphql", folder), "utf8");

  const { breaking, other } = compareSchemas(before, after);
  for (const change of other) console.log(`Changed: ${change}`);
  for (const change of breaking) console.log(`BREAKS CLIENTS: ${change}`);
  if (breaking.length > 0) process.exitCode = 1;
  else console.log("No breaking changes.");
}
