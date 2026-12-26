/*
 * The HTML of every kind of page. Text comes from text.mjs, lessons from the
 * CONCEPTS files, and everything else about a lesson from site/practice,
 * site/viva, site/videos and site/examples. scripts/build-site.mjs puts them
 * together.
 */
import { escapeHtml as esc, highlight } from "./assets/highlight.js";
import { MATH, RESOURCES } from "./resources.mjs";
import { LANGS, TEXT, number } from "./text.mjs";
import { LANGUAGES, LEVELS, REPOSITORY, STEPS, TUTORIALS } from "./tutorials.mjs";

const other = { en: "bn", bn: "en" };
export const address = (lang, path) => (lang === "bn" ? `/bn${path === "/" ? "" : path}` : path);
const json = (value) => JSON.stringify(value).replaceAll("<", "\\u003c");

const ICONS = {
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  theme: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h1M4 12h1M4 18h1"/>',
  back: '<path d="M14.5 5.5L8 12l6.5 6.5"/>',
  on: '<path d="M9.5 5.5L16 12l-6.5 6.5"/>',
  out: '<path d="M8.5 7H17v8.5M17 7L7 17"/>',
  play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>',
  pause: '<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/>',
  sound: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/>',
  muted: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
  full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
};
const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
const LOGO = '<svg class="logo" viewBox="0 0 32 32" aria-hidden="true"><path d="M11 9l-6 7 6 7"/><path class="logo-play" d="M16 9l11 7-11 7z"/></svg>';

/* The frame around every page ----------------------------------------------- */

const menus = new Map(); // The same list of tutorials is on hundreds of pages.

