/* Everything that all pages share: menus, search, exercises, quizzes and progress. */
import { getProgress, onProgress, saveLast, saveLessons, saveQuiz } from "./progress.js";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
export const strings = JSON.parse($("#strings").textContent);
const status = $("#status");
const digits = (value) => value.toLocaleString(strings.lang === "bn" ? "bn-BD" : "en", { useGrouping: false });

/* Menus ------------------------------------------------------------------------ */

const sidebar = $("#sidebar");
const backdrop = $(".backdrop");
const menuButton = $(".menu-button");

function setMenu(open) {
  sidebar.classList.toggle("open", open);
  backdrop.hidden = !open;
  menuButton.setAttribute("aria-expanded", String(open));
  for (const part of $$(".skip-link, .bar, main, .transport, .footer")) part.inert = open; // The keyboard stays in the menu.
  (open ? $(".close-button") : menuButton).focus();
}
menuButton.addEventListener("click", () => setMenu(true));
$(".close-button").addEventListener("click", () => setMenu(false));
backdrop.addEventListener("click", () => setMenu(false));
matchMedia("(min-width: 72rem)").addEventListener("change", () => { if (sidebar.classList.contains("open")) setMenu(false); });

const search = $("#search");
const input = $("#search-input");
const results = $("#search-results");
$(".search-button").addEventListener("click", (event) => {
  const open = search.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(open));
  if (open) input.focus();
});

$(".theme-button").addEventListener("click", () => {
  const root = document.documentElement;
  const current = root.dataset.theme ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  root.dataset.theme = current === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch { /* not saved */ }
});

const mega = $(".mega");
document.addEventListener("click", (event) => {
  if (!mega.contains(event.target)) mega.open = false;
  if (!search.contains(event.target)) results.hidden = true;
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (mega.open) { mega.open = false; $("summary", mega).focus(); }
  if (sidebar.classList.contains("open")) setMenu(false);
  if (!results.hidden) { results.hidden = true; input.focus(); }
});

// Bring the current lesson into view inside its list.
const current = $(".lesson-menu [aria-current]");
if (current && sidebar.clientHeight < sidebar.scrollHeight) sidebar.scrollTop = current.offsetTop - sidebar.clientHeight / 3;

/* Search ------------------------------------------------------------------------ */

const plain = (text) => text.normalize("NFC").toLowerCase();
let lessons = null;
const loadLessons = () => (lessons ??= fetch(`${strings.assets}/search-${strings.lang}.json`)
  .then((response) => { if (!response.ok) throw new Error(String(response.status)); return response.json(); })
  .then((list) => list.map((lesson) => ({ ...lesson, words: plain(lesson.words), body: plain(lesson.text) })))
  .catch((error) => { lessons = null; throw error; }));

function showMessage(text) {
  const message = document.createElement("p");
  message.textContent = status.textContent = text;
  results.replaceChildren(message);
}

async function runSearch() {
  const query = input.value;
  const terms = plain(query).split(/\s+/).filter(Boolean);
  status.textContent = "";
  if (terms.length === 0) {
    results.replaceChildren();
    results.hidden = true;
    return;
  }
  try {
    const list = await loadLessons();
    if (query !== input.value) return; // A newer search has started.
    const all = (text) => terms.every((term) => text.includes(term));
    const matches = list
      .map((lesson) => ({ lesson, rank: plain(lesson.title).startsWith(terms[0]) && all(lesson.words) ? 0 : all(lesson.words) ? 1 : all(`${lesson.words} ${lesson.body}`) ? 2 : 3 }))
      .filter(({ rank }) => rank < 3).sort((a, b) => a.rank - b.rank).slice(0, 12);
    if (matches.length === 0) showMessage(strings.noResults);
    else results.replaceChildren(...matches.map(({ lesson }) => {
      const link = document.createElement("a");
      const name = document.createElement("span");
      link.href = lesson.url;
      name.textContent = lesson.tutorial;
      link.append(lesson.title, name);
      return link;
    }));
  } catch {
    showMessage(strings.searchFailed);
  }
  results.hidden = false;
}

