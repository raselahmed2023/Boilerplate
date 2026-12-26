/*
 * Builds the tutorial website into dist/. Vercel runs this for every version.
 *
 *   npm run build
 *
 * The lessons come from the CONCEPTS files, so edit those. Everything else of
 * the website is in site/.
 */
import { createHash } from "node:crypto";
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { createResolver, librarySql, libraryTables, loadContent, ROOT, SITE } from "../site/content.mjs";
import { createRenderer, plainText } from "../site/markdown.mjs";
import * as pages from "../site/pages.mjs";
import { LANGS, TEXT } from "../site/text.mjs";
import { LANGUAGES } from "../site/tutorials.mjs";

const { address } = pages;
const started = performance.now();
const DIST = join(ROOT, "dist");
const MODULES = join(ROOT, "node_modules");
const read = (...path) => readFileSync(join(...path), "utf8");
const version = (name) => JSON.parse(read(MODULES, name, "package.json")).version;

const url = (process.env.SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:4173")).replace(/\/$/, "");

function write(path, content) {
  const target = join(DIST, path);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, content);
}

const { tutorials, documents } = await loadContent();
rmSync(DIST, { recursive: true, force: true });
cpSync(join(SITE, "public"), DIST, { recursive: true });
cpSync(join(ROOT, "03-javascript", "images"), join(DIST, "samples"), { recursive: true });
cpSync(join(ROOT, "03-javascript", "data", "products.json"), join(DIST, "samples", "products.json"));

/* The programs behind the editor. Their folders carry a version, so browsers can keep them for good. */

const vendor = {
  pyodide: `/vendor/pyodide-${version("pyodide")}`,
  pglite: `/vendor/pglite-${version("@electric-sql/pglite")}`,
  typescript: `/vendor/typescript-${version("typescript")}`,
};
const PYODIDE_FILES = ["pyodide.mjs", "pyodide.asm.mjs", "pyodide.asm.wasm", "pyodide-lock.json"];
for (const name of PYODIDE_FILES) cpSync(join(MODULES, "pyodide", name), join(DIST, vendor.pyodide, name));
// Download managers such as IDM catch every .zip file, and then Python can't start.
cpSync(join(MODULES, "pyodide", "python_stdlib.zip"), join(DIST, vendor.pyodide, "python_stdlib.dat"));

const pglite = join(MODULES, "@electric-sql", "pglite", "dist");
const pgliteFiles = readdirSync(pglite).filter((name) => /^(index|chunk-\w+|initdb)\.js$|^(pglite|initdb)\.(wasm|data)$/.test(name));
for (const name of pgliteFiles) cpSync(join(pglite, name), join(DIST, vendor.pglite, name));

const compiler = join(MODULES, "typescript", "lib");
cpSync(join(compiler, "typescript.js"), join(DIST, vendor.typescript, "typescript.js"));
const libraries = {};
(function collect(name) {
  if (libraries[name]) return;
  libraries[name] = read(compiler, name);
  for (const [, reference] of libraries[name].matchAll(/^\/\/\/ <reference lib="([^"]+)"/gm)) collect(`lib.${reference}.d.ts`);
})("lib.es2023.d.ts");
write(`${vendor.typescript}/libraries.json`, JSON.stringify(libraries));

/* The website's own scripts and styles, in a folder named after their content. */

const files = new Map();
(function collect(folder) {
  for (const entry of readdirSync(join(SITE, "assets", folder), { withFileTypes: true })) {
    const name = `${folder}${entry.name}`;
    if (entry.isDirectory()) collect(`${name}/`);
    else files.set(name, read(SITE, "assets", name).replace(/\{\{(\w+)\}\}/g, (_, key) => vendor[key]));
  }
})("");
const library = librarySql();
files.set("workers/library.sql", library);

