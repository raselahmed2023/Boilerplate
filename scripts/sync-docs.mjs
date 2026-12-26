/*
 * Prepares the guide in docs/. GitHub Pages can only serve files inside docs/,
 * so this script copies the learning path, the glossary and each stack's
 * CONCEPTS files into docs/content/. Always edit the originals.
 *
 *   node scripts/sync-docs.mjs           check the files, then update them
 *   node scripts/sync-docs.mjs --check   check only, without changing anything
 *
 * It also writes the list of topics at the top of each CONCEPTS file.
 *
 * The checks: English and Bangla explain the same concepts with the same code,
 * every Bangla concept is written in Bangla, code samples that name a file
 * still match that file, and no link points to a missing file or heading.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const inBoth = (name) => [`${name}.md`, `${name}.bn.md`];
const PAGES = ["LEARNING-PATH", "GLOSSARY"];
const LEVELS = [
  { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" },
  { beginner: "প্রাথমিক স্তর", intermediate: "মধ্যম স্তর", advanced: "উচ্চতর স্তর" },
];
const checkOnly = process.argv.includes("--check");
const problems = [];

const read = (path) => readFileSync(path, "utf8").replaceAll("\r\n", "\n");
const withoutCode = (markdown) => markdown.replace(/^( *)```[\s\S]*?^\1```$/gm, "");
const withoutIndent = (text) => text.split("\n").map((line) => line.trim()).filter(Boolean).join("\n");

// The same rule that GitHub uses for the address of a heading.
const slugify = (title) => title.trim().toLowerCase().replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, "").replaceAll(" ", "-");

function parse(markdown) {
  const code = [...markdown.matchAll(/^```(\S*)[ \t]*(.*)\n([\s\S]*?)^```$/gm)]
    .map(([, language, title, body]) => ({ language, title: title.trim(), body }));
  const concepts = withoutCode(markdown).split(/^## /m).slice(1).map((text) => ({
    title: text.split("\n")[0],
    meta: text.match(/<!--\s*(id:.*?)\s*-->/)?.[1] ?? null,
    sections: [...text.matchAll(/<!--\s*(example|mistake)\s*-->/g)].map((match) => match[1]).join(),
    text,
  }));
  return { code, concepts };
}

/* Checks ------------------------------------------------------------------ */