let searchTimer;
input.addEventListener("input", () => { clearTimeout(searchTimer); searchTimer = setTimeout(runSearch, 100); });
input.addEventListener("focus", ({ relatedTarget }) => { if (!search.contains(relatedTarget)) runSearch(); });
search.addEventListener("focusout", ({ relatedTarget }) => { if (relatedTarget && !search.contains(relatedTarget)) results.hidden = true; });
search.addEventListener("submit", async (event) => {
  event.preventDefault();
  await runSearch();
  $("a", results)?.click();
});
search.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
  const items = [input, ...$$("a", results)];
  const next = items[items.indexOf(document.activeElement) + (event.key === "ArrowDown" ? 1 : -1)];
  if (next) { event.preventDefault(); next.focus(); }
});

/* Copy buttons ------------------------------------------------------------------- */

for (const button of $$(".copy")) {
  let timer;
  button.addEventListener("click", async () => {
    const code = $("code", button.closest(".code"));
    let message = strings.copied;
    try {
      await navigator.clipboard.writeText(code.textContent);
    } catch {
      getSelection().selectAllChildren(code); // Copying can be refused, so select the code.
      message = strings.copyFailed;
    }
    button.textContent = status.textContent = message;
    clearTimeout(timer);
    timer = setTimeout(() => { button.textContent = strings.copy; status.textContent = ""; }, 2000);
  });
}

/* Exercises and quizzes ------------------------------------------------------------ */

// Shows whether the chosen answer is right, and says so.
function check(question) {
  const chosen = $("input:checked", question);
  const right = chosen?.value === question.dataset.answer;
  const feedback = $(".feedback", question);
  for (const choice of $$(".choice", question)) {
    const box = $("input", choice);
    choice.classList.toggle("right", box.value === question.dataset.answer);
    choice.classList.toggle("wrong", box === chosen && !right);
  }
  feedback.classList.toggle("is-wrong", !right);
  feedback.hidden = false;
  return right;
}

function clear(question) {
  $(".feedback", question).hidden = true;
  for (const choice of $$(".choice", question)) choice.classList.remove("right", "wrong");
}

const exercise = $(".exercise");
exercise?.addEventListener("submit", (event) => {
  event.preventDefault();
  const questions = $$(".question", exercise);
  const result = $(".exercise-score", exercise);
  const open = questions.find((question) => !$("input:checked", question));
  if (open) {
    result.textContent = strings.answerAll;
    return $("input", open).focus();
  }
  const right = questions.filter(check).length;
  result.textContent = `${digits(right)} / ${digits(questions.length)}`;
  if (right === questions.length) saveLessons([questions[0].dataset.lesson]);
});
exercise?.addEventListener("change", (event) => {
  clear(event.target.closest(".question"));
  $(".exercise-score", exercise).textContent = "";
});

// The quiz of a tutorial has several rounds. "Try new questions" shows the next one.
const quiz = $(".quiz");
const rounds = quiz ? $$(".round", quiz) : [];
let round = 0;

quiz?.addEventListener("submit", (event) => {
  event.preventDefault();
  const questions = $$(".question", rounds[round]);
  const right = questions.filter(check);
  const result = $(".result", quiz);
  const text = $(".score-text", result);
  $(".score strong", result).textContent = `${digits(right.length)} / ${digits(questions.length)}`;
  text.textContent = right.length === questions.length ? text.dataset.all : right.length >= questions.length * 0.7 ? text.dataset.most : text.dataset.some;
  $("[type=submit]", quiz).hidden = true;
  for (const question of questions) question.disabled = true;
  result.hidden = false;
  result.focus();
  saveQuiz(quiz.dataset.quiz, right.length);
});
quiz?.addEventListener("reset", () => {
  round = (round + 1) % rounds.length;
  for (const [index, element] of rounds.entries()) {
    element.hidden = index !== round;
    for (const question of $$(".question", element)) {
      question.disabled = index !== round;
      clear(question);
    }
  }
  $(".result", quiz).hidden = true;
  $("[type=submit]", quiz).hidden = false;
  scrollTo(0, 0);
});

