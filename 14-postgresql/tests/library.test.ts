import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { after, before, beforeEach, test } from "node:test";

import { openDatabase, type Database } from "../src/db.ts";
import { LibraryError } from "../src/errors.ts";
import { borrowCopies, returnCopy, searchBooks } from "../src/library.ts";
import { serializable } from "../src/retry.ts";
import { createLibrary, isLibraryReady, splitStatements } from "../src/sql-files.ts";

// By default the tests use a PostgreSQL in memory. TEST_DATABASE_URL must name an empty database,
// because every table is cleared before each test.
let db: Database;
const root = new URL("../", import.meta.url);
const readSql = (path: string) => readFile(new URL(path, root), "utf8");
// Only the numbered files, so that your own practice files can hold anything.
const queryFiles = (await readdir(new URL("queries/", root))).filter((name) => /^\d\d-.*\.sql$/.test(name)).sort();
const sampleData = await readSql("schema/04-sample-data.sql");

const memberId = async (name: string) => {
  const [member] = await db.query<{ id: number }>("SELECT id FROM members WHERE name = $1", [name]);
  return member!.id;
};
const fines = () => db.query<{ amount: number }>("SELECT amount FROM fines ORDER BY amount");
const snapshot = () =>
  db.query(`
    SELECT
      (SELECT json_agg(members ORDER BY id) FROM members)::text AS members,
      (SELECT json_agg(loans ORDER BY id) FROM loans)::text AS loans,
      (SELECT json_agg(copies ORDER BY id) FROM copies)::text AS copies,
      (SELECT json_agg(books ORDER BY id) FROM books)::text AS books,
      (SELECT json_agg(fines ORDER BY loan_id) FROM fines)::text AS fines`);

before(async () => {
  db = await openDatabase(process.env["TEST_DATABASE_URL"] ?? "memory://");
  assert.equal(await isLibraryReady(db), false, "The tests need an empty database");
  await createLibrary(db);
});
after(() => db.close());
beforeEach(async () => {
  await db.run("TRUNCATE authors, books, book_authors, copies, members, loans, fines RESTART IDENTITY");
  await db.run(sampleData);
});

for (const file of queryFiles) {
  test(`queries/${file} runs and leaves the data as it was`, async () => {
    const before = await snapshot();
    await db.session(async (connection) => {
      const statements = splitStatements(await readSql(`queries/${file}`));
      assert.ok(statements.length > 3);
      for (const { sql } of statements) await connection.query(sql);
      await connection.run("DISCARD TEMP");
    });
    assert.deepEqual(await snapshot(), before);
  });
}

test("a file is cut only at the end of a statement", () => {
  const file = "-- First; a comment\nSELECT ';';\r\n\n-- Second\nDO $$ BEGIN NULL; END; $$;\n-- The end\n";
  assert.deepEqual(splitStatements(file), [
    { comment: "First; a comment", sql: "SELECT ';'" },
    { comment: "Second", sql: "DO $$ BEGIN NULL; END; $$" },
  ]);
});

test("the tables refuse bad values", async () => {
  const refused: [code: string, sql: string][] = [
    ["23502", "INSERT INTO members (name) VALUES ('No Phone')"],
    ["23505", "INSERT INTO members (name, phone) VALUES ('Same Phone', '01000000001')"],
    ["23514", "INSERT INTO books (title, category, isbn) VALUES ('Bad', 'Novel', '123')"],
    ["23514", "UPDATE copies SET condition = 'eaten' WHERE code = 'C-001'"],
    ["23514", "UPDATE loans SET returned_on = borrowed_on - 1"],
    ["23503", "INSERT INTO copies (code, book_id) VALUES ('C-100', 9999)"],
    ["23503", "DELETE FROM members WHERE name = 'Nusrat Jahan'"],
  ];
  for (const [code, sql] of refused) await assert.rejects(db.query(sql), { code }, sql);
});

