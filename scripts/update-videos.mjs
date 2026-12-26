/*
 * Checks every YouTube link in site/videos/ and writes down the video's title
 * and channel, as YouTube gives them. To add a video, write only its id:
 *
 *   "flexbox": { "en": "fYq5PXgSsbE", "bn": "2mgpIOpR1Qo" }
 *
 *   npm run videos
 *
 * YouTube also gives a title for videos that only paying members can watch, so
 * open a new video once before you add it.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { SITE } from "../site/content.mjs";

const folder = join(SITE, "videos");
const files = readdirSync(folder).map((name) => ({ path: join(folder, name), name, lessons: JSON.parse(readFileSync(join(folder, name), "utf8")) }));
const work = files.flatMap(({ name, lessons }) =>
  Object.entries(lessons).flatMap(([lesson, videos]) => Object.keys(videos).map((lang) => ({ name, lesson, videos, lang }))));
const total = work.length;
const problems = [];

async function check({ name, lesson, videos, lang }) {
  const id = videos[lang].id ?? videos[lang];
  const address = `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}`;
  const response = await fetch(address).catch(() => null);
  if (!response?.ok) return void problems.push(`${name}: ${lesson} (${lang}): ${id} can't be opened (${response?.status ?? "no answer"})`);
  const { title, author_name: channel } = await response.json();
  const tidy = (text) => text.replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, "").replace(/\s+/g, " ").trim();
  videos[lang] = { id, title: tidy(title), channel: tidy(channel) };
}

await Promise.all(Array.from({ length: 6 }, async () => { while (work.length > 0) await check(work.shift()); }));
for (const { path, lessons } of files) {
  const lines = Object.entries(lessons).map(([lesson, videos]) => `  ${JSON.stringify(lesson)}: {\n${Object.entries(videos).map(([lang, video]) => `    "${lang}": ${JSON.stringify(video)}`).join(",\n")}\n  }`);
  writeFileSync(path, `{\n${lines.join(",\n")}\n}\n`);
}
if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`All ${total} videos can be opened.`);
