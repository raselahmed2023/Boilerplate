/* PostgreSQL, compiled for the browser by the PGlite project. Every run gets a new database. */
import "./console.js";
import { PGlite } from "{{pglite}}/index.js";

const send = bundle((message) => postMessage(message));
let template = null;

// Shows dates and numbers exactly as PostgreSQL writes them.
const asText = { 16: (value) => (value === "t" ? "true" : "false"), 1082: String, 1083: String, 1114: String, 1184: String, 1186: String, 1700: String, 20: String, 114: String, 3802: String };

// The library is built once. Each run starts from a copy of it.
async function prepare() {
  const response = await fetch(new URL("library.sql", import.meta.url));
  if (!response.ok) throw new Error(`library.sql: ${response.status}`);
  const db = await PGlite.create();
  await db.exec(await response.text());
  const copy = await db.dumpDataDir("none");
  await db.close();
  return copy;
}

const cell = (value) => (value === null || value === undefined ? null : Array.isArray(value) ? `{${value.map((item) => item ?? "NULL").join(",")}}` : typeof value === "object" ? JSON.stringify(value) : String(value));

onmessage = async ({ data }) => {
  let db;
  try {
    db = await PGlite.create({ loadDataDir: await (template ??= prepare()) });
    await db.exec("SET TIME ZONE 'Asia/Dhaka'");
  } catch {
    template = null;
    return send({ type: "unavailable" });
  }
  send({ type: "start" });
  try {
    const results = await db.exec(data.code, { rowMode: "array", parsers: asText, onNotice: (notice) => send({ type: "text", stream: "out", text: `${notice.severity}: ${notice.message}` }) });
    for (const { fields, rows, affectedRows } of results) {
      if (fields.length > 0) send({ type: "table", columns: fields.map(({ name }) => name), rows: rows.slice(0, 200).map((row) => row.map(cell)), count: rows.length });
      else if (affectedRows > 0) send({ type: "changed", count: affectedRows });
    }
  } catch (error) {
    send({ type: "text", stream: "error", text: [`ERROR: ${error.message}`, error.detail && `DETAIL: ${error.detail}`, error.hint && `HINT: ${error.hint}`].filter(Boolean).join("\n") });
  } finally {
    await db.close();
  }
  send({ type: "done" });
};