test("deleting a book deletes its links to authors, but not the authors", async () => {
  await db.query("DELETE FROM copies WHERE code = 'C-003'");
  await db.query("DELETE FROM books WHERE title = 'The Pragmatic Programmer'");
  const [left] = await db.query(
    `SELECT (SELECT count(*) FROM book_authors) AS links, (SELECT count(*) FROM authors) AS authors`,
  );
  assert.deepEqual(left, { links: 7, authors: 10 });
});

test("a search finds parts of a title and counts the free copies", async () => {
  assert.deepEqual(await searchBooks(db, "the c prog"), [
    { title: "The C Programming Language", authors: "Brian Kernighan, Dennis Ritchie", available: 1 },
  ]);
  assert.equal((await searchBooks(db)).length, 5);
  assert.equal((await searchBooks(db, "", 2)).length, 3);
});

test("a search treats everything that a visitor types as text", async () => {
  assert.deepEqual(await searchBooks(db, "%"), []);
  assert.deepEqual(await searchBooks(db, "_"), []);
  assert.deepEqual(await searchBooks(db, "'; DROP TABLE loans; --"), []);
  assert.equal(await isLibraryReady(db), true);
});

test("a member borrows a copy for 14 days", async () => {
  const [loan] = await borrowCopies(db, await memberId("Rafi Islam"), ["C-003"]);
  const [due] = await db.query("SELECT (CURRENT_DATE + 14)::text AS due_on");
  assert.equal(loan!.code, "C-003");
  assert.equal(loan!.due_on, due!["due_on"]);
});

test("a member gets all of the copies or none", async () => {
  const rafi = await memberId("Rafi Islam");
  const before = await snapshot();
  await assert.rejects(borrowCopies(db, rafi, ["C-003", "C-006"]), { code: "NOT_AVAILABLE" });
  await assert.rejects(borrowCopies(db, rafi, ["C-003", "C-009"]), { code: "NOT_AVAILABLE" });
  await assert.rejects(borrowCopies(db, 9999, ["C-003"]), { code: "NOT_FOUND" });
  assert.deepEqual(await snapshot(), before);
});

test("two members at the same moment can't borrow the same copy", async () => {
  const members = [await memberId("Rafi Islam"), await memberId("Nusrat Jahan")];
  const results = await Promise.allSettled(members.map((id) => borrowCopies(db, id, ["C-003"])));
  assert.deepEqual(results.map(({ status }) => status).sort(), ["fulfilled", "rejected"]);
});

test("a member can't have more than three books, even at two desks", async () => {
  const rafi = await memberId("Rafi Islam");
  await assert.rejects(borrowCopies(db, rafi, ["C-002", "C-003", "C-004", "C-005"]), { code: "TOO_MANY_LOANS" });
  // The two desks don't always meet at the critical moment, so they try several times.
  for (let round = 0; round < 10; round++) {
    const results = await Promise.allSettled([
      borrowCopies(db, rafi, ["C-002", "C-003"]),
      borrowCopies(db, rafi, ["C-004", "C-005"]),
    ]);
    assert.deepEqual(results.map(({ status }) => status).sort(), ["fulfilled", "rejected"]);
    await db.query("DELETE FROM loans WHERE member_id = $1", [rafi]);
  }
});

test("the trigger adds a fine only when a book comes back late", async () => {
  assert.deepEqual(await fines(), [{ amount: 30 }, { amount: 40 }]);
  assert.deepEqual(await returnCopy(db, "C-001"), { fine: 0 });
  assert.equal((await fines()).length, 2);
  assert.deepEqual(await returnCopy(db, "C-006"), { fine: 30 });
  assert.deepEqual(await fines(), [{ amount: 30 }, { amount: 30 }, { amount: 40 }]);
  await assert.rejects(returnCopy(db, "C-006"), { code: "NOT_BORROWED" });
});

test("a holiday moves only the due dates inside it", async () => {
  // Only C-007 is due in this time. C-001 is due the day before it, and C-006 is already late.
  await db.query("CALL close_for_holiday(CURRENT_DATE + 10, CURRENT_DATE + 20)");
  const moved = await db.query("SELECT code FROM open_loans WHERE due_on = CURRENT_DATE + 21");
  assert.deepEqual(moved, [{ code: "C-007" }]);
});