export function layout({ site, lang, path, title, description, body, tutorial = null, lesson = null, kind = "page", index = true, strings = null, after = "" }) {
  const t = TEXT[lang];
  const go = (target) => address(lang, target);
  const here = (target) => (target === path ? ' aria-current="page"' : "");
  const fullTitle = title ? `${title} | ${t.site}` : `${t.site}: ${t.tagline}`;
  const mainLinks = [["/try", t.editor], ["/quizzes", t.quizzes], ["/viva", t.viva], ["/path", t.path], ["/blog", t.blog]]
    .map(([target, label]) => `<a href="${go(target)}"${here(target)}>${label}</a>`);
  const menuKey = `${lang}/${tutorial?.slug}`;
  if (!menus.has(menuKey)) menus.set(menuKey, STEPS.map((step, index) => `<section><h2>${t.step(number(index + 1, lang))} · ${esc(step.title[lang])}</h2><ul>${step.tutorials.map((item) =>
    `<li><a href="${go(`/${item.slug}`)}"${item.slug === tutorial?.slug ? ' aria-current="true"' : ""}><span class="nr">${number(TUTORIALS.findIndex(({ slug }) => slug === item.slug) + 1, lang)}</span>${esc(item.name[lang])}</a></li>`).join("")}</ul></section>`).join(""));
  const menu = menus.get(menuKey);

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
${index ? `<link rel="canonical" href="${site.url}${go(path)}">
<link rel="alternate" hreflang="en" href="${site.url}${address("en", path)}">
<link rel="alternate" hreflang="bn" href="${site.url}${address("bn", path)}">
<link rel="alternate" hreflang="x-default" href="${site.url}${address("en", path)}">` : '<meta name="robots" content="noindex">'}
<meta property="og:site_name" content="${t.site}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title || t.tagline)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${site.url}${go(path)}">
<meta property="og:locale" content="${lang === "bn" ? "bn_BD" : "en_US"}">
<meta property="og:image" content="${site.url}/social-card.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(`${t.site}: ${t.tagline}`)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#12132d">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/icon-180.png">
<script src="${site.assets}/theme.js"></script>
<link rel="stylesheet" href="${site.assets}/site.css">
<script type="module" src="${site.assets}/site.js"></script>
</head>
<body class="${kind}">
<a class="skip-link" href="#main">${t.skip}</a>
<header class="bar">
  <button class="icon-button menu-button" type="button" aria-controls="sidebar" aria-expanded="false" aria-label="${t.menu}">${icon("menu")}</button>
  <a class="brand" href="${go("/")}">${LOGO}${t.site}</a>
  <nav class="main-nav" aria-label="${t.menu}">
    <details class="mega"><summary>${t.tutorials}${icon("down")}</summary><div class="mega-panel">${menu}</div></details>
    ${mainLinks.join("\n    ")}
  </nav>
  <button class="icon-button search-button" type="button" aria-controls="search" aria-expanded="false" aria-label="${t.search}">${icon("search")}</button>
  <form class="search" id="search" role="search">
    <input id="search-input" type="search" autocomplete="off" placeholder="${t.search}" aria-label="${t.search}">
    <div class="search-results" id="search-results" hidden></div>
  </form>
  <a class="language" href="${address(other[lang], path)}" hreflang="${other[lang]}" lang="${other[lang]}" title="${t.language}">${LANGS[other[lang]]}</a>
  <button class="icon-button theme-button" type="button" aria-label="${t.theme}">${icon("theme")}</button>
</header>
<div class="frame">
<aside class="sidebar" id="sidebar" aria-label="${tutorial ? t.lessons : t.menu}">
  <button class="icon-button close-button" type="button" aria-label="${t.closeMenu}">${icon("close")}</button>
  <nav class="drawer-links" aria-label="${t.menu}">${mainLinks.join("")}<a href="${go("/glossary")}"${here("/glossary")}>${t.glossary}</a></nav>
  ${tutorial ? lessonMenu(tutorial, lang, path) : `<div class="drawer-menu">${menu}</div>`}
</aside>
<div class="backdrop" hidden></div>
<main id="main" tabindex="-1"${lesson ? ` data-lesson="${lesson}"` : ""}>
${body}
</main>
</div>
${after}
<footer class="footer">
  <p>${t.footer}</p>
  <nav aria-label="${t.more}"><a href="${go("/path")}">${t.path}</a> <a href="${go("/glossary")}">${t.glossary}</a> <a href="${go("/blog")}">${t.blog}</a> <a href="${REPOSITORY}">${t.source}</a></nav>
</footer>
<div class="visually-hidden" id="status" role="status"></div>
<script type="application/json" id="strings">${json({ ...strings, lang, assets: site.assets, copy: t.copy, copied: t.copied, copyFailed: t.copyFailed, noResults: t.noResults, searchFailed: t.searchFailed, done: t.done, answerAll: t.answerAll })}</script>
</body>
</html>
`;
}

function lessonMenu(tutorial, lang, path) {
  const t = TEXT[lang];
  const item = (target, label, attributes = "") =>
    `<li><a href="${address(lang, target)}"${target === path ? ' aria-current="page"' : ""}${attributes}>${esc(label)}</a></li>`;
  const group = (level) => `<h2>${t[level]}</h2><ul>${tutorial.lessons.filter((lesson) => lesson.level === level).map((lesson) =>
    item(`/${tutorial.slug}/${lesson.id}`, lesson[lang].title, ` data-lesson="${tutorial.slug}/${lesson.id}" data-nr="${number(tutorial.lessons.indexOf(lesson) + 1, lang)}"`)).join("")}</ul>`;
  return `<nav class="lesson-menu" aria-label="${t.lessons}">
    <ul>${item(`/${tutorial.slug}`, t.tutorial(tutorial.name[lang]))}</ul>
    ${LEVELS.map(group).join("\n    ")}
    <h2>${t.practice}</h2>
    <ul>${item(`/${tutorial.slug}/quiz`, t.quiz(tutorial.name[lang]))}${item(`/${tutorial.slug}/viva`, t.vivaOf(tutorial.name[lang]))}${item(`/${tutorial.slug}/project`, t.project)}</ul>
  </nav>`;
}

/* Parts --------------------------------------------------------------------- */

// The bar at the bottom of every page of a tutorial: back, where you are, and on.
export function transport(tutorial, lang, path) {
  const t = TEXT[lang];
  const next = TUTORIALS[TUTORIALS.findIndex(({ slug }) => slug === tutorial.slug) + 1];
  const { slug, lessons } = tutorial;
  const name = tutorial.name[lang];
  const pages = [
    [`/${slug}`, t.tutorial(name)],
    ...lessons.map((lesson) => [`/${slug}/${lesson.id}`, lesson[lang].title]),
    [`/${slug}/quiz`, t.quiz(name)],
    [`/${slug}/viva`, t.vivaOf(name)],
    [`/${slug}/project`, t.project],
    ...(next ? [[`/${next.slug}`, t.tutorial(next.name[lang])]] : []),
  ];
  const index = pages.findIndex(([target]) => target === path);
  const link = (page, label, rel, mark) => page
    ? `<a class="step-${rel}" rel="${rel}" href="${address(lang, page[0])}">${rel === "prev" ? mark : ""}<span class="step-text"><span>${label}</span><strong>${esc(page[1])}</strong></span>${rel === "next" ? mark : ""}</a>`
    : `<span class="step-${rel}"></span>`;
  const here = index <= lessons.length ? index : 0;
  return `<nav class="transport" aria-label="${t.previous}, ${t.next}">
  ${link(pages[index - 1], t.previous, "prev", icon("back"))}
  <div class="where"><span class="track" aria-hidden="true">${lessons.map((lesson, position) => `<i data-lesson="${slug}/${lesson.id}"${position + 1 === here ? ' class="here"' : ""}></i>`).join("")}</span>${here ? `<span class="count">${number(here, lang)} / ${number(lessons.length, lang)}</span>` : ""}</div>
  ${link(pages[index + 1], t.next, "next", icon("on"))}
</nav>`;
}

const progress = (tutorial, lang) => `<div class="progress" data-progress="${tutorial.slug}" data-total="${tutorial.lessons.length}">
  <progress max="${tutorial.lessons.length}" value="0" aria-label="${TEXT[lang].progress}"></progress>
  <span class="progress-text" aria-hidden="true">${number(0, lang)} / ${number(tutorial.lessons.length, lang)}</span>
</div>`;

const pick = (value, lang) => (Array.isArray(value) ? value[lang === "bn" ? 1 : 0] : value);

// Mixes the answers, but always in the same way, so that both languages agree.
function shuffled(count, seedText) {
  let seed = [...seedText].reduce((sum, letter) => (sum * 31 + letter.codePointAt(0)) >>> 0, 7);
  const order = Array.from({ length: count }, (_, index) => index);
  for (let i = count - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = Math.floor((seed / 2 ** 32) * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function question({ q, a, why }, { id, round, name, lang, render, legend, link = "", disabled = false }) {
  const t = TEXT[lang];
  const order = shuffled(a.length, `${id}${round || ""}`);
  const choices = order.map((answer, index) =>
    `<label class="choice"><input type="radio" name="${name}" value="${index}" required><span>${render.inline(pick(a[answer], lang))}</span></label>`);
  return `<fieldset class="question" data-lesson="${id}" data-answer="${order.indexOf(0)}"${disabled ? " disabled" : ""}>
  <legend><span class="question-number">${legend}</span>${render.inline(pick(q, lang))}</legend>
  ${choices.join("\n  ")}
  <div class="feedback" hidden>
    <p class="verdict"><strong class="when-right">${t.right}</strong><strong class="when-wrong">${t.wrong}</strong> <span class="when-wrong">${t.rightAnswer} ${render.inline(pick(a[0], lang))}</span></p>
    <p>${render.inline(pick(why, lang))}</p>${link}
  </div>
</fieldset>`;
}

const vivaQuestion = ({ q, a }, lang, render) => `<details class="viva-question">
  <summary>${render.inline(pick(q, lang))}</summary>
  <p>${render.inline(pick(a, lang))}</p>
</details>`;

// YouTube is asked for nothing until somebody presses play. site/assets/video.js keeps the learner in the lesson.
const videoPlayer = ({ id, start, title, channel }, t) => `<div class="video" data-video="${id}"${start ? ` data-start="${start}"` : ""}>
  <div class="video-screen"><button class="player" type="button">
    <span class="player-play">${icon("play")}</span>
    <span class="visually-hidden">${t.playVideo}</span>
    <strong lang="en" translate="no">${esc(title)}</strong>
    <span lang="en" translate="no">${esc(channel)}</span>
  </button></div>
  <div class="video-bar" hidden>
    <div class="video-line"><input class="video-position" type="range" min="0" value="0" step="1" aria-label="${t.position}"><span class="video-time" aria-hidden="true"></span></div>
    <button class="video-play" type="button" aria-label="${t.play}" data-play="${t.play}" data-pause="${t.pause}">${icon("play")}${icon("pause")}</button>
    <button class="video-mute" type="button" aria-label="${t.mute}" title="${t.mute}" aria-pressed="false">${icon("sound")}${icon("muted")}</button>
    <button class="video-captions" type="button" aria-label="${t.captions}" title="${t.captions}" aria-pressed="false">CC</button>
    <select class="video-speed" aria-label="${t.speed}" title="${t.speed}">${[0.5, 0.75, 1, 1.25, 1.5, 2].map((rate) => `<option value="${rate}"${rate === 1 ? " selected" : ""}>${rate}×</option>`).join("")}</select>
    <button class="video-full" type="button" aria-label="${t.fullScreen}" title="${t.fullScreen}">${icon("full")}</button>
  </div>
  <p class="video-problem" role="alert" hidden>${t.videoProblem}</p>
</div>`;

const videoSection = (videos, t) => `<section class="videos">
<h2 class="visually-hidden">${videos.length > 1 ? t.videos : t.video}</h2>
<div class="video-list of-${videos.length}">
${videos.map((video) => videoPlayer(video, t)).join("\n")}
</div>
<noscript><p>${t.needsScript}</p></noscript>
</section>`;

export function editor({ kind, code, lang, auto = false, tables = "", full = "" }) {
  const t = TEXT[lang];
  const { file } = LANGUAGES[kind];
  return `<div class="editor" data-kind="${kind}"${auto ? " data-auto" : ""}>
  <div class="editor-bar">
    <button type="button" class="button run" disabled>${t.run}</button>
    <button type="button" class="button quiet reset" disabled>${t.reset}</button>
    ${full ? `<a class="button quiet full" href="${full}">${t.fullEditor}</a>` : ""}
    <noscript>${t.needsScript}</noscript>
  </div>
  <div class="panes">
    <section class="pane" aria-label="${t.yourCode}">
      <h2 class="pane-title"><span lang="en" translate="no">${file}</span></h2>
      <div class="code-input" lang="en" translate="no"><pre aria-hidden="true"><code></code></pre><textarea aria-label="${t.yourCode}" aria-describedby="editor-keys" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off">
${esc(code)}</textarea></div>
    </section>
    <section class="pane" aria-label="${t.output}">
      <h2 class="pane-title">${t.output}</h2>
      <div class="output" aria-live="polite" translate="no"></div>
    </section>
  </div>
  <p class="hint" id="editor-keys">${t.keys}${t.playgroundNote[kind] ? ` ${t.playgroundNote[kind]}` : ""}</p>
  ${tables}
</div>`;
}

export function editorStrings(lang) {
  const { run, stop, output, loading, running, stopped, tooLong, loadFailed, playgroundFailed, noOutput, noOutputSql, rows, changed } = TEXT[lang];
  return { run, stop, output, loading, running, stopped, tooLong, loadFailed, playgroundFailed, noOutput, noOutputSql, rows, changed };
}

/* Pages ---------------------------------------------------------------------- */

// All courses in the order in which people should learn them: a column for each step, and a number for each course.
function courseMap({ lang, tutorials, link, note, extra = () => "" }) {
  const t = TEXT[lang];
  const course = (tutorial) => `<li><a class="course" href="${address(lang, link(tutorial))}">
      <span class="nr">${number(tutorials.indexOf(tutorial) + 1, lang)}</span>
      <span class="mark" lang="en" translate="no" aria-hidden="true">${esc(tutorial.mark)}</span>
      <span class="course-text"><strong>${esc(tutorial.name[lang])}</strong><span>${note(tutorial)}</span></span>
      ${extra(tutorial)}
    </a></li>`;
  return `<ol class="map">
${STEPS.map((step, index) => `<li class="stage hue-${index + 1}">
  <h2><span>${t.step(number(index + 1, lang))}</span>${esc(step.title[lang])}</h2>
  <ol>
    ${tutorials.filter((item) => item.step.id === step.id).map(course).join("\n    ")}
  </ol>
</li>`).join("\n")}
</ol>`;
}

export function homePage({ lang, hero, tutorials }) {
  const t = TEXT[lang];
  const go = (target) => address(lang, target);
  return `<div class="hero">
  <div class="hero-text">
    <h1>${t.heroTitle}</h1>
    <p><a class="button big" href="${go("/html")}" data-continue="${t.heroContinue}">${t.heroStart}</a></p>
  </div>
  <div class="cast">
    ${editor({ kind: "html", code: hero, lang, auto: true })}
    <div class="cast-bar" hidden>
      <button class="cast-play" type="button" aria-label="${t.play}" data-play="${t.play}" data-pause="${t.pause}">${icon("play")}${icon("pause")}</button>
      <progress max="1" value="0" aria-hidden="true"></progress>
      <span>${t.heroEditor}</span>
    </div>
  </div>
</div>
<div class="wide">
${courseMap({ lang, tutorials, link: ({ slug }) => `/${slug}`, note: ({ lessons }) => t.lessonCount(number(lessons.length, lang)), extra: (tutorial) => progress(tutorial, lang) })}
<section class="practice">
  <h2>${t.practice}</h2>
  <ul>${[["/try", t.editor], ["/quizzes", t.quizzes], ["/viva", t.viva], ["/blog", t.blog]].map(([target, label]) => `<li><a href="${go(target)}">${label}${icon("on")}</a></li>`).join("")}</ul>
</section>
</div>`;
}

// The lessons in their order: a column for each level.
// Links to other people's explanations of the mathematics: all of them for a course, the fitting ones for a lesson.
const outside = (url, lang, content) => `<li><a href="${esc(url)}" target="_blank" rel="noopener">${content}${icon("out")}<span class="visually-hidden">(${TEXT[lang].newTab})</span></a></li>`;

function mathOfCourse({ slug, lessons }, lang) {
  if (!lessons.some(({ id }) => MATH[`${slug}/${id}`])) return "";
  return `
<section class="math">
  <h2>${TEXT[lang].math}</h2>
  <p>${TEXT[lang].mathLead}</p>
  <ul>${Object.values(RESOURCES).map(({ name, url, kind, text }) =>
    outside(url, lang, `<strong lang="en" translate="no">${esc(name)}</strong><small>${esc(kind[lang])}</small><span class="math-text">${esc(text[lang])}</span>`)).join("\n  ")}</ul>
</section>`;
}

const mathOfLesson = (id, lang) => (MATH[id] ? `<section class="math">
  <h2>${TEXT[lang].math}</h2>
  <ul>${MATH[id].map(([resource, title, url]) =>
    outside(url, lang, `<strong lang="en" translate="no">${esc(title)}</strong><small><span lang="en" translate="no">${esc(RESOURCES[resource].name)}</span>: ${esc(RESOURCES[resource].kind[lang])}</small>`)).join("\n  ")}</ul>
</section>
` : "");

export function tutorialPage({ lang, tutorial, render }) {
  const t = TEXT[lang];
  const path = `/${tutorial.slug}`;
  const step = STEPS.findIndex(({ id }) => id === tutorial.step.id);
  const level = (name) => {
    const lessons = tutorial.lessons.filter((lesson) => lesson.level === name);
    return `<details class="block" open>
  <summary>${icon("down")}<h2>${t[name]}</h2><span class="block-count" data-count="${lessons.map(({ id }) => `${tutorial.slug}/${id}`).join(" ")}">${number(0, lang)} / ${number(lessons.length, lang)}</span></summary>
  <ol>${lessons.map((lesson) => `<li><a href="${address(lang, `${path}/${lesson.id}`)}" data-lesson="${tutorial.slug}/${lesson.id}" data-nr="${number(tutorial.lessons.indexOf(lesson) + 1, lang)}">${esc(lesson[lang].title)}</a></li>`).join("")}</ol>
</details>`;
  };
  return `<div class="course-head hue-${step + 1}">
  <span class="mark" lang="en" translate="no" aria-hidden="true">${esc(tutorial.mark)}</span>
  <div>
    <p class="crumbs"><a href="${address(lang, "/")}">${t.step(number(step + 1, lang))}</a> <span>${esc(tutorial.step.title[lang])}</span></p>
    <h1>${esc(t.tutorial(tutorial.name[lang]))}</h1>
    <div class="lead">${render.blocks(tutorial[lang].intro)}</div>
    <p><a class="button big" href="${address(lang, `${path}/${tutorial.lessons[0].id}`)}" data-continue="${t.continueLearning}" data-tutorial="${tutorial.slug}">${t.startLearning}</a></p>
    ${progress(tutorial, lang)}
    <p class="hint">${t.progressHint}</p>
  </div>
</div>
<div class="columns">
${LEVELS.map(level).join("\n")}
</div>
<div class="columns after">
  <a class="after-link" href="${address(lang, `${path}/quiz`)}"><strong>${esc(t.quiz(tutorial.name[lang]))}</strong><span>${t.quizLead(number(tutorial.lessons.length, lang))}</span></a>
  <a class="after-link" href="${address(lang, `${path}/viva`)}"><strong>${esc(t.vivaOf(tutorial.name[lang]))}</strong><span>${t.vivaListLead}</span></a>
  <a class="after-link" href="${address(lang, `${path}/project`)}"><strong>${t.project}</strong><span>${t.projectLead}</span></a>
</div>${mathOfCourse(tutorial, lang)}`;
}

// On a wide screen, the lesson is on the left and its example runs on the right.
export function lessonPage({ lang, tutorial, lesson, render, tables }) {
  const t = TEXT[lang];
  const id = `${tutorial.slug}/${lesson.id}`;
  const [main, ...rest] = render.sections(lesson[lang].lines);
  const bench = lesson.example ? `<section class="bench" aria-label="${t.example}">
${editor({ kind: lesson.runs, code: lesson.example, lang, full: address(lang, `/try/${id}`), tables: lesson.runs === "sql" ? tableList(tables, lang, false) : "" })}
</section>
` : "";
  return `<div class="lesson">
<div class="read">
<p class="crumbs"><a href="${address(lang, `/${tutorial.slug}`)}">${esc(tutorial.name[lang])}</a> <span>${t[lesson.level]}</span></p>
<h1>${esc(lesson[lang].title)}</h1>
${videoSection(lesson.videos, t)}
${render.wrap(main)}
</div>
${bench}<div class="read">
${rest.map(render.wrap).join("\n")}
${mathOfLesson(id, lang)}<form class="exercise" novalidate>
  <h2>${t.lessonQuiz}</h2>
  ${lesson.quiz.map((item, index) => question(item, { id, round: index, name: `answer-${index + 1}`, lang, render, legend: `${t.question} ${number(index + 1, lang)} ${t.of} ${number(lesson.quiz.length, lang)}` })).join("\n  ")}
  <div class="exercise-end"><button class="button" type="submit">${t.check}</button> <strong class="exercise-score" role="status"></strong></div>
  <noscript><p>${t.needsScript}</p></noscript>
</form>
<section class="viva">
  <h2>${t.viva}</h2>
  ${lesson.viva.map((item) => vivaQuestion(item, lang, render)).join("\n  ")}
</section>
</div>
</div>`;
}

export function quizPage({ lang, tutorial, render }) {
  const t = TEXT[lang];
  const total = tutorial.lessons.length;
  const path = `/${tutorial.slug}/quiz`;
  return `<p class="crumbs"><a href="${address(lang, `/${tutorial.slug}`)}">${esc(tutorial.name[lang])}</a></p>
<h1>${esc(t.quiz(tutorial.name[lang]))}</h1>
<p class="lead">${t.quizLead(number(total, lang))}</p>
<form class="quiz" data-quiz="${tutorial.slug}">
  <div class="result" tabindex="-1" hidden><p class="score">${t.score} <strong></strong></p><p class="score-text" data-all="${esc(t.scoreText.all)}" data-most="${esc(t.scoreText.most)}" data-some="${esc(t.scoreText.some)}"></p><button class="button" type="reset">${t.newQuestions}</button></div>
  ${tutorial.lessons[0].quiz.map((_, round) => `<div class="round"${round > 0 ? " hidden" : ""}>
  ${tutorial.lessons.map((lesson, index) => question(lesson.quiz[round], {
    id: `${tutorial.slug}/${lesson.id}`,
    round,
    name: `${lesson.id}-${round + 1}`,
    lang,
    render,
    disabled: round > 0,
    legend: `${t.question} ${number(index + 1, lang)} ${t.of} ${number(total, lang)}`,
    link: `<p>${t.readLesson} <a href="${address(lang, `/${tutorial.slug}/${lesson.id}`)}">${esc(lesson[lang].title)}</a></p>`,
  })).join("\n  ")}
  </div>`).join("\n  ")}
  <button class="button" type="submit">${t.finish}</button>
  <noscript><p>${t.needsScript}</p></noscript>
</form>`;
}

export function vivaPage({ lang, tutorial, render }) {
  const t = TEXT[lang];
  const path = `/${tutorial.slug}/viva`;
  const list = (level) => `<h2>${t[level]}</h2>
${tutorial.lessons.filter((lesson) => lesson.level === level).map((lesson) => `<section class="viva">
  <h3><a href="${address(lang, `/${tutorial.slug}/${lesson.id}`)}">${esc(lesson[lang].title)}</a></h3>
  ${lesson.viva.map((item) => vivaQuestion(item, lang, render)).join("\n  ")}
</section>`).join("\n")}`;
  return `<p class="crumbs"><a href="${address(lang, `/${tutorial.slug}`)}">${esc(tutorial.name[lang])}</a></p>
<h1>${esc(t.vivaOf(tutorial.name[lang]))}</h1>
<p class="lead">${t.vivaLead}</p>
<div class="examiner" hidden>
  <div class="examiner-card" aria-live="polite"></div>
  <button class="button next-question" type="button" data-next="${t.askNext}">${t.askMe}</button>
  <button class="button quiet show-all" type="button" data-hide="${t.hideAll}">${t.showAll}</button>
</div>
${LEVELS.map(list).join("\n")}`;
}

export function projectPage({ lang, tutorial, render }) {
  const t = TEXT[lang];
  const path = `/${tutorial.slug}/project`;
  const doc = tutorial[lang].project;
  return `<p class="crumbs"><a href="${address(lang, `/${tutorial.slug}`)}">${esc(tutorial.name[lang])}</a></p>
<h1>${t.project}</h1>
<p class="lead">${t.projectLead}</p>
<p><a class="button" href="${REPOSITORY}/tree/main/${tutorial.folder}">${t.code}</a></p>
${render.blocks(doc.intro.filter((line) => line !== "---"))}
${doc.parts.map((part) => section(part, render)).join("\n")}`;
}

const section = (part, render) => `<h2 id="${esc(part.anchor)}">${esc(part.title)}</h2>
${render.blocks(part.lines.filter((line) => line !== "---")).replace(/<(\/?)h([23])\b/g, (_, slash, level) => `<${slash}h${Number(level) + 1}`)}`;

const onThisPage = (doc, lang) => `<nav class="contents" aria-label="${TEXT[lang].onThisPage}"><strong>${TEXT[lang].onThisPage}</strong><ul>${doc.parts.map((part) => `<li><a href="#${esc(part.anchor)}">${esc(part.title)}</a></li>`).join("")}</ul></nav>`;

export const documentPage = ({ doc, render, lang }) => `<div class="article">
${onThisPage(doc, lang)}
<article>
<h1>${esc(doc.title)}</h1>
<div class="lead">${render.blocks(doc.intro)}</div>
${doc.parts.map((part) => section(part, render)).join("\n")}
</article>
</div>`;

export function quizzesPage({ lang, tutorials }) {
  const t = TEXT[lang];
  return `<h1>${t.quizzes}</h1>
<p class="lead">${t.quizzesLead}</p>
${courseMap({ lang, tutorials, link: ({ slug }) => `/${slug}/quiz`, note: ({ lessons }) => t.questionCount(number(lessons.length, lang)), extra: ({ slug, lessons }) => `<span class="best" data-best="${slug}" data-total="${lessons.length}" hidden>${t.best} <strong></strong></span>` })}`;
}

export function vivaListPage({ lang, tutorials }) {
  const t = TEXT[lang];
  return `<h1>${t.viva}</h1>
<p class="lead">${t.vivaListLead}</p>
${courseMap({ lang, tutorials, link: ({ slug }) => `/${slug}/viva`, note: ({ lessons }) => t.questionCount(number(lessons.reduce((sum, lesson) => sum + lesson.viva.length, 0), lang)) })}`;
}

export function editorsPage({ lang, starters }) {
  const t = TEXT[lang];
  return `<h1>${t.editor}</h1>
<p class="lead">${t.editorLead}</p>
<ul class="cards">${Object.entries(LANGUAGES).map(([kind, { name, extension }]) => `<li class="card">
  <h2><a href="${address(lang, `/try/${kind}`)}">${name}</a></h2>
  <pre class="peek" lang="en" translate="no" aria-hidden="true"><code>${highlight(starters[kind].split("\n").slice(0, 6).join("\n"), extension)}</code></pre>
</li>`).join("\n")}</ul>`;
}

const tableList = (tables, lang, open = true) => {
  const t = TEXT[lang];
  return `<details class="tables"${open ? " open" : ""}><summary>${t.tables}</summary><p>${t.tablesHint}</p><ul lang="en" translate="no">${tables.map(({ name, columns }) =>
    `<li><strong>${esc(name)}</strong> ${columns.map(esc).join(", ")}</li>`).join("")}</ul></details>`;
};

export function tryPage({ lang, kind, code, tutorial = null, lesson = null, tables, neighbors = [] }) {
  const t = TEXT[lang];
  const back = lesson && address(lang, `/${tutorial.slug}/${lesson.id}`);
  const [previous, next] = neighbors.map((item) => item && address(lang, `/try/${tutorial.slug}/${item.id}`));
  return `<div class="try-head">
  <h1>${esc(lesson ? lesson[lang].title : LANGUAGES[kind].name)}</h1>
  ${lesson ? `<p>${t.exampleFor} <a href="${back}">${esc(t.tutorial(tutorial.name[lang]))}</a></p>
  <nav class="try-nav" aria-label="${t.example}">${previous ? `<a class="button quiet" href="${previous}">« ${t.previous}</a>` : ""}<a class="button quiet" href="${back}">${t.backToLesson}</a>${next ? `<a class="button quiet" href="${next}">${t.next} »</a>` : ""}</nav>` : `<p>${t.editorLead}</p>`}
</div>
${editor({ kind, code, lang, tables: kind === "sql" ? tableList(tables, lang) : "" })}`;
}

export function notFoundPage({ lang }) {
  const t = TEXT[lang];
  return `<h1>${t.notFound}</h1>
<p class="lead">${t.notFoundLead}</p>
<ul class="plain-list">${TUTORIALS.map((tutorial) => `<li><a href="${address(lang, `/${tutorial.slug}`)}">${esc(t.tutorial(tutorial.name[lang]))}</a></li>`).join("")}</ul>`;
}

/* Blog ----------------------------------------------------------------------- */

const day = (date, lang) => new Intl.DateTimeFormat(lang === "bn" ? "bn-BD" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(date));
const facts = (post, lang) => `<p class="facts"><time datetime="${post.date}">${day(post.date, lang)}</time> <span>${TEXT[lang].minutes(number(post[lang].minutes, lang))}</span></p>`;

export function blogPage({ lang, posts }) {
  const t = TEXT[lang];
  return `<h1>${t.blog}</h1>
<ul class="posts">${posts.map((post) => `<li>
  ${facts(post, lang)}
  <div><h2><a href="${address(lang, `/blog/${post.slug}`)}">${esc(post[lang].doc.title)}</a></h2>
  <p>${esc(post[lang].summary)}</p></div>
</li>`).join("\n")}</ul>`;
}

export function postPage({ lang, post, posts, render }) {
  const t = TEXT[lang];
  const { doc, lead, rest } = post[lang];
  const index = posts.indexOf(post);
  const others = [1, 2, 3].map((step) => posts[(index + step) % posts.length]);
  const tutorials = TUTORIALS.filter(({ slug }) => post.tutorials.includes(slug));
  return `<div class="article">
${onThisPage(doc, lang)}
<article class="post">
<p class="crumbs"><a href="${address(lang, "/blog")}">${t.blog}</a></p>
<h1>${esc(doc.title)}</h1>
${facts(post, lang)}
<div class="lead">${render.blocks(lead)}</div>
${render.blocks(rest)}
${doc.parts.map((part) => section(part, render)).join("\n")}
</article>
</div>
${tutorials.length ? `<section class="practice"><h2>${t.keepLearning}</h2><ul>${tutorials.map((item) => `<li><a href="${address(lang, `/${item.slug}`)}">${esc(item.name[lang])}${icon("on")}</a></li>`).join("")}</ul></section>` : ""}
<section class="more-posts"><h2>${t.morePosts}</h2><ul>${others.map((other) => `<li><a href="${address(lang, `/blog/${other.slug}`)}">${esc(other[lang].doc.title)}</a></li>`).join("")}</ul></section>`;
}
