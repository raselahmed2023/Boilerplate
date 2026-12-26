/*
 * Checks every YouTube video in site/videos/ and writes down its title and
 * channel, as YouTube gives them. To add a video, write only its id. If just
 * one part of a long video is about the lesson, add the second where it starts:
 *
 *   "flexbox": { "id": "fYq5PXgSsbE" }
 *   "joins":   { "id": "7-NZ0MlPpJA", "start": 1830 }
 *
 * A lesson whose topics need more than one video has a list:
 *
 *   "flexbox": [{ "id": "fYq5PXgSsbE" }, { "id": "7-NZ0MlPpJA", "start": 60 }]
 *
 *   npm run videos              check all of them
 *   npm run videos -- css git   check only these tutorials
 *
 * The check finds videos that are gone or may not play on other websites. It
 * can't hear which language is spoken, and it doesn't notice videos that only
 * paying members can see. So play a new video in the lesson before you add it.
 * All videos must be in English and open to everyone.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { SITE } from "../site/content.mjs";

const folder = join(SITE, "videos");
const wanted = process.argv.slice(2);
const files = readdirSync(folder)
  .filter((name) => wanted.length === 0 || wanted.includes(name.replace(".json", "")))
  .map((name) => ({ path: join(folder, name), name, lessons: JSON.parse(readFileSync(join(folder, name), "utf8")) }));
const uses = files.flatMap(({ name, lessons }) => Object.entries(lessons).flatMap(([lesson, videos]) => [videos].flat().map((video) => ({ name, lesson, video, id: video.id }))));
const waiting = [...new Set(uses.map(({ id }) => id))];
const found = new Map();

const tidy = (text) => text.replace(/[\p{Extended_Pictographic}\p{Emoji_Modifier}\u{FE0F}\u{200D}]/gu, "").replace(/\s+/g, " ").trim();

async function look(id) {
  const video = encodeURIComponent(`https://www.youtube.com/watch?v=${id}`);
  const response = await fetch(`https://www.youtube.com/oembed?format=json&url=${video}`, { signal: AbortSignal.timeout(15_000) }).catch(() => null);
  found.set(id, response?.ok ? await response.json() : { problem: response?.status ?? "no answer" });
}

// A few at a time, and every video only once, so that YouTube isn't flooded.
await Promise.all(Array.from({ length: 10 }, async () => { while (waiting.length > 0) await look(waiting.shift()); }));

const problems = [];
for (const { name, lesson, video, id } of uses) {
  const { problem, title, author_name: channel } = found.get(id);
  if (problem) problems.push(`${name}: ${lesson}: ${id} can't be opened, or can't be played here (${problem})`);
  else Object.assign(video, { title: tidy(title), channel: tidy(channel) });
}
for (const { path, lessons } of files) {
  writeFileSync(path, `{\n${Object.entries(lessons).map(([lesson, video]) => `  ${JSON.stringify(lesson)}: ${JSON.stringify(video)}`).join(",\n")}\n}\n`);
}
if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`All ${found.size} videos of ${files.reduce((sum, { lessons }) => sum + Object.keys(lessons).length, 0)} lessons are on YouTube.`);
