/*
 * Copies each stack's CONCEPTS files into docs/content/, because GitHub Pages
 * can only serve files inside docs/. Always edit the originals.
 *
 *   node scripts/sync-docs.mjs           check the files, then copy them
 *   node scripts/sync-docs.mjs --check   check only, without changing anything
 *
 * The checks: English and Bangla explain the same concepts with the same code,
 * every Bangla concept is written in Bangla, and code samples that name a
 * file still match that file.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const FILES = ["CONCEPTS.md", "CONCEPTS.bn.md"];
const checkOnly = process.argv.includes("--check");
const problems = [];

const read = (path) => readFileSync(path, "utf8").replaceAll("\r\n", "\n");
const withoutIndent = (text) => text.split("\n").map((line) => line.trim()).filter(Boolean).join("\n");

function parse(markdown) {
  const code = [...markdown.matchAll(/^```(\S*)[ \t]*(.*)\n([\s\S]*?)^```$/gm)]
    .map(([, language, title, body]) => ({ language, title: title.trim(), body }));
  const prose = markdown.replace(/^```[\s\S]*?^```$/gm, "");
  const concepts = prose.split(/^## /m).slice(1).map((text) => ({
    title: text.split("\n")[0],
    meta: text.match(/<!--\s*(id:.*?)\s*-->/)?.[1] ?? null,
    sections: [...text.matchAll(/<!--\s*(example|mistake)\s*-->/g)].map((match) => match[1]).join(),
    text,
  }));
  return { code, concepts };
}

function checkStack(stack, english, bangla) {
  const report = (message) => problems.push(`${stack}: ${message}`);
  const en = parse(english);
  const bn = parse(bangla);

  const outline = ({ concepts }) => concepts.map(({ meta, sections }) => `${meta} [${sections}]`);
  const [enOutline, bnOutline] = [outline(en), outline(bn)];
  for (let i = 0; i < Math.max(enOutline.length, bnOutline.length); i++) {
    if (enOutline[i] !== bnOutline[i]) report(`concept ${i + 1} differs: "${enOutline[i]}" and "${bnOutline[i]}"`);
  }

  for (const { title, meta, text } of [...en.concepts, ...bn.concepts]) {
    if (!meta) report(`"${title}" has no id comment`);
    if (bn.concepts.some((concept) => concept.text === text)) {
      // Bangla prose should clearly outweigh the English technical terms in it.
      const plain = text.replace(/`[^`]*`|<!--.*?-->/g, "");
      const banglaLetters = plain.match(/\p{Script=Bengali}/gu)?.length ?? 0;
      const latinLetters = plain.match(/[a-z]/gi)?.length ?? 0;
      if (banglaLetters < latinLetters * 2) report(`"${title}" has too little Bangla`);
    }
  }

  if (JSON.stringify(en.code) !== JSON.stringify(bn.code)) report("the code samples differ between languages");

  for (const { title, body } of en.code) {
    if (!/\.\w+$/.test(title)) continue; // Not a file name, such as "Terminal"
    const path = join(ROOT, stack, title);
    if (!existsSync(path)) report(`code sample names a missing file: ${title}`);
    else if (!withoutIndent(read(path)).includes(withoutIndent(body))) {
      report(`code sample no longer matches ${title}:\n    ${body.trim().split("\n")[0]}`);
    }
  }
}

const stacks = readdirSync(ROOT)
  .filter((name) => /^\d\d-/.test(name) && FILES.some((file) => existsSync(join(ROOT, name, file))));
const copies = [];

for (const stack of stacks) {
  const missing = FILES.filter((file) => !existsSync(join(ROOT, stack, file)));
  if (missing.length > 0) {
    problems.push(`${stack}: missing ${missing.join(", ")}`);
    continue;
  }
  const sources = FILES.map((file) => read(join(ROOT, stack, file)));
  checkStack(stack, ...sources);
  FILES.forEach((file, i) => copies.push({ path: join(ROOT, "docs", "content", stack, file), text: sources[i] }));
}

const outdated = copies.filter(({ path, text }) => !existsSync(path) || read(path) !== text);
if (checkOnly && outdated.length > 0) {
  problems.push(`docs/content is out of date (${outdated.length} files). Run: node scripts/sync-docs.mjs`);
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
console.log(`${stacks.length} stack(s) checked, ${checkOnly ? "all up to date" : `${outdated.length} file(s) copied`}.`);