test("each role can do its own work and nothing more", async () => {
  await db.session(async (connection) => {
    try {
      await connection.run("SET ROLE library_reports");
      assert.equal((await connection.query("SELECT * FROM popular_books")).length, 8);
      await assert.rejects(connection.query("SELECT * FROM members"), { code: "42501" });

      await connection.run("SET ROLE library_desk");
      assert.deepEqual(await returnCopy(connection, "C-006"), { fine: 30 });
      await connection.query("UPDATE fines SET paid_at = now()");
      await assert.rejects(connection.query("UPDATE fines SET amount = 1"), { code: "42501" });
      await assert.rejects(connection.query("DELETE FROM loans"), { code: "42501" });
    } finally {
      await connection.run("RESET ROLE");
    }
  });
});

test("the index replaces the scan of the whole table", async () => {
  await db.session(async (connection) => {
    const plans: string[] = [];
    for (const { sql } of splitStatements(await readSql("queries/08-indexes.sql"))) {
      const rows = await connection.query(sql);
      if (sql.startsWith("EXPLAIN")) plans.push(JSON.stringify(rows));
    }
    await connection.run("DISCARD TEMP");
    assert.match(plans[0]!, /Seq Scan/);
    assert.match(plans[1]!, /loan_history_member_idx/);
    assert.match(plans[2]!, /Index (Only )?Scan Backward/);
    assert.doesNotMatch(plans[2]!, /Sort/);
  });
});

test("a transaction runs again after a conflict, but not after another error", async () => {
  const fail = (code: string) => `DO $$ BEGIN RAISE EXCEPTION 'made for this test' USING ERRCODE = '${code}'; END; $$`;
  let runs = 0;
  const level = await serializable(db, async (tx) => {
    runs += 1;
    await tx.query("DELETE FROM fines");
    if (runs < 3) await tx.run(fail("40001"));
    const [row] = await tx.query("SHOW transaction_isolation");
    return row!["transaction_isolation"];
  });
  assert.equal(level, "serializable");
  assert.equal(runs, 3);

  runs = 0;
  const failing = (code: string) =>
    serializable(db, async (tx) => {
      runs += 1;
      await tx.run(fail(code));
    });
  await assert.rejects(failing("40001"), { code: "40001" });
  assert.equal(runs, 5);
  await assert.rejects(failing("23505"), { code: "23505" });
  assert.equal(runs, 6);
});

test("two desks can't lend both copies of a title when one has to stay", async () => {
  // Each desk lends another copy, so they never touch the same row. Only SERIALIZABLE sees the conflict.
  const lendUnlessLast = (member: number, code: string) =>
    serializable(db, async (tx) => {
      const free = await tx.query(`
        SELECT copies.id FROM copies
        JOIN books ON books.id = copies.book_id
        WHERE books.title = 'Ekattorer Dinguli'
          AND NOT EXISTS (SELECT 1 FROM loans WHERE loans.copy_id = copies.id AND loans.returned_on IS NULL)`);
      if (free.length < 2) throw new LibraryError("NOT_AVAILABLE", "The last copy stays in the library");
      await tx.query("INSERT INTO loans (copy_id, member_id) SELECT id, $1 FROM copies WHERE code = $2", [member, code]);
    });
  const [rafi, nusrat] = [await memberId("Rafi Islam"), await memberId("Nusrat Jahan")];
  for (let round = 0; round < 10; round++) {
    const results = await Promise.allSettled([lendUnlessLast(rafi, "C-004"), lendUnlessLast(nusrat, "C-005")]);
    assert.deepEqual(results.map(({ status }) => status).sort(), ["fulfilled", "rejected"]);
    await db.query("DELETE FROM loans WHERE returned_on IS NULL AND borrowed_on = CURRENT_DATE");
  }
});
