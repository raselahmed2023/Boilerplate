/*
 * The HTML of every kind of page. Text comes from text.mjs, lessons from the
 * CONCEPTS files, and everything else about a lesson from site/practice,
 * site/viva, site/videos and site/examples. scripts/build-site.mjs puts them
 * together.
 */
import { escapeHtml as esc, highlight } from "./assets/highlight.js";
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
  play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>',
};
const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
const LOGO = '<svg class="logo" viewBox="0 0 32 32" aria-hidden="true"><path d="M12 9l-6 7 6 7M20 9l6 7-6 7"/></svg>';

/* The frame around every page ----------------------------------------------- */

export function layout({ site, lang, path, title, description, body, tutorial = null, lesson = null, kind = "page", index = true, strings = null }) {
  const t = TEXT[lang];
  const go = (target) => address(lang, target);
  const here = (target) => (target === path ? ' aria-current="page"' : "");
  const fullTitle = title ? `${title} | ${t.site}` : `${t.site}: ${t.tagline}`;
  const mainLinks = [["/try", t.editor], ["/quizzes", t.quizzes], ["/viva", t.viva], ["/path", t.path], ["/glossary", t.glossary]]
    .map(([target, label]) => `<a href="${go(target)}"${here(target)}>${label}</a>`);
  const menu = STEPS.map((step) => `<section><h2>${esc(step.title[lang])}</h2><ul>${step.tutorials.map((item) =>
    `<li><a href="${go(`/${item.slug}`)}">${esc(item.name[lang])}</a></li>`).join("")}</ul></section>`).join("");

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
<meta name="theme-color" content="#8f1d2c">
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
${kind === "home" ? "" : `<nav class="strip" aria-label="${t.tutorials}"><ul>${TUTORIALS.map((item) =>
    `<li><a href="${go(`/${item.slug}`)}"${item.slug === tutorial?.slug ? ' aria-current="true"' : ""}>${esc(item.name[lang])}</a></li>`).join("")}</ul></nav>`}
<div class="frame">
<aside class="sidebar" id="sidebar" aria-label="${tutorial ? t.lessons : t.menu}">
  <button class="icon-button close-button" type="button" aria-label="${t.menu}">${icon("close")}</button>
  <nav class="drawer-links" aria-label="${t.menu}">${mainLinks.join("")}</nav>
  ${tutorial ? lessonMenu(tutorial, lang, path) : `<div class="drawer-menu">${menu}</div>`}
</aside>
<div class="backdrop" hidden></div>
<main id="main" tabindex="-1"${lesson ? ` data-lesson="${lesson}"` : ""}>
${body}
</main>
</div>
<footer class="footer">
  <p>${t.footer} <a href="${REPOSITORY}">${t.source}</a></p>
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
  const group = (level) => {
    const lessons = tutorial.lessons.filter((lesson) => lesson.level === level);
    return `<h2>${t[level]}</h2><ul>${lessons.map((lesson) =>
      item(`/${tutorial.slug}/${lesson.id}`, lesson[lang].title, ` data-lesson="${tutorial.slug}/${lesson.id}"`)).join("")}</ul>`;
  };
  return `<nav class="lesson-menu" aria-label="${t.lessons}">
    <ul>${item(`/${tutorial.slug}`, t.tutorial(tutorial.name[lang]))}</ul>
    ${LEVELS.map(group).join("\n    ")}
    <h2>${t.practice}</h2>
    <ul>${item(`/${tutorial.slug}/quiz`, t.quiz(tutorial.name[lang]))}${item(`/${tutorial.slug}/viva`, t.vivaOf(tutorial.name[lang]))}${item(`/${tutorial.slug}/project`, t.project)}</ul>
  </nav>`;
}

/* Parts --------------------------------------------------------------------- */