for (const lang of Object.keys(LANGS)) {
  const entries = tutorials.flatMap((tutorial) => tutorial.lessons.map((lesson) => ({
    title: lesson[lang].title,
    // Both titles, so that a Bangla reader can also search for an English word.
    words: [lesson.en.title, lesson.bn.title, tutorial.name.en, tutorial.name.bn].join(" "),
    text: plainText(lesson[lang].lines.join("\n").replace(/^```[\s\S]*?^```$/gm, "").replace(/<!--.*?-->/g, "").replace(/[|#]/g, " ")).slice(0, 700),
    tutorial: tutorial.name[lang],
    url: address(lang, `/${tutorial.slug}/${lesson.id}`),
  })));
  files.set(`search-${lang}.json`, JSON.stringify(entries));
}

const hash = createHash("sha256");
for (const [name, content] of files) hash.update(name).update(content);
const assets = `/assets/${hash.digest("hex").slice(0, 10)}`;
for (const [name, content] of files) write(`${assets}/${name}`, content);

/* Pages ---------------------------------------------------------------------- */

const site = { url, assets };
const starters = Object.fromEntries(Object.entries(LANGUAGES).map(([kind, { extension }]) => [kind, read(SITE, "examples", `start.${extension}`).replaceAll("\r\n", "\n").trimEnd()]));
const tables = libraryTables(library);
const resolver = createResolver(tutorials);
const addresses = [];

function page(lang, path, options) {
  const { index = true } = options;
  if (index && lang === "en") addresses.push(path);
  const file = path === "/" ? `${lang === "bn" ? "bn/" : ""}index.html` : `${address(lang, path).slice(1)}.html`;
  write(file, pages.layout({ site, lang, path, ...options }));
}

for (const lang of Object.keys(LANGS)) {
  const t = TEXT[lang];
  const ending = lang === "bn" ? ".bn.md" : ".md";
  const renderer = (folder, name) => createRenderer({ resolve: resolver(lang, folder, name + ending), copyLabel: t.copy });
  const strings = pages.editorStrings(lang);

  page(lang, "/", { title: "", description: t.description, body: pages.homePage({ lang, hero: read(SITE, "examples", "hero.html").trimEnd(), tutorials }), kind: "home", strings });
  page(lang, "/quizzes", { title: t.quizzes, description: t.quizzesLead, body: pages.quizzesPage({ lang, tutorials }) });
  page(lang, "/try", { title: t.editor, description: t.editorLead, body: pages.editorsPage({ lang, starters }) });
  page(lang, "/viva", { title: t.viva, description: t.vivaLead, body: pages.vivaListPage({ lang, tutorials }) });
  for (const [path, name, title, description] of [["/path", "LEARNING-PATH", t.path, t.pathDescription], ["/glossary", "GLOSSARY", t.glossary, t.glossaryDescription]]) {
    page(lang, path, { title, description, body: pages.documentPage({ doc: documents[name][lang], render: renderer("", name) }) });
  }
  for (const kind of Object.keys(LANGUAGES)) {
    page(lang, `/try/${kind}`, { title: `${LANGUAGES[kind].name} · ${t.editor}`, description: t.editorLead, body: pages.tryPage({ lang, kind, code: starters[kind], tables }), kind: "try-page", strings });
  }

  for (const tutorial of tutorials) {
    const name = tutorial.name[lang];
    const render = renderer(tutorial.folder, "CONCEPTS");
    const shared = { tutorial };
    const intro = plainText(tutorial[lang].intro.join(" "));

    page(lang, `/${tutorial.slug}`, { ...shared, title: t.tutorial(name), description: tutorial.summary[lang], body: pages.tutorialPage({ lang, tutorial, render }) });
    page(lang, `/${tutorial.slug}/quiz`, { ...shared, title: t.quiz(name), description: `${t.quiz(name)}: ${t.quizLead(tutorial.lessons.length)}`, body: pages.quizPage({ lang, tutorial, render }) });
    page(lang, `/${tutorial.slug}/viva`, { ...shared, title: t.vivaOf(name), description: `${t.vivaOf(name)}: ${t.vivaLead}`, body: pages.vivaPage({ lang, tutorial, render }) });
    page(lang, `/${tutorial.slug}/project`, { ...shared, title: `${t.project} · ${name}`, description: intro.slice(0, 155), body: pages.projectPage({ lang, tutorial, render: renderer(tutorial.folder, "README") }) });

    tutorial.lessons.forEach((lesson, position) => {
      const text = plainText(lesson[lang].lines.join("\n").split("\n\n").find((part) => /^[\p{L}`*]/u.test(part.trim())) ?? "");
      const description = text.length > 158 ? `${text.slice(0, 155).replace(/\s+\S*$/, "")}…` : text;
      page(lang, `/${tutorial.slug}/${lesson.id}`, {
        ...shared, title: `${lesson[lang].title} · ${name}`, description, lesson: `${tutorial.slug}/${lesson.id}`,
        body: pages.lessonPage({ lang, tutorial, lesson, render }),
      });
      if (lesson.example) {
        // The lesson shows the same code, so search engines don't need this page.
        page(lang, `/try/${tutorial.slug}/${lesson.id}`, {
          title: `${t.tryIt}: ${lesson[lang].title}`, description, index: false, kind: "try-page", strings,
          body: pages.tryPage({ lang, kind: lesson.runs, code: lesson.example, tutorial, lesson, tables, neighbors: [tutorial.lessons[position - 1], tutorial.lessons[position + 1]] }),
        });
      }
    });
  }
}

write("404.html", pages.layout({ site, lang: "en", path: "/", title: TEXT.en.notFound, description: TEXT.en.notFoundLead, body: pages.notFoundPage({ lang: "en" }), index: false }));

const alternates = (path) => Object.keys(LANGS).map((lang) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${url}${address(lang, path)}"/>`).join("");
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${addresses.flatMap((path) => Object.keys(LANGS).map((lang) => `<url><loc>${url}${address(lang, path)}</loc>${alternates(path)}</url>`)).join("\n")}
</urlset>
`);
write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${url}/sitemap.xml\n`);

const lessons = tutorials.reduce((sum, { lessons: list }) => sum + list.length, 0);
console.log(`Built ${addresses.length * 2} pages for ${url}: ${tutorials.length} tutorials, ${lessons} lessons, in ${Math.round(performance.now() - started)} ms.`);
