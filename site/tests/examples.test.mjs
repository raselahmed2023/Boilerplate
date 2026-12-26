/*
 * Runs every example of the editor with the same programs that the browser
 * uses, so that no lesson shows broken code. Examples that show an error on
 * purpose are listed below.
 */
import assert from "node:assert/strict";
import { execFile, execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { runInNewContext } from "node:vm";
import { PGlite } from "@electric-sql/pglite";
import { loadPyodide } from "pyodide";
import ts from "typescript";
import { librarySql } from "../content.mjs";
import { TUTORIALS } from "../tutorials.mjs";

const EXAMPLES = join(dirname(fileURLToPath(import.meta.url)), "..", "examples");
const files = (folder, ending) => readdirSync(join(EXAMPLES, folder)).filter((name) => name.endsWith(ending)).sort();
const read = (...path) => readFileSync(join(EXAMPLES, ...path), "utf8");
const asModule = (code) => import(`data:text/javascript,${encodeURIComponent(code)}`);

// The last statement of these is meant to be refused.
const REFUSED = {
  "constraints.sql": /products_price_check/,
  "keys.sql": /copies_book_id_fkey/,
  "referential-integrity.sql": /loans_member_id_fkey/,
  "roles-and-privileges.sql": /permission denied for table members/,
};

test("javascript", async (t) => {
  const products = readFileSync(join(EXAMPLES, "..", "..", "03-javascript", "data", "products.json"), "utf8");
  t.mock.method(globalThis, "fetch", async (path) => new Response(products, { status: path === "/samples/products.json" ? 200 : 404 }));
  for (const name of files("javascript", ".js")) {
    await t.test(name, async (t) => {
      const log = t.mock.method(console, "log", () => {});
      await asModule(read("javascript", name));
      assert.ok(log.mock.callCount() > 0, "it prints something");
    });
  }
});

test("typescript", async (t) => {
  const names = files("typescript", ".ts");
  const paths = names.map((name) => join(EXAMPLES, "typescript", name));
  const options = { strict: true, noUncheckedIndexedAccess: true, target: ts.ScriptTarget.ES2023, module: ts.ModuleKind.ESNext, moduleDetection: ts.ModuleDetectionKind.Force, lib: ["lib.es2023.d.ts", "lib.dom.d.ts"], types: [] };
  const program = ts.createProgram(paths, options);
  for (const [index, name] of names.entries()) {
    await t.test(name, async (t) => {
      const source = program.getSourceFile(paths[index]);
      const problems = ts.getPreEmitDiagnostics(program, source).map(({ messageText }) => ts.flattenDiagnosticMessageText(messageText, "\n"));
      assert.deepEqual(problems, []);
      const log = t.mock.method(console, "log", () => {});
      await asModule(ts.transpileModule(source.text, { compilerOptions: options }).outputText);
      assert.ok(log.mock.callCount() > 0, "it prints something");
    });
  }
});

test("graphql", { skip: !TUTORIALS.some(({ slug }) => slug === "graphql") }, async (t) => {
  for (const [folder, name] of [...files("graphql", ".js").map((name) => ["graphql", name]), [".", "start.graphql.js"]]) {
    await t.test(name, async (t) => {
      const lines = [];
      t.mock.method(console, "log", (...values) => lines.push(values));
      await asModule(read(folder, name).replace(/(\bfrom\s*)"graphql"/g, `$1"${import.meta.resolve("graphql")}"`));
      assert.ok(lines.length > 0, "it prints something");
    });
  }
});

// The browser gets NumPy and pandas from the same server.
for (const { slug } of TUTORIALS.filter(({ runs }) => runs === "python")) {
  test(slug, async (t) => {
    const require = createRequire(import.meta.url);
    const python = await loadPyodide({ indexURL: dirname(require.resolve("pyodide/package.json")) });
    for (const name of files(slug, ".py")) {
      await t.test(name, async () => {
        const output = [];
        const code = read(slug, name);
        await python.loadPackagesFromImports(code, { messageCallback() {} });
        python.setStdout({ batched: (text) => output.push(text) });
        python.setStderr({ batched: (text) => output.push(text) });
        const globals = python.toPy({ __name__: "__main__" });
        await python.runPythonAsync(code, { globals, filename: "main.py" });
        assert.ok(output.length > 0, "it prints something");
        assert.doesNotMatch(output.join("\n"), /Warning:/, "no warnings");
      });
    }
  });
}

test("postgresql", async (t) => {
  const library = await PGlite.create();
  await library.exec(librarySql());
  const copy = await library.dumpDataDir("none");
  await library.close();

  for (const name of files("postgresql", ".sql")) {
    await t.test(name, async () => {
      const db = await PGlite.create({ loadDataDir: copy });
      const run = db.exec(read("postgresql", name));
      if (REFUSED[name]) await assert.rejects(run, REFUSED[name]);
      else assert.ok((await run).some(({ rows }) => rows.length > 0), "it shows some rows");
      await db.close();
    });
  }
});

// The website sends Go to the Go Playground. The test uses the Go on this computer, if there is one.
const go = process.env.GO ?? "go";
function hasGo() {
  try { return Boolean(execFileSync(go, ["version"], { stdio: "pipe" })); } catch { return false; }
}
test("go", { skip: !TUTORIALS.some(({ slug }) => slug === "go") || (!hasGo() && "Go is not installed") }, async (t) => {
  const run = promisify(execFile);
  await Promise.all([...files("go", ".go").map((name) => join("go", name)), "start.go"].map((path) => t.test(path, async () => {
    const file = join(EXAMPLES, path);
    await run(go, ["vet", file]);
    const { stdout } = await run(go, ["run", file]);
    assert.ok(stdout.length > 0, "it prints something");
    const { stdout: formatted } = await run(join(dirname(go), "gofmt"), ["-l", file]).catch(() => ({ stdout: "" }));
    assert.equal(formatted, "", "gofmt changes nothing");
  })));
});

// The website sends Rust to the Rust Playground. The test uses the compiler on this computer, if there is one.
function hasRust() {
  try { return Boolean(execFileSync("rustc", ["--version"])); } catch { return false; }
}
test("rust", { skip: !hasRust() && "Rust is not installed", concurrency: 4 }, async (t) => {
  const run = promisify(execFile);
  const folder = mkdtempSync(join(tmpdir(), "rust-examples-"));
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  await Promise.all([...files("rust", ".rs").map((name) => join("rust", name)), "start.rs"].map((path, index) => t.test(path, async () => {
    const program = join(folder, `example${index}.exe`);
    const { stderr } = await run("rustc", ["--edition", "2024", "-o", program, join(EXAMPLES, path)]);
    assert.equal(stderr, "", "no warnings");
    const { stdout } = await run(program);
    assert.ok(stdout.length > 0, "it prints something");
  })));
});

test("console.log shows values like Node.js does", () => {
  const context = { URL, Blob, console: {} };
  runInNewContext(readFileSync(join(EXAMPLES, "..", "assets", "workers", "console.js"), "utf8"), context);
  const shown = (code) => runInNewContext(`describe(${code})`, context);
  assert.equal(shown('"text"'), "text");
  assert.equal(shown('[1, "a", null]'), '[ 1, "a", null ]');
  assert.equal(shown('{ name: "Rug", "old-price": 5 }'), '{ name: "Rug", "old-price": 5 }');
  assert.equal(shown("new Map([[1, 2]])"), "Map(1) { 1 => 2 }");
  assert.equal(shown("new RangeError('too big')"), "RangeError: too big");
  assert.equal(shown("(() => { const a = {}; a.self = a; return a; })()"), "{ self: [Circular] }");
});

test("endless printing reaches the page in groups", async () => {
  const context = { URL, Blob, console: {}, performance, setTimeout, clearTimeout };
  runInNewContext(readFileSync(join(EXAMPLES, "..", "assets", "workers", "console.js"), "utf8"), context);
  const posts = [];
  const send = context.bundle((message) => posts.push(message));
  for (let number = 1; number <= 20_000; number++) send({ type: "text", text: number });
  send({ type: "done" });
  const messages = posts.flatMap((post) => (post.type === "many" ? [...post.messages] : [post]));
  assert.ok(posts.length < 700, `${posts.length} posts`);
  assert.deepEqual(messages.slice(0, 500).map(({ text }) => text), Array.from({ length: 500 }, (_, index) => index + 1));
  assert.deepEqual(messages.slice(-2).map(({ type, text }) => text ?? type), [20_000, "done"]);

  send({ type: "text", text: "after the end" });
  assert.equal(posts.at(-1).text, "after the end");
});

test("the starting code of each language", async (t) => {
  t.mock.method(console, "log", () => {});
  t.mock.method(console, "table", () => {});
  await asModule(read("start.js"));
  await asModule(ts.transpileModule(read("start.ts"), {}).outputText);
});
