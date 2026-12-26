/*
 * Builds the website and serves it on your computer, with the same addresses
 * and the same security headers as on Vercel (it reads vercel.json).
 *
 *   npm run dev                  build, serve and build again after a change
 *   npm run dev -- --no-build    only serve what is in dist/
 */
import { spawnSync } from "node:child_process";
import { readFileSync, statSync, watch } from "node:fs";
import { createServer } from "node:http";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "dist");
const PORT = Number(process.env.PORT ?? 4173);
const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".wasm": "application/wasm", ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8", ".sql": "text/plain; charset=utf-8",
};
const rules = JSON.parse(readFileSync(join(ROOT, "vercel.json"), "utf8")).headers.map(({ source, headers }) => ({ pattern: new RegExp(`^${source}$`), headers }));
const isFile = (path) => statSync(path, { throwIfNoEntry: false })?.isFile();

const build = () => spawnSync(process.execPath, [join(ROOT, "scripts", "build-site.mjs")], { stdio: "inherit" }).status === 0;
if (!process.argv.includes("--no-build")) {
  if (!build()) process.exit(1);
  let timer;
  const again = () => { clearTimeout(timer); timer = setTimeout(build, 200); };
  watch(join(ROOT, "site"), { recursive: true }, again);
  watch(ROOT, { recursive: true }, (_, name) => { if (/(^|[\\/])(CONCEPTS|README|GLOSSARY|LEARNING-PATH)(\.bn)?\.md$/.test(name ?? "") && !/node_modules|^docs/.test(name)) again(); });
}

const server = createServer((request, response) => {
  let path;
  try {
    path = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch {
    return void response.writeHead(400).end();
  }
  if (path.includes("\0")) return void response.writeHead(400).end();
  for (const { pattern, headers } of rules) {
    if (pattern.test(path)) for (const { key, value } of headers) response.setHeader(key, value);
  }
  if (path.endsWith(".html") || (path.length > 1 && path.endsWith("/"))) {
    return void response.writeHead(308, { Location: encodeURI(path.replace(/(\/index)?\.html$|\/+$/, "").replace(/^\/*/, "/")) }).end();
  }
  const target = join(DIST, normalize(path));
  const file = target.startsWith(DIST) && [target, `${target}.html`, join(target, "index.html")].find(isFile);
  const found = file || join(DIST, "404.html");
  let content;
  try {
    content = readFileSync(found);
  } catch {
    return void response.writeHead(503).end("The website is being built. Try again in a moment."); // dist/ is empty for a moment.
  }
  response.statusCode = file ? 200 : 404;
  response.setHeader("Content-Type", TYPES[extname(found)] ?? "application/octet-stream");
  response.end(content);
});
server.listen(PORT, "localhost", () => console.log(`Open http://localhost:${server.address().port}`));