// The order of pages inside one tutorial, for the Previous and Next buttons.
function pager(tutorial, lang, path, tag = "nav") {
  const t = TEXT[lang];
  const next = TUTORIALS[TUTORIALS.findIndex(({ slug }) => slug === tutorial.slug) + 1];
  const pages = [
    [`/${tutorial.slug}`, t.tutorial(tutorial.name[lang])],
    ...tutorial.lessons.map((lesson) => [`/${tutorial.slug}/${lesson.id}`, lesson[lang].title]),
    [`/${tutorial.slug}/quiz`, t.quiz(tutorial.name[lang])],
    [`/${tutorial.slug}/viva`, t.vivaOf(tutorial.name[lang])],
    [`/${tutorial.slug}/project`, t.project],
    ...(next ? [[`/${next.slug}`, t.tutorial(next.name[lang])]] : []),
  ];
  const index = pages.findIndex(([target]) => target === path);
  const link = (page, label, rel) => page
    ? `<a class="button ${rel}" rel="${rel}" href="${address(lang, page[0])}"><span>${label}</span><span class="page-name">${esc(page[1])}</span></a>`
    : "<span></span>";
  return `<${tag} class="pager"${tag === "nav" ? ` aria-label="${t.previous}, ${t.next}"` : ""}>${link(pages[index - 1], t.previous, "prev")}${link(pages[index + 1], t.next, "next")}</${tag}>`;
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

// The video loads from YouTube only after a click (see site.js). Without JavaScript, the click opens YouTube.
function videoPlayer({ id, start, title, channel }, lang) {
  const t = TEXT[lang];
  const watch = `https://www.youtube.com/watch?v=${id}${start ? `&amp;t=${start}s` : ""}`;
  return `<section class="videos">
<h2>${t.video}</h2>
<a class="player" href="${watch}" target="_blank" rel="noopener" data-video="${id}"${start ? ` data-start="${start}"` : ""} data-title="${esc(title)}">
  <span class="player-play">${icon("play")}</span>
  <span class="visually-hidden">${t.playVideo}</span>
  <strong lang="en" translate="no">${esc(title)}</strong>
  <span lang="en" translate="no">${esc(channel)}</span>
</a>
<p class="video-link"><a href="${watch}" target="_blank" rel="noopener">${t.watch}<span class="visually-hidden"> (${t.newTab})</span></a></p>
</section>`;
}

export function editor({ kind, code, lang, auto = false, tables = "" }) {
  const t = TEXT[lang];
  const { file } = LANGUAGES[kind];
  return `<div class="editor" data-kind="${kind}"${auto ? " data-auto" : ""}>
  <div class="editor-bar">
    <button type="button" class="button run" disabled>${t.run}</button>
    <button type="button" class="button quiet reset" disabled>${t.reset}</button>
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
  <p class="hint" id="editor-keys">${t.keys}${kind === "rust" ? ` ${t.rustNote}` : ""}</p>
  ${tables}
</div>`;
}

export function editorStrings(lang) {
  const { run, stop, output, loading, running, stopped, tooLong, loadFailed, rustFailed, noOutput, noOutputSql, rows, changed } = TEXT[lang];
  return { run, stop, output, loading, running, stopped, tooLong, loadFailed, rustFailed, noOutput, noOutputSql, rows, changed };
}

/* Pages ---------------------------------------------------------------------- */

export function homePage({ lang, hero, tutorials }) {
  const t = TEXT[lang];
  const go = (target) => address(lang, target);
  const tile = (tutorial) => `<li><a class="tile" href="${go(`/${tutorial.slug}`)}">
    <span class="mark" lang="en" translate="no" aria-hidden="true">${esc(tutorial.mark)}</span>
    <strong>${esc(tutorial.name[lang])}</strong>
    ${progress(tutorial, lang)}
  </a></li>`;
  return `<div class="hero">
  <div class="hero-text">
    <h1>${t.heroTitle}</h1>
    <p><a class="button light" href="${go("/html")}" data-continue="${t.heroContinue}">${t.heroStart}</a></p>
  </div>
  <div class="hero-editor"><p class="hero-label">${t.heroEditor}</p>${editor({ kind: "html", code: hero, lang, auto: true })}</div>
</div>
<div class="steps">
${STEPS.map((step) => ({ step, list: tutorials.filter((item) => item.step.id === step.id) })).map(({ step, list }) => `<section class="step of-${list.length}">
  <h2>${esc(step.title[lang])}</h2>
  <ul class="tiles">${list.map(tile).join("\n")}</ul>
</section>`).join("\n")}
<section class="step practice">
  <h2>${t.practice}</h2>
  <ul class="tiles">${[["/try", t.editor, "Run"], ["/quizzes", t.quizzes, "A B C"], ["/viva", t.viva, "Q?"], ["/path", t.path, "1 2 3"]].map(([target, label, mark]) =>
    `<li><a class="tile" href="${go(target)}"><span class="mark" lang="en" translate="no" aria-hidden="true">${mark}</span><strong>${label}</strong></a></li>`).join("\n")}</ul>
</section>
</div>`;
}

export function tutorialPage({ lang, tutorial, render }) {
  const t = TEXT[lang];
  const path = `/${tutorial.slug}`;
  const list = (level) => `<section><h2>${t[level]}</h2><ol class="lesson-list">${tutorial.lessons.filter((lesson) => lesson.level === level).map((lesson) =>
    `<li><a href="${address(lang, `${path}/${lesson.id}`)}" data-lesson="${tutorial.slug}/${lesson.id}">${esc(lesson[lang].title)}</a></li>`).join("")}</ol></section>`;
  return `<h1>${esc(t.tutorial(tutorial.name[lang]))}</h1>
${pager(tutorial, lang, path)}
<div class="lead">${render.blocks(tutorial[lang].intro)}</div>
<p><a class="button" href="${address(lang, `${path}/${tutorial.lessons[0].id}`)}">${t.startLearning}</a></p>
<div class="notice"><strong>${t.progress}</strong>${progress(tutorial, lang)}<p>${t.progressHint}</p></div>
<div class="levels">${LEVELS.map(list).join("")}</div>
<div class="after">
  <a class="after-link" href="${address(lang, `${path}/quiz`)}"><strong>${esc(t.quiz(tutorial.name[lang]))}</strong><span>${t.quizLead(number(tutorial.lessons.length, lang))}</span></a>
  <a class="after-link" href="${address(lang, `${path}/viva`)}"><strong>${esc(t.vivaOf(tutorial.name[lang]))}</strong><span>${t.vivaListLead}</span></a>
  <a class="after-link" href="${address(lang, `${path}/project`)}"><strong>${t.project}</strong><span>${t.projectLead}</span></a>
</div>
${pager(tutorial, lang, path, "div")}`;
}

export function lessonPage({ lang, tutorial, lesson, render }) {
  const t = TEXT[lang];
  const id = `${tutorial.slug}/${lesson.id}`;
  const [main, ...rest] = render.sections(lesson[lang].lines);
  const example = lesson.example && `<section class="try">
<h2>${t.example}</h2>
<pre tabindex="0" lang="en" translate="no"><code>${highlight(lesson.example, LANGUAGES[tutorial.runs].extension)}</code></pre>
<a class="button" href="${address(lang, `/try/${id}`)}">${t.tryIt} »</a>
</section>`;
  return `<p class="crumbs"><a href="${address(lang, `/${tutorial.slug}`)}">${esc(t.tutorial(tutorial.name[lang]))}</a> <span class="level">${t[lesson.level]}</span></p>
<h1>${esc(lesson[lang].title)}</h1>
${pager(tutorial, lang, `/${id}`)}
${render.wrap(main)}
${example ?? ""}
${rest.map(render.wrap).join("\n")}
${videoPlayer(lesson.video, lang)}
<form class="exercise" novalidate>
  <h2>${t.lessonQuiz}</h2>
  ${lesson.quiz.map((item, index) => question(item, { id, round: index, name: `answer-${index + 1}`, lang, render, legend: `${t.question} ${number(index + 1, lang)} ${t.of} ${number(lesson.quiz.length, lang)}` })).join("\n  ")}
  <div class="exercise-end"><button class="button" type="submit">${t.check}</button> <strong class="exercise-score" role="status"></strong></div>
  <noscript><p>${t.needsScript}</p></noscript>
</form>
<section class="viva">
  <h2>${t.viva}</h2>
  ${lesson.viva.map((item) => vivaQuestion(item, lang, render)).join("\n  ")}
</section>
${pager(tutorial, lang, `/${id}`, "div")}`;
}

export function quizPage({ lang, tutorial, render }) {
  const t = TEXT[lang];
  const total = tutorial.lessons.length;
  const path = `/${tutorial.slug}/quiz`;
  return `<p class="crumbs"><a href="${address(lang, `/${tutorial.slug}`)}">${esc(t.tutorial(tutorial.name[lang]))}</a></p>
<h1>${esc(t.quiz(tutorial.name[lang]))}</h1>
${pager(tutorial, lang, path)}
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
</form>
${pager(tutorial, lang, path, "div")}`;
}

export function vivaPage({ lang, tutorial, render }) {
  const t = TEXT[lang];
  const path = `/${tutorial.slug}/viva`;
  const list = (level) => `<h2>${t[level]}</h2>
${tutorial.lessons.filter((lesson) => lesson.level === level).map((lesson) => `<section class="viva">
  <h3><a href="${address(lang, `/${tutorial.slug}/${lesson.id}`)}">${esc(lesson[lang].title)}</a></h3>
  ${lesson.viva.map((item) => vivaQuestion(item, lang, render)).join("\n  ")}
</section>`).join("\n")}`;
  return `<p class="crumbs"><a href="${address(lang, `/${tutorial.slug}`)}">${esc(t.tutorial(tutorial.name[lang]))}</a></p>
<h1>${esc(t.vivaOf(tutorial.name[lang]))}</h1>
${pager(tutorial, lang, path)}
<p class="lead">${t.vivaLead}</p>
<div class="examiner" hidden>
  <div class="examiner-card" aria-live="polite"></div>
  <button class="button next-question" type="button" data-next="${t.askNext}">${t.askMe}</button>
  <button class="button quiet show-all" type="button" data-hide="${t.hideAll}">${t.showAll}</button>
</div>
${LEVELS.map(list).join("\n")}
${pager(tutorial, lang, path, "div")}`;
}

export function projectPage({ lang, tutorial, render }) {
  const t = TEXT[lang];
  const path = `/${tutorial.slug}/project`;
  const doc = tutorial[lang].project;
  return `<p class="crumbs"><a href="${address(lang, `/${tutorial.slug}`)}">${esc(t.tutorial(tutorial.name[lang]))}</a></p>
<h1>${t.project}</h1>
${pager(tutorial, lang, path)}
<p class="lead">${t.projectLead}</p>
<p><a class="button" href="${REPOSITORY}/tree/main/${tutorial.folder}">${t.code}</a></p>
${render.blocks(doc.intro.filter((line) => line !== "---"))}
${doc.parts.map((part) => section(part, render)).join("\n")}
${pager(tutorial, lang, path, "div")}`;
}

const section = (part, render) => `<h2 id="${esc(part.anchor)}">${esc(part.title)}</h2>
${render.blocks(part.lines.filter((line) => line !== "---")).replace(/<(\/?)h([23])\b/g, (_, slash, level) => `<${slash}h${Number(level) + 1}`)}`;

export const documentPage = ({ doc, render }) => `<h1>${esc(doc.title)}</h1>
<div class="lead">${render.blocks(doc.intro)}</div>
${doc.parts.map((part) => section(part, render)).join("\n")}`;

export function quizzesPage({ lang, tutorials }) {
  const t = TEXT[lang];
  return `<h1>${t.quizzes}</h1>
<p class="lead">${t.quizzesLead}</p>
<ul class="cards">${tutorials.map((tutorial) => `<li class="card">
  <h2><a href="${address(lang, `/${tutorial.slug}/quiz`)}">${esc(t.quiz(tutorial.name[lang]))}</a></h2>
  <p>${t.questionCount(number(tutorial.lessons.length, lang))}</p>
  <p class="best" data-best="${tutorial.slug}" data-total="${tutorial.lessons.length}" hidden>${t.best} <strong></strong></p>
</li>`).join("\n")}</ul>`;
}

export function vivaListPage({ lang, tutorials }) {
  const t = TEXT[lang];
  return `<h1>${t.viva}</h1>
<p class="lead">${t.vivaListLead}</p>
<ul class="cards">${tutorials.map((tutorial) => `<li class="card">
  <h2><a href="${address(lang, `/${tutorial.slug}/viva`)}">${esc(t.vivaOf(tutorial.name[lang]))}</a></h2>
  <p>${t.questionCount(number(tutorial.lessons.reduce((sum, lesson) => sum + lesson.viva.length, 0), lang))}</p>
</li>`).join("\n")}</ul>`;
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

const tableList = (tables, lang) => {
  const t = TEXT[lang];
  return `<details class="tables" open><summary>${t.tables}</summary><p>${t.tablesHint}</p><ul lang="en" translate="no">${tables.map(({ name, columns }) =>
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
