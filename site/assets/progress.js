/*
 * Remembers in this browser which lessons are done, the best score of each quiz
 * and the lesson that was open last. Nothing is sent anywhere.
 */
const KEY = "progress";
const listeners = new Set();
let memory = null; // Used when the browser blocks storage.

export function getProgress() {
  let saved = memory;
  try { saved = JSON.parse(localStorage.getItem(KEY)) ?? memory; } catch { /* use the copy in memory */ }
  return {
    lessons: new Set(Array.isArray(saved?.lessons) ? saved.lessons : []),
    quizzes: saved?.quizzes && typeof saved.quizzes === "object" ? saved.quizzes : {},
    last: typeof saved?.last === "string" ? saved.last : null,
  };
}

function save(changes) {
  const data = { ...getProgress(), ...changes };
  memory = { ...data, lessons: [...data.lessons] };
  try { localStorage.setItem(KEY, JSON.stringify(memory)); } catch { /* only in memory */ }
  for (const listener of listeners) listener();
}

export const onProgress = (listener) => listeners.add(listener);
export const saveLast = (lesson) => save({ last: lesson });
export const saveLessons = (lessons) => save({ lessons: new Set([...getProgress().lessons, ...lessons]) });

export function saveQuiz(slug, score) {
  const { quizzes } = getProgress();
  save({ quizzes: { ...quizzes, [slug]: Math.max(quizzes[slug] ?? 0, score) } });
}
