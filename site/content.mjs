/*
 * Reads everything a page needs: the lessons from the CONCEPTS files, and the
 * questions and examples that belong to them. It stops with a list of problems
 * if a lesson has no question, or an example or question has no lesson.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, posix } from "node:path";
import { fileURLToPath } from "node:url";
import { parseDocument, slugify } from "./markdown.mjs";
import { address } from "./pages.mjs";
import { LANGUAGES, REPOSITORY, TUTORIALS } from "./tutorials.mjs";

export const SITE = dirname(fileURLToPath(import.meta.url));
export const ROOT = join(SITE, "..");
const FILES = { en: ".md", bn: ".bn.md" };
const read = (...path) => readFileSync(join(...path), "utf8").replaceAll("\r\n", "\n");

function readDocument(path) {
  const doc = parseDocument(read(ROOT, path));
  for (const part of doc.parts) part.anchor = slugify(part.title);
  return doc;
}

// The database of the SQL editor is the library from the PostgreSQL project.
export function librarySql() {
  const folder = join(ROOT, "14-postgresql", "schema");
  return readdirSync(folder).sort().map((name) => read(folder, name)).join("\n");
}

export const libraryTables = (sql) =>
  [...sql.matchAll(/^CREATE TABLE (\w+) \(\n([\s\S]*?)^\);/gm)].map(([, name, body]) => ({
    name,
    columns: body.split("\n").map((line) => line.match(/^ {2}([a-z]\w*)\s/)?.[1]).filter(Boolean),
  }));

export async function loadContent() {
  const problems = [];
  const tutorials = [];

  for (const base of TUTORIALS) {
    const tutorial = { ...base };
    for (const [lang, ending] of Object.entries(FILES)) {
      tutorial[lang] = { ...readDocument(`${base.folder}/CONCEPTS${ending}`), project: readDocument(`${base.folder}/README${ending}`) };
    }

    const { default: practice } = await import(`./practice/${base.slug}.mjs`);
    const folder = join(SITE, "examples", base.slug);
    const examples = existsSync(folder) ? readdirSync(folder) : [];
    const ending = base.runs && `.${LANGUAGES[base.runs].extension}`;

    tutorial.lessons = tutorial.en.parts.map((part) => {
      const lesson = { id: part.id, level: part.level, en: part, bn: tutorial.bn.parts.find(({ id }) => id === part.id), question: practice[part.id] };
      if (!lesson.bn) problems.push(`${base.slug}/${part.id} has no Bangla version`);
      if (!lesson.question) problems.push(`${base.slug}/${part.id} has no question`);
      if (base.runs) {
        // JavaScript lessons about the page itself have an HTML example.
        const file = [`${part.id}${ending}`, `${part.id}.html`].find((name) => examples.includes(name));
        if (!file) problems.push(`${base.slug}/${part.id} has no example`);
        else {
          lesson.example = read(folder, file).trimEnd();
          lesson.runs = file.endsWith(".html") ? "html" : base.runs;
        }
      }
      return lesson;
    });

    const ids = new Set(tutorial.lessons.map(({ id }) => id));
    for (const id of Object.keys(practice)) if (!ids.has(id)) problems.push(`${base.slug}: a question for the unknown lesson ${id}`);
    for (const name of examples) if (!ids.has(name.replace(/\.\w+$/, ""))) problems.push(`${base.slug}: an example for the unknown lesson ${name}`);
    for (const [id, { q, a, why }] of Object.entries(practice)) {
      const complete = (value) => typeof value === "string" || (value?.length === 2 && value.every(Boolean));
      if (!Array.isArray(q) || !Array.isArray(why) || ![q, why, ...a].every(complete) || a.length < 3) problems.push(`${base.slug}/${id}: the question isn't complete`);
      if (new Set(a.map((answer) => JSON.stringify(answer))).size !== a.length) problems.push(`${base.slug}/${id}: two answers are the same`);
    }
    tutorials.push(tutorial);
  }

  const documents = Object.fromEntries(["LEARNING-PATH", "GLOSSARY"].map((name) =>
    [name, Object.fromEntries(Object.entries(FILES).map(([lang, ending]) => [lang, readDocument(name + ending)]))]));

  if (problems.length > 0) throw new Error(problems.join("\n"));
  return { tutorials, documents };
}

/* Links in the files are written for GitHub. This finds the page for each one. */
export function createResolver(tutorials) {
  return (lang, folder, file) => (href) => {
    if (/^(https?|mailto):/.test(href)) return href;
    const [name, hash = ""] = href.split("#");
    const anchor = hash && `#${decodeURIComponent(hash)}`;
    const path = posix.normalize(posix.join(folder || ".", name || file));
    const plain = path.replace(/\.bn\.md$/, ".md");

    if (plain === "README.md") return address(lang, "/");
    if (plain === "LEARNING-PATH.md") return address(lang, "/path") + anchor;
    if (plain === "GLOSSARY.md") return address(lang, "/glossary") + anchor;

    const tutorial = tutorials.find((item) => plain.startsWith(`${item.folder}/`));
    const inside = tutorial && plain.slice(tutorial.folder.length + 1);
    if (inside === "CONCEPTS.md") {
      const lesson = hash && tutorial.lessons.find(({ en, bn }) => [en.anchor, bn.anchor].includes(decodeURIComponent(hash)));
      if (hash && !lesson) throw new Error(`${folder}/${file}: no lesson for ${href}`);
      return address(lang, `/${tutorial.slug}${lesson ? `/${lesson.id}` : ""}`);
    }
    if (inside === "README.md") return address(lang, hash || folder === tutorial.folder ? `/${tutorial.slug}/project` : `/${tutorial.slug}`) + anchor;
    return `${REPOSITORY}/${/\.\w+$|LICENSE$/.test(path) ? "blob" : "tree"}/main/${path}${anchor}`;
  };
}
