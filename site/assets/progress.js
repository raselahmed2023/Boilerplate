/*
 * Remembers which lessons are done and the best score of each quiz. Without an
 * account, that stays in this browser. With one, it is also saved in MongoDB
 * through /api/progress, so it is the same on every device.
 */
const KEY = "progress";
const listeners = new Set();
let memory = null; // Used when the browser blocks storage.

function read() {
  let saved = memory;
  try { saved = JSON.parse(localStorage.getItem(KEY)); } catch { /* use the copy in memory */ }
  return {
    lessons: Array.isArray(saved?.lessons) ? saved.lessons : [],
    quizzes: saved?.quizzes && typeof saved.quizzes === "object" ? saved.quizzes : {},
    name: typeof saved?.name === "string" ? saved.name : null,
    waiting: saved?.waiting === true,
  };
}

function write(data) {
  memory = data;
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* only in memory */ }
  for (const listener of listeners) listener();
}

export const onProgress = (listener) => listeners.add(listener);
export function getProgress() {
  const { lessons, quizzes, name } = read();
  return { lessons: new Set(lessons), quizzes, name };
}

function add(lessons, quizzes) {
  const data = read();
  const best = { ...data.quizzes };
  for (const [slug, score] of Object.entries(quizzes)) best[slug] = Math.max(best[slug] ?? 0, score);
  write({ ...data, lessons: [...new Set([...data.lessons, ...lessons])], quizzes: best, waiting: data.name !== null });
  if (data.name) return send();
}
export const saveLessons = (lessons) => add(lessons, {});
export const saveQuiz = (slug, score, lessons) => add(lessons, { [slug]: score });

export async function request(path, method = "GET", body) {
  const response = await fetch(`/api/${path}`, {
    method,
    headers: body ? { "Content-Type": "application/json" } : {},
    body: body && JSON.stringify(body),
  });
  const answer = await response.json().catch(() => ({}));
  if (!response.ok) throw Object.assign(new Error(answer.error?.message ?? "Request failed"), { status: response.status, code: answer.error?.code ?? "UNREACHABLE" });
  return answer.data;
}

// The account may know more than this browser, for example from another device.
export function useAccount({ name, lessons, quizzes }) {
  write({ name, lessons, quizzes, waiting: false });
}
export const forgetAccount = () => write({ name: null, lessons: [], quizzes: {}, waiting: false });

async function send() {
  const { lessons, quizzes } = read();
  try {
    useAccount(await request("progress", "PUT", { lessons, quizzes }));
  } catch (error) {
    // The login has ended. Keep the progress here, and stop sending it.
    if (error.status === 401) write({ ...read(), name: null, waiting: false });
    // Any other problem: "waiting" is still set, so the next page tries again.
  }
}

// Once per visit, and whenever something couldn't be sent before.
export function startSync() {
  const { name, waiting } = read();
  if (!name) return;
  let fresh = false;
  try { fresh = sessionStorage.getItem("synced") === "yes"; sessionStorage.setItem("synced", "yes"); } catch { /* sync on every page */ }
  if (waiting || !fresh) send();
}
