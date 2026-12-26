/* Saves which lessons a learner has finished, and the best score of each quiz. */
import { TUTORIALS } from "../site/tutorials.mjs";
import { database } from "./database.js";
import { ApiError } from "./http.js";

const SLUGS = new Set(TUTORIALS.map(({ slug }) => slug));
const MAX_LESSONS = 1000;
const isLesson = (id) => typeof id === "string" && /^[a-z0-9-]{1,40}\/[a-z0-9-]{1,60}$/.test(id) && SLUGS.has(id.split("/")[0]);

export async function saveProgress(user, { lessons = [], quizzes = {} }) {
  const scores = quizzes && typeof quizzes === "object" && !Array.isArray(quizzes) ? Object.entries(quizzes) : null;
  if (!Array.isArray(lessons) || lessons.length > MAX_LESSONS || !lessons.every(isLesson)
    || !scores?.every(([slug, score]) => SLUGS.has(slug) && Number.isInteger(score) && score >= 0 && score <= 100)) {
    throw new ApiError(400, "BAD_PROGRESS", "The progress isn't valid.");
  }

  // MongoDB joins the old and the new progress in one step. Two devices that
  // save at the same time can't overwrite each other.
  const best = Object.fromEntries(scores.map(([slug, score]) => [`quizzes.${slug}`, { $max: [`$quizzes.${slug}`, score] }]));
  const { users } = await database();
  const saved = await users.findOneAndUpdate(
    { _id: user._id },
    [{ $set: { lessons: { $slice: [{ $setUnion: ["$lessons", { $literal: lessons }] }, MAX_LESSONS] }, ...best } }],
    { returnDocument: "after" },
  );
  if (!saved) throw new ApiError(401, "NOT_LOGGED_IN", "Log in first.");
  return saved;
}