function comparePair(name, english, bangla) {
  const report = (message) => problems.push(`${name}: ${message}`);
  const en = parse(english);
  const bn = parse(bangla);

  const outline = ({ concepts }) => concepts.map(({ meta, sections }) => `${meta} [${sections}]`);
  const [enOutline, bnOutline] = [outline(en), outline(bn)];
  for (let i = 0; i < Math.max(enOutline.length, bnOutline.length); i++) {
    if (enOutline[i] !== bnOutline[i]) report(`concept ${i + 1} differs: "${enOutline[i]}" and "${bnOutline[i]}"`);
  }

  for (const { title, meta } of [...en.concepts, ...bn.concepts]) {
    if (!meta) report(`"${title}" has no id comment`);
  }
  for (const { title, text } of bn.concepts) {
    // Bangla prose should clearly outweigh the English technical terms in it.
    const plain = text.replace(/`[^`]*`|<!--.*?-->|\[[^\]]*\]\([^)]*\)/g, "");
    const banglaLetters = plain.match(/\p{Script=Bengali}/gu)?.length ?? 0;
    const latinLetters = plain.match(/[a-z]/gi)?.length ?? 0;
    if (banglaLetters < latinLetters * 2) report(`"${title}" has too little Bangla`);
  }

  if (JSON.stringify(en.code) !== JSON.stringify(bn.code)) report("the code samples differ between languages");
  return en;
}

function checkCode(stack, code) {
  for (const { title, body } of code) {
    if (!/\.\w+$/.test(title)) continue; // Not a file name, such as "Terminal"
    const path = join(ROOT, stack, title);
    if (!existsSync(path)) problems.push(`${stack}: code sample names a missing file: ${title}`);
    else if (!withoutIndent(read(path)).includes(withoutIndent(body))) {
      problems.push(`${stack}: code sample no longer matches ${title}:\n    ${body.trim().split("\n")[0]}`);
    }
  }
}

// Finds links to files or headings that don't exist.
function checkLinks(path, markdown) {
  const prose = withoutCode(markdown).replace(/`[^`\n]*`/g, "");
  for (const [, href] of prose.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(https?|mailto):/.test(href)) continue;
    const [file, heading] = href.split("#");
    const target = file ? join(dirname(path), file) : path;
    const known = () => new Set([...withoutCode(target === path ? markdown : read(target)).matchAll(/^#+ (.+)$/gm)].map((match) => slugify(match[1])));

    if (!existsSync(target)) problems.push(`${relative(ROOT, path)}: link to a missing file: ${href}`);
    else if (heading && !known().has(decodeURIComponent(heading))) {
      problems.push(`${relative(ROOT, path)}: link to a missing heading: ${href}`);
    }
  }
}

/* The list of topics at the top of a CONCEPTS file ------------------------- */

function addContents(markdown, labels) {
  const { concepts } = parse(markdown);
  const lines = Object.entries(labels).flatMap(([level, label]) => {
    const links = concepts
      .filter(({ meta }) => meta?.endsWith(`level: ${level}`))
      .map(({ title }) => `[${title.replaceAll("*", "\\*")}](#${slugify(title)})`);
    return links.length > 0 ? `**${label}:** ${links.join(" · ")}` : [];
  });
  const contents = `<!-- contents -->\n${lines.join("\n\n")}\n<!-- /contents -->\n\n`;
  return markdown.replace(/<!-- contents -->[\s\S]*?<!-- \/contents -->\n\n/, "").replace(/^## /m, () => `${contents}## `);
}

/* Run ---------------------------------------------------------------------- */

const stacks = readdirSync(ROOT).filter((name) => /^\d\d-/.test(name));
const updates = [];
const linked = [...inBoth("README"), "docs/guide/README.md", "docs/guide/README.bn.md"].map((file) => join(ROOT, file));

for (const [folder, name] of [...stacks.map((stack) => [stack, "CONCEPTS"]), ...PAGES.map((page) => ["", page])]) {
  const paths = inBoth(name).map((file) => join(ROOT, folder, file));
  const missing = paths.filter((path) => !existsSync(path));
  if (missing.length > 0) {
    problems.push(`missing ${missing.map((path) => relative(ROOT, path)).join(", ")}`);
    continue;
  }

  const texts = paths.map((path, i) => (folder ? addContents(read(path), LEVELS[i]) : read(path)));
  const { code } = comparePair(folder || name, ...texts);
  if (folder) {
    checkCode(folder, code);
    linked.push(...inBoth("README").map((file) => join(ROOT, folder, file)));
  }

  paths.forEach((path, i) => {
    checkLinks(path, texts[i]);
    updates.push({ path, text: texts[i] }, { path: join(ROOT, "docs", "content", relative(ROOT, path)), text: texts[i] });
  });
}
for (const path of linked) checkLinks(path, read(path));

const outdated = updates.filter(({ path, text }) => !existsSync(path) || read(path) !== text);
if (checkOnly && outdated.length > 0) {
  problems.push(`${outdated.length} file(s) are out of date. Run: node scripts/sync-docs.mjs`);
}

if (problems.length > 0) {
  console.error(problems.map((problem) => `- ${problem}`).join("\n"));
  process.exit(1);
}

if (!checkOnly) {
  for (const { path, text } of outdated) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, text);
  }
}
console.log(`${stacks.length} stacks and ${PAGES.length} pages checked, ${checkOnly ? "all up to date" : `${outdated.length} file(s) updated`}.`);
