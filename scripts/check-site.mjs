/*
 * Checks the pages in dist/: every link, picture, script and #anchor of the
 * website must exist. Links to other websites aren't checked.
 *
 *   npm run build
 *   npm run check
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { ROOT } from "../site/content.mjs";

const DIST = join(ROOT, "dist");
if (!existsSync(DIST)) {
  console.error("There is no dist folder yet. Run: npm run build");
  process.exit(1);
}

const files = readdirSync(DIST, { recursive: true }).map((name) => name.replaceAll("\\", "/")).filter((name) => statSync(join(DIST, name)).isFile());
const known = new Set(files);
const decode = (text) => text.replaceAll("&quot;", '"').replaceAll("&#39;", "'").replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&");

const pages = new Map();
for (const file of files.filter((name) => name.endsWith(".html") && !name.startsWith("assets/"))) {
  const html = readFileSync(join(DIST, file), "utf8");
  const ids = [...html.matchAll(/<[a-z][^<>]*?\sid="([^"]*)"/g)].map(([, id]) => decode(id));
  const links = [...html.matchAll(/<(?:a|link|script|img|iframe|source)\b[^<>]*?\s(?:href|src)="([^"]*)"/g)].map(([, link]) => decode(link));
  const images = [...html.matchAll(/<meta property="og:image" content="([^"]*)"/g)].map(([, link]) => link);
  pages.set(file, { ids, links: [...links, ...images] });
}

// The address of the website, as the build wrote it into the pages.
const [, site] = readFileSync(join(DIST, "robots.txt"), "utf8").match(/^Sitemap: (.*)\/sitemap\.xml$/m);
const fileOf = (path) => {
  const name = decodeURIComponent(path).replace(/^\//, "");
  return [name, `${name}.html`, name ? `${name}/index.html` : "index.html"].find((candidate) => known.has(candidate));
};

const problems = new Set();
let checked = 0;
for (const [file, { ids, links }] of pages) {
  const page = `/${file.replace(/(^|\/)index\.html$/, "").replace(/\.html$/, "")}`;
  for (const id of new Set(ids.filter((value, index) => ids.indexOf(value) !== index))) problems.add(`${page}: the id "${id}" is used more than once`);
  for (const link of links) {
    const target = new URL(link, `${site}${page}`);
    if (target.origin !== new URL(site).origin) {
      if (target.protocol !== "https:") problems.add(`${page}: ${link} is not an https address`);
      continue;
    }
    checked += 1;
    const found = fileOf(target.pathname);
    if (!found) problems.add(`${page}: ${link} does not exist`);
    else if (target.hash.length > 1 && !pages.get(found)?.ids.includes(decodeURIComponent(target.hash.slice(1)))) problems.add(`${page}: ${link} has no such section`);
  }
}

if (problems.size) {
  console.error([...problems].slice(0, 50).join("\n"));
  console.error(`\n${problems.size} problems in ${pages.size} pages.`);
  process.exit(1);
}
console.log(`All ${checked} links in ${pages.size} pages work.`);
