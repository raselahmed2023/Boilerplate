/*
 * Builds the website and serves it on your computer, with the same addresses
 * and the same security headers as on Vercel (it reads vercel.json). It also
 * runs the functions in api/, which need MONGODB_URI in the file .env.
 *
 *   npm run dev                  build, serve and build again after a change
 *   npm run dev -- --no-build    only serve what is in dist/
 */
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, statSync, watch } from "node:fs";
import { createServer } from "node:http";
import { dirname, extname, join, normalize } from "node:path";
import { Readable } from "node:stream";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "dist");
const PORT = Number(process.env.PORT ?? 4173);
const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".wasm": "application/wasm", ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8", ".sql": "text/plain; charset=utf-8",
};
const rules = JSON.parse(readFileSync(join(ROOT, "vercel.json"), "utf8")).headers.map(({ source, headers }) => ({ pattern: new RegExp(`^${source}$`), headers }));
if (existsSync(join(ROOT, ".env"))) process.loadEnvFile(join(ROOT, ".env"));

// Hands a request to a function in api/, in the same form as on Vercel.
async function runFunction(name, request, response) {
  const file = join(ROOT, "api", `${name}.js`);
  const functions = /^[a-z-]+$/.test(name) && isFile(file) ? await import(pathToFileURL(file)) : {};
  const handler = functions[request.method];
  if (!handler) return void response.writeHead(Object.keys(functions).length > 0 ? 405 : 404).end();
  const hasBody = request.method !== "GET" && request.method !== "HEAD";
  const headers = new Headers(Object.entries(request.headers).map(([key, value]) => [key, String(value)]));
  headers.set("x-real-ip", request.socket.remoteAddress);
  const result = await handler(new Request(`http://${request.headers.host}${request.url}`, {
    method: request.method, headers, ...(hasBody && { body: Readable.toWeb(request), duplex: "half" }),
  }));
  response.writeHead(result.status, Object.fromEntries(result.headers)).end(Buffer.from(await result.arrayBuffer()));
}

const isFile = (path) => statSync(path, { throwIfNoEntry: false })?.isFile();

const build = () => spawnSync(process.execPath, [join(ROOT, "scripts", "build-site.mjs")], { stdio: "inherit" }).status === 0;
if (!process.argv.includes("--no-build")) {
  if (!build()) process.exit(1);
  let timer;
  const again = () => { clearTimeout(timer); timer = setTimeout(build, 200); };
  watch(join(ROOT, "site"), { recursive: true }, again);
  watch(ROOT, { recursive: true }, (_, name) => { if (/(^|[\\/])(CONCEPTS|README|GLOSSARY|LEARNING-PATH)(\.bn)?\.md$/.test(name ?? "") && !/node_modules|^docs/.test(name)) again(); });
}

const server = createServer(async (request, response) => {
  const path = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  for (const { pattern, headers } of rules) {
    if (pattern.test(path)) for (const { key, value } of headers) response.setHeader(key, value);
  }
  if (path.startsWith("/api/")) return runFunction(path.slice(5), request, response);
  if (path.endsWith(".html") || (path.length > 1 && path.endsWith("/"))) {
    response.writeHead(308, { Location: path.replace(/(\/index)?\.html$|\/$/, "") || "/" }).end();
    return;
  }
  const target = join(DIST, normalize(path));
  const file = target.startsWith(DIST) && [target, `${target}.html`, join(target, "index.html")].find(isFile);
  response.statusCode = file ? 200 : 404;
  const found = file || join(DIST, "404.html");
  response.setHeader("Content-Type", TYPES[extname(found)] ?? "application/octet-stream");
  response.end(readFileSync(found));
});
server.listen(PORT, "localhost", () => console.log(`Open http://localhost:${server.address().port}`));