/* Viva: one question at a time, like an examiner ------------------------------------ */

const examiner = $(".examiner");
if (examiner) {
  const questions = $$(".viva-question");
  const card = $(".examiner-card", examiner);
  const next = $(".next-question", examiner);
  const all = $(".show-all", examiner);
  const labels = [all.textContent, all.dataset.hide];
  let waiting = [];

  next.addEventListener("click", () => {
    // Every question comes once before any comes again.
    if (waiting.length === 0) waiting = [...questions];
    const [question] = waiting.splice(Math.floor(Math.random() * waiting.length), 1);
    const copy = question.cloneNode(true);
    copy.open = false;
    card.replaceChildren(copy);
    next.textContent = next.dataset.next;
  });
  all.addEventListener("click", () => {
    const open = all.textContent === labels[0];
    for (const question of questions) question.open = open;
    all.textContent = labels[Number(open)];
  });
  examiner.hidden = false;
}

/* Progress --------------------------------------------------------------------------- */

function showProgress() {
  const { lessons: done, quizzes } = getProgress();
  for (const mark of $$(".track [data-lesson]")) mark.classList.toggle("done", done.has(mark.dataset.lesson));
  for (const count of $$("[data-count]")) {
    const ids = count.dataset.count.split(" ");
    const finished = ids.filter((id) => done.has(id)).length;
    count.textContent = `${digits(finished)} / ${digits(ids.length)}`;
    count.classList.toggle("done", finished === ids.length);
  }
  for (const link of $$("a[data-lesson]")) {
    const finished = done.has(link.dataset.lesson);
    if (finished === link.classList.contains("done")) continue;
    link.classList.toggle("done", finished);
    if (finished) {
      const note = document.createElement("span");
      note.className = "visually-hidden";
      note.textContent = ` (${strings.done})`;
      link.append(note);
    } else $(".visually-hidden", link)?.remove();
  }
  for (const box of $$("[data-progress]")) {
    const total = Number(box.dataset.total);
    const count = Math.min(total, [...done].filter((id) => id.startsWith(`${box.dataset.progress}/`)).length);
    box.classList.toggle("started", count > 0);
    $("progress", box).value = count;
    $(".progress-text", box).textContent = `${digits(count)} / ${digits(total)}`;
  }
  for (const box of $$("[data-best]")) {
    const best = quizzes[box.dataset.best];
    box.hidden = best === undefined;
    if (best !== undefined) $("strong", box).textContent = `${digits(best)} / ${digits(Number(box.dataset.total))}`;
  }
}
onProgress(showProgress);
showProgress();

// The start page and the page of a tutorial lead back to the lesson that was open last.
const lesson = $("main[data-lesson]");
if (lesson) saveLast(lesson.dataset.lesson);
const start = $("[data-continue]");
const { last } = getProgress();
if (start && last?.startsWith(start.dataset.tutorial ? `${start.dataset.tutorial}/` : "")) {
  loadLessons().then((list) => {
    const found = list.find(({ url }) => url.endsWith(`/${last}`));
    if (!found) return;
    start.href = found.url;
    start.textContent = `${start.dataset.continue} ${found.title}`;
  }).catch(() => { /* keep the link to the first tutorial */ });
}

/* Larger parts load only on the pages that need them. */
if ($(".video")) import("./video.js").then(({ startVideo }) => $$(".video").forEach((node) => startVideo(node, strings)));
if ($(".editor")) import("./editor.js").then(({ startEditor }) => {
  for (const node of $$(".editor")) {
    const editor = startEditor(node, strings);
    const cast = node.closest(".cast");
    if (cast) import("./cast.js").then(({ startCast }) => startCast(cast, editor));
  }
});
