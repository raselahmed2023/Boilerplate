/*
 * Reads everything a page needs: the lessons from the CONCEPTS files, and the
 * examples, quiz questions, viva questions and videos that belong to them. It
 * stops with a list of problems if a lesson misses one of them.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, posix } from "node:path";
import { fileURLToPath } from "node:url";
import { parseDocument, plainText, slugify } from "./markdown.mjs";
import { address } from "./pages.mjs";
import { MATH } from "./resources.mjs";
import { LANGUAGES, LEVELS, REPOSITORY, STEPS, TUTORIALS } from "./tutorials.mjs";

export const SITE = dirname(fileURLToPath(import.meta.url));
export const ROOT = join(SITE, "..");
export const QUIZ_LENGTH = 3;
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
    const { default: viva } = await import(`./viva/${base.slug}.mjs`);
    const videos = JSON.parse(read(SITE, "videos", `${base.slug}.json`));
    const folder = join(SITE, "examples", base.slug);
    const examples = existsSync(folder) ? readdirSync(folder) : [];
    const ending = base.runs && `.${LANGUAGES[base.runs].extension}`;

    tutorial.lessons = tutorial.en.parts.map((part) => {
      const lesson = { id: part.id, level: part.level, en: part, bn: tutorial.bn.parts.find(({ id }) => id === part.id), quiz: practice[part.id], viva: viva[part.id], videos: [videos[part.id] ?? []].flat() };
      if (!LEVELS.includes(part.level)) problems.push(`${base.slug}/${part.id} has no level`);
      if (!lesson.bn) problems.push(`${base.slug}/${part.id} has no Bangla version`);
      if (lesson.quiz?.length !== QUIZ_LENGTH) problems.push(`${base.slug}/${part.id} needs ${QUIZ_LENGTH} quiz questions`);
      if (!lesson.viva?.length) problems.push(`${base.slug}/${part.id} has no viva questions`);
      if (lesson.videos.length === 0 || !lesson.videos.every(({ title }) => title)) problems.push(`${base.slug}/${part.id} has no video, or its title is missing (npm run videos)`);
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
    for (const [kind, list] of Object.entries({ practice, viva, videos })) {
      for (const id of Object.keys(list)) if (!ids.has(id)) problems.push(`site/${kind}/${base.slug}: the lesson ${id} doesn't exist`);
    }
    for (const name of examples) if (!ids.has(name.replace(/\.\w+$/, ""))) problems.push(`${base.slug}: an example for the unknown lesson ${name}`);
    const complete = (value) => typeof value === "string" || (value?.length === 2 && value.every(Boolean));
    for (const [id, { q, a }] of Object.entries(viva).flatMap(([id, list]) => list.map((item) => [id, item]))) {
      if (![q, a].every((value) => Array.isArray(value) && complete(value))) problems.push(`${base.slug}/${id}: a viva question isn't complete`);
    }
    for (const [id, { q, a, why }] of Object.entries(practice).flatMap(([id, list]) => list.map((item) => [id, item]))) {
      if (!Array.isArray(q) || !Array.isArray(why) || ![q, why, ...a].every(complete) || a.length < 3) problems.push(`${base.slug}/${id}: the question isn't complete`);
      if (new Set(a.map((answer) => JSON.stringify(answer))).size !== a.length) problems.push(`${base.slug}/${id}: two answers are the same`);
    }
    tutorials.push(tutorial);
  }

  // The course map on the home page has rows for four courses in each step.
  for (const { id, tutorials: list } of STEPS) if (list.length > 4) problems.push(`the step ${id} has more than four tutorials`);
  for (const id of Object.keys(MATH)) {
    const [slug, lesson] = id.split("/");
    const tutorial = tutorials.find((item) => item.slug === slug);
    if (tutorial && !tutorial.lessons.some((item) => item.id === lesson)) problems.push(`site/resources.mjs: the lesson ${id} doesn't exist`);
  }

  const documents = Object.fromEntries(["LEARNING-PATH", "GLOSSARY"].map((name) =>
    [name, Object.fromEntries(Object.entries(FILES).map(([lang, ending]) => [lang, readDocument(name + ending)]))]));

  if (problems.length > 0) throw new Error(problems.join("\n"));
  return { tutorials, documents };
}

/* The blog: site/blog/<name>.md and .bn.md, the newest first. */
export function loadPosts() {
  const folder = join(SITE, "blog");
  const slugs = existsSync(folder) ? readdirSync(folder).filter((name) => name.endsWith(".md") && !name.endsWith(".bn.md")).map((name) => name.slice(0, -3)) : [];
  const problems = [];
  const posts = slugs.map((slug) => {
    const post = { slug };
    for (const [lang, ending] of Object.entries(FILES)) {
      const text = read(folder, slug + ending);
      const [, date, tutorials = ""] = text.match(/^<!-- date: (\d{4}-\d\d-\d\d)(?:; tutorials: ([\w, -]+?))? -->$/m) ?? [];
      const doc = parseDocument(text.replace(/^<!-- date:.*-->\n/m, ""));
      for (const part of doc.parts) part.anchor = slugify(part.title);
      if (!date) problems.push(`blog/${slug}${ending} has no date`);
      if (lang === "bn" && (date !== post.date || doc.parts.length !== post.en.doc.parts.length)) problems.push(`blog/${slug}: the two languages differ`);
      Object.assign(post, { date, tutorials: tutorials.split(/,\s*/) });
      const [lead, ...rest] = doc.intro.join("\n").trim().split(/\n{2,}/); // The first paragraph is the summary.
      post[lang] = { doc, lead: [lead], rest: rest.join("\n\n").split("\n"), summary: plainText(lead), minutes: Math.max(1, Math.round(text.split(/\s+/).length / 180)) };
    }
    return post;
  });
  if (problems.length > 0) throw new Error(problems.join("\n"));
  return posts.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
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
    const post = plain.match(/^site\/blog\/([\w-]+)\.md$/)?.[1];
    if (post) return address(lang, `/blog/${post}`) + anchor;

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
