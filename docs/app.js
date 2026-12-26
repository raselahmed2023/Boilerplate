/*
 * Bilingual guide viewer. No dependencies and no build step.
 *
 * Explanations live in Markdown files, one per language, so GitHub can show the
 * same text. Each concept in those files looks like this:
 *
 *   ## Closures
 *   <!-- id: closures; level: intermediate -->
 *   Explanation...
 *
 *   <!-- example -->
 *   ### Real-world example: a private cart
 *   ```js src/cart/cart.js
 *   ...
 *   ```
 *
 *   <!-- mistake -->
 *   ### Common mistake: ...
 *
 * The id must be the same in both languages: it pairs the two explanations.
 * To publish a stack, run scripts/sync-docs.mjs and set `ready: true` below.
 */
(() => {
  "use strict";

  /* Content list --------------------------------------------------------- */

  const REPOSITORY = "https://github.com/raselahmed2023/Boilerplate";

  // These are copies made by scripts/sync-docs.mjs. Links inside them point to
  // the code on GitHub, because the stacks themselves are outside docs/.
  const stackSource = (folder) => ({
    code: `${REPOSITORY}/tree/main/${folder}`,
    base: `${REPOSITORY}/blob/main/${folder}/`,
    files: { en: `content/${folder}/CONCEPTS.md`, bn: `content/${folder}/CONCEPTS.bn.md` },
  });

  const GUIDE = {
    id: "guide",
    ready: true,
    title: { en: "Getting started", bn: "শুরু করার নির্দেশনা" },
    base: `${REPOSITORY}/blob/main/docs/guide/`,
    files: { en: "guide/README.md", bn: "guide/README.bn.md" },
  };

  const PATH = {
    id: "path",
    ready: true,
    title: { en: "Learning path", bn: "শেখার পথ" },
    base: `${REPOSITORY}/blob/main/`,
    files: { en: "content/LEARNING-PATH.md", bn: "content/LEARNING-PATH.bn.md" },
  };

  const GLOSSARY = {
    id: "glossary",
    ready: true,
    title: { en: "Glossary", bn: "শব্দকোষ" },
    base: `${REPOSITORY}/blob/main/`,
    files: { en: "content/GLOSSARY.md", bn: "content/GLOSSARY.bn.md" },
  };

  // The order of the menu. Each step's id is also its id in LEARNING-PATH.md.
  // `topics` is only shown until a stack is ready.
  const STEPS = [
    {
      id: "web-basics",
      title: { en: "Step 1: Web basics", bn: "ধাপ ১: ওয়েবের ভিত্তি" },
      stacks: [
        {
          id: "html",
          ready: true,
          title: { en: "Pure HTML", bn: "Pure HTML" },
          summary: {
            en: "A product page and an order form for an online shop.",
            bn: "একটি অনলাইন দোকানের পণ্যের পৃষ্ঠা ও অর্ডার করার ফর্ম।",
          },
          ...stackSource("01-html"),
        },
        {
          id: "css",
          ready: true,
          title: { en: "Pure CSS", bn: "Pure CSS" },
          summary: {
            en: "A responsive product grid and a dashboard layout.",
            bn: "সব মাপের পর্দার উপযোগী পণ্যের তালিকা ও ড্যাশবোর্ডের বিন্যাস।",
          },
          ...stackSource("02-css"),
        },
        {
          id: "javascript",
          ready: true,
          title: { en: "Pure JavaScript", bn: "Pure JavaScript" },
          summary: {
            en: "An interactive shopping cart that loads products from an API.",
            bn: "একটি কেনাকাটার কার্ট, যা API থেকে পণ্যের তথ্য নিয়ে আসে।",
          },
          ...stackSource("03-javascript"),
        },
        {
          id: "git",
          ready: true,
          title: { en: "Git and GitHub", bn: "Git ও GitHub" },
          summary: {
            en: "A team workflow with feature branches, pull requests and CI.",
            bn: "Feature Branch, Pull Request ও CI দিয়ে দলগতভাবে কাজ করার পদ্ধতি।",
          },
          ...stackSource("13-git-github"),
        },
      ],
    },
    {
      id: "typescript-and-apis",
      title: { en: "Step 2: TypeScript and APIs", bn: "ধাপ ২: TypeScript ও API" },
      stacks: [
        {
          id: "typescript",
          ready: true,
          title: { en: "Pure TypeScript", bn: "Pure TypeScript" },
          summary: {
            en: "A type-safe module for managing orders and users.",
            bn: "অর্ডার ও ব্যবহারকারী ব্যবস্থাপনার জন্য Type-Safe একটি মডিউল।",
          },
          ...stackSource("04-typescript"),
        },
        {
          id: "express",
          ready: true,
          title: { en: "Node.js + Express", bn: "Node.js + Express" },
          summary: {
            en: "A modular order management API.",
            bn: "অর্ডার ব্যবস্থাপনার জন্য আলাদা আলাদা অংশে সাজানো একটি API।",
          },
          ...stackSource("06-node-express"),
        },
        {
          id: "graphql",
          ready: true,
          title: { en: "GraphQL", bn: "GraphQL" },
          summary: {
            en: "The API of a bookshop, in which the client chooses the fields.",
            bn: "একটি বইয়ের দোকানের API, যেখানে কোন কোন তথ্য লাগবে তা Client ঠিক করে।",
          },
          ...stackSource("24-graphql"),
        },
      ],
    },
    {
      id: "databases",
      title: { en: "Step 3: Databases", bn: "ধাপ ৩: ডেটাবেস" },
      stacks: [
        {
          id: "postgresql",
          ready: true,
          title: { en: "PostgreSQL", bn: "PostgreSQL" },
          summary: {
            en: "A library's books, members and loans in plain SQL.",
            bn: "সাধারণ SQL-এ একটি গ্রন্থাগারের বই, সদস্য ও ধারের হিসাব।",
          },
          ...stackSource("14-postgresql"),
        },
        {
          id: "drizzle",
          ready: true,
          title: { en: "Drizzle ORM", bn: "Drizzle ORM" },
          summary: {
            en: "A type-safe database layer for courses and orders.",
            bn: "কোর্স ও অর্ডার ব্যবস্থাপনার জন্য Type-Safe ডেটাবেস স্তর।",
          },
          ...stackSource("11-drizzle-orm"),
        },
        {
          id: "prisma",
          ready: true,
          title: { en: "Prisma ORM", bn: "Prisma ORM" },
          summary: {
            en: "A typed database layer for shop users, products and orders.",
            bn: "দোকানের ব্যবহারকারী, পণ্য ও অর্ডারের জন্য Type-Safe ডেটাবেস স্তর।",
          },
          ...stackSource("10-prisma-orm"),
        },
        {
          id: "mongodb",
          ready: true,
          title: { en: "MongoDB", bn: "MongoDB" },
          summary: {
            en: "A product catalogue and orders data layer.",
            bn: "পণ্যের তালিকা ও অর্ডারের তথ্য রাখার ব্যবস্থা।",
          },
          ...stackSource("09-mongodb"),
        },
      ],
    },
    {
      id: "complete-backend",
      title: { en: "Step 4: A complete backend", bn: "ধাপ ৪: একটি পূর্ণাঙ্গ ব্যাকএন্ড" },
      stacks: [
        {
          id: "express-auth",
          ready: true,
          title: { en: "Express API with login", bn: "লগইনসহ Express API" },
          summary: {
            en: "A clinic's appointments, with accounts, roles and PostgreSQL.",
            bn: "অ্যাকাউন্ট, ভূমিকা ও PostgreSQL-সহ একটি ক্লিনিকের সময়সূচি।",
          },
          ...stackSource("15-express-auth-api"),
        },
        {
          id: "team-workspaces",
          ready: true,
          title: { en: "Team workspaces", bn: "দলের Workspace" },
          summary: {
            en: "A task board that many companies share, with roles and invitations.",
            bn: "অনেক প্রতিষ্ঠানের জন্য কাজের একটি বোর্ড, সঙ্গে ভূমিকা ও আমন্ত্রণ।",
          },
          ...stackSource("16-team-workspaces"),
        },
      ],
    },
    {
      id: "going-live",
      title: { en: "Step 5: Going live", bn: "ধাপ ৫: সবার জন্য প্রকাশ" },
      stacks: [
        {
          id: "docker",
          ready: true,
          title: { en: "Docker", bn: "Docker" },
          summary: {
            en: "A web API and its database running in containers.",
            bn: "Container-এ চালানো একটি ওয়েব API ও তার ডেটাবেস।",
          },
          ...stackSource("12-docker"),
        },
      ],
    },
    {
      id: "python-and-algorithms",
      title: { en: "Step 6: Python and problem solving", bn: "ধাপ ৬: Python ও সমস্যা সমাধান" },
      stacks: [
        {
          id: "python",
          ready: true,
          title: { en: "Pure Python", bn: "Pure Python" },
          summary: {
            en: "A command-line manager for expenses and stock.",
            bn: "কমান্ড লাইনে খরচ ও মজুত পণ্যের হিসাব রাখার প্রোগ্রাম।",
          },
          ...stackSource("05-python"),
        },
        {
          id: "dsa",
          ready: true,
          title: { en: "Data structures and algorithms", bn: "Data Structure ও Algorithm" },
          summary: {
            en: "The orders, vans and routes of a delivery shop, solved with the classic algorithms.",
            bn: "একটি ডেলিভারি দোকানের অর্ডার, ভ্যান ও পথের সমস্যা, পরিচিত Algorithm দিয়ে সমাধান করা।",
          },
          ...stackSource("18-dsa"),
        },
        {
          id: "fastapi",
          ready: true,
          title: { en: "Python + FastAPI", bn: "Python + FastAPI" },
          summary: {
            en: "A modular async API for products and orders.",
            bn: "পণ্য ও অর্ডারের জন্য আলাদা আলাদা অংশে সাজানো একটি async API।",
          },
          ...stackSource("07-python-fastapi"),
        },
      ],
    },
    {
      id: "data-and-ai",
      title: { en: "Step 7: Data and AI", bn: "ধাপ ৭: ডেটা ও AI" },
      stacks: [
        {
          id: "numpy",
          ready: true,
          title: { en: "NumPy", bn: "NumPy" },
          summary: {
            en: "A report about a year of rain and temperature, almost without loops.",
            bn: "এক বছরের বৃষ্টি ও তাপমাত্রার প্রতিবেদন, প্রায় কোনো Loop ছাড়াই।",
          },
          ...stackSource("19-numpy"),
        },
        {
          id: "pandas",
          ready: true,
          title: { en: "pandas", bn: "pandas" },
          summary: {
            en: "Messy order lists, cleaned and turned into a monthly report.",
            bn: "অগোছালো অর্ডারের তালিকা পরিষ্কার করে মাসের প্রতিবেদন।",
          },
          ...stackSource("20-pandas"),
        },
        {
          id: "power-bi",
          ready: true,
          title: { en: "Power BI", bn: "Power BI" },
          summary: {
            en: "A sales report for a shop, with totals that you can check.",
            bn: "একটি দোকানের বিক্রির রিপোর্ট, যার যোগফল নিজে মিলিয়ে দেখা যায়।",
          },
          ...stackSource("21-power-bi"),
        },
        {
          id: "rag",
          ready: true,
          title: { en: "RAG", bn: "RAG" },
          summary: {
            en: "A help desk that answers from a shop's own documents and names its sources.",
            bn: "একটি সাহায্যকেন্দ্র, যা দোকানের নিজের নথি থেকে উত্তর দেয় ও উৎস জানায়।",
          },
          ...stackSource("22-rag"),
        },
      ],
    },
    {
      id: "side-routes",
      title: { en: "Side routes", bn: "বাড়তি পথ" },
      stacks: [
        {
          id: "go",
          ready: true,
          title: { en: "Go", bn: "Go" },
          summary: {
            en: "A parcel desk that asks all branches at the same time.",
            bn: "একটি পার্সেল কাউন্টার, যা সব শাখার কাছে একসঙ্গে তথ্য চায়।",
          },
          ...stackSource("23-go"),
        },
        {
          id: "rust",
          ready: true,
          title: { en: "Rust", bn: "Rust" },
          summary: {
            en: "A ticket counter that never sells a seat twice.",
            bn: "একটি টিকিট কাউন্টার, যা এক আসন কখনো দুবার বিক্রি করে না।",
          },
          ...stackSource("17-rust"),
        },
        {
          id: "rattle",
          ready: true,
          title: { en: "Rattle", bn: "Rattle" },
          summary: {
            en: "A verified order total and stock calculator, in a research language.",
            bn: "গবেষণামূলক একটি ভাষায় প্রমাণসহ অর্ডারের মোট দাম ও মজুতের হিসাব।",
          },
          ...stackSource("08-rattle"),
        },
      ],
    },
  ];

  const STACKS = STEPS.flatMap((step) => step.stacks);
  const PAGES = [GUIDE, PATH, GLOSSARY, ...STACKS];
  const LANGS = { en: "English", bn: "বাংলা" };

  const TEXT = {
    en: {
      site: "Boilerplate guide",
      skip: "Skip to content",
      menu: "Menu",
      nav: "Pages",
      search: "Search concepts",
      noResults: "No concepts match your search.",
      language: "Language",
      theme: "Switch between light and dark theme",
      beginner: "Beginner",
      intermediate: "Intermediate",
      advanced: "Advanced",
      copy: "Copy",
      copied: "Copied",
      copyFailed: "Selected. Press Ctrl+C",
      viewCode: "Run this project and read its code on GitHub",
      previous: "Previous",
      next: "Next",
      planned: "This stack isn't written yet. These are the concepts it will cover.",
      untranslated: "This explanation isn't available in English yet.",
      loadFailed: "The explanations couldn't be loaded. If you're running the guide on your computer, start the server from the repository's root folder and open /docs/.",
      fileProtocol: "This page can't load its explanations when opened by double-clicking. Run this command in the repository's root folder, then open http://localhost:8000/docs/",
    },
    bn: {
      site: "Boilerplate নির্দেশিকা",
      skip: "মূল অংশে যান",
      menu: "তালিকা",
      nav: "পৃষ্ঠার তালিকা",
      search: "ধারণা খুঁজুন",
      noResults: "এই শব্দের সঙ্গে মেলে এমন কোনো ধারণা পাওয়া যায়নি।",
      language: "ভাষা",
      theme: "হালকা ও গাঢ় রঙের মধ্যে বদলান",
      beginner: "প্রাথমিক স্তর",
      intermediate: "মধ্যম স্তর",
      advanced: "উচ্চতর স্তর",
      copy: "কপি করুন",
      copied: "কপি হয়েছে",
      copyFailed: "নির্বাচিত হয়েছে, Ctrl+C চাপুন",
      viewCode: "GitHub-এ প্রকল্পটি চালানোর নিয়ম ও কোড দেখুন",
      previous: "আগেরটি",
      next: "পরেরটি",
      planned: "এই অংশটি এখনো লেখা হয়নি। এখানে নিচের ধারণাগুলো ব্যাখ্যা করা হবে।",
      untranslated: "এই ব্যাখ্যাটি এখনো বাংলায় পাওয়া যাচ্ছে না।",
      loadFailed: "ব্যাখ্যাগুলো লোড করা যায়নি। নিজের কম্পিউটারে চালালে রিপোজিটরির মূল ফোল্ডার থেকে সার্ভার চালু করে /docs/ ঠিকানাটি খুলুন।",
      fileProtocol: "দুইবার ক্লিক করে খুললে এই পৃষ্ঠা ব্যাখ্যাগুলো লোড করতে পারে না। রিপোজিটরির মূল ফোল্ডারে নিচের কমান্ডটি চালান, তারপর http://localhost:8000/docs/ ঠিকানাটি খুলুন।",
    },
  };

  /* Small helpers -------------------------------------------------------- */

  const $ = (selector) => document.querySelector(selector);

  function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    for (const [name, value] of Object.entries(props)) {
      if (name.startsWith("on")) node.addEventListener(name.slice(2), value);
      else if (value !== null && value !== undefined && value !== false) node.setAttribute(name, value);
    }
    node.append(...children);
    return node;
  }

  // Storage can be blocked by browser settings; the guide still works without it.
  const storage = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch { /* not saved */ } },
  };

  const normalise = (text) => text.normalize("NFC").toLowerCase();
  // The same rule that GitHub uses for the address of a heading.
  const slugify = (title) => title.trim().toLowerCase().replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, "").replaceAll(" ", "-");

  /* Markdown ------------------------------------------------------------- */

  // Splits a file into its introduction and its "## " concepts.
  function parseDocument(source) {
    const doc = { intro: [], concepts: [] };
    let concept = null;
    let inCode = false;
    let inContents = false;

    for (const line of source.replace(/\r\n?/g, "\n").split("\n")) {
      if (line.startsWith("```")) inCode = !inCode;
      if (!inCode) {
        if (line.startsWith("# ") || line.startsWith("[English](")) continue;

        // The list of topics is for GitHub. Here, the menu shows them.
        if (/^<!-- \/?contents -->$/.test(line)) inContents = line === "<!-- contents -->";
        if (inContents) continue;

        if (line.startsWith("## ")) {
          const title = line.slice(3).trim();
          concept = { id: slugify(title), level: null, title, lines: [] };
          doc.concepts.push(concept);
          continue;
        }

        const meta = concept && line.match(/^<!--\s*id:\s*([\w-]+)\s*(?:;\s*level:\s*(beginner|intermediate|advanced)\s*)?-->$/);
        if (meta) {
          concept.id = meta[1];
          concept.level = meta[2] ?? null;
          continue;
        }
      }
      (concept ? concept.lines : doc.intro).push(line);
    }
    return doc;
  }

  // Everything is built as DOM nodes, so text from the files is never run as HTML.
  function renderInline(text, base) {
    const fragment = document.createDocumentFragment();
    const pattern = /(?<!`)(`+)(?!`)(.+?)(?<!`)\1(?!`)|\*\*(.+?)\*\*|\*([^*\s][^*]*)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
    let end = 0;

    for (const match of text.matchAll(pattern)) {
      fragment.append(text.slice(end, match.index));
      end = match.index + match[0].length;
      const [, , code, bold, italic, label, href] = match;

      if (code) fragment.append(el("code", { translate: "no" }, code.replace(/^ (.*`.*) $/, "$1")));
      else if (bold) fragment.append(el("strong", {}, renderInline(bold, base)));
      else if (italic) fragment.append(el("em", {}, renderInline(italic, base)));
      else fragment.append(renderLink(label, href, base));
    }
    fragment.append(text.slice(end));
    return fragment;
  }

  function renderLink(label, href, base) {
    const content = renderInline(label, base);
    if (href.startsWith("#/")) return el("a", { href }, content);
    const url = new URL(href, base);
    if (!/^(https?|mailto):$/.test(url.protocol)) return content;

    // A link to another file of this guide opens here instead of on GitHub.
    const address = url.href.split("#")[0].replace(".bn.md", ".md");
    const page = PAGES.find((item) => address === item.base + item.files.en.split("/").at(-1));
    return el("a", { href: page ? `#/${page.id}/${url.hash.slice(1)}` : url.href }, content);
  }

  function renderBlocks(lines, base, lang) {
    const root = document.createDocumentFragment();
    let target = root;
    let i = 0;

    const inline = (text) => renderInline(text, base);
    const startsBlock = (line) => /^(```|#{3,4} |[-*] |\d+\. |> ?|\||<!--)/.test(line);

    const readList = (tag, marker) => {
      const list = el(tag);
      while (i < lines.length && marker.test(lines[i])) {
        let item = lines[i++].replace(marker, "");
        while (i < lines.length && /^\s{2,}\S/.test(lines[i])) item += ` ${lines[i++].trim()}`;
        list.append(el("li", {}, inline(item)));
      }
      return list;
    };

    while (i < lines.length) {
      const line = lines[i];

      if (!line.trim()) {
        i++;
      } else if (line.startsWith("```")) {
        const [, language, title] = line.match(/^```(\S*)\s*(.*)$/);
        const code = [];
        i++;
        while (i < lines.length && !lines[i].startsWith("```")) code.push(lines[i++]);
        i++;
        target.append(renderCode(code.join("\n"), language, title.trim(), lang));
      } else if (line.startsWith("<!--")) {
        const section = line.match(/^<!--\s*(example|mistake)\s*-->$/);
        if (section) {
          target = el("section", { class: section[1] });
          root.append(target);
        }
        i++;
      } else if (/^#{3,4} /.test(line)) {
        const level = line.indexOf(" ");
        // A new "###" heading ends the current example or mistake box.
        if (level === 3 && target.childNodes.length > 0) target = root;
        target.append(el(`h${level}`, {}, inline(line.slice(level + 1))));
        i++;
      } else if (/^[-*] /.test(line)) {
        target.append(readList("ul", /^[-*] /));
      } else if (/^\d+\. /.test(line)) {
        target.append(readList("ol", /^\d+\. /));
      } else if (line.startsWith("|")) {
        const rows = [];
        while (i < lines.length && lines[i].startsWith("|")) rows.push(lines[i++]);
        target.append(renderTable(rows, inline));
      } else if (line.startsWith(">")) {
        const quote = [];
        while (i < lines.length && lines[i].startsWith(">")) quote.push(lines[i++].replace(/^> ?/, ""));
        target.append(el("blockquote", {}, renderBlocks(quote, base, lang)));
      } else {
        const paragraph = [lines[i++]];
        while (i < lines.length && lines[i].trim() && !startsBlock(lines[i])) paragraph.push(lines[i++]);
        target.append(el("p", {}, inline(paragraph.join(" "))));
      }
    }
    return root;
  }

  function renderTable(rows, inline) {
    // Split on pipes, except escaped ones (\|).
    const cells = (row) =>
      row.trim().replace(/^\||(?<!\\)\|$/g, "").split(/(?<!\\)\|/).map((cell) => cell.trim().replaceAll("\\|", "|"));
    const [head, , ...body] = rows;
    return el("div", { class: "table-wrap" },
      el("table", {},
        el("thead", {}, el("tr", {}, ...cells(head).map((cell) => el("th", { scope: "col" }, inline(cell))))),
        el("tbody", {}, ...body.map((row) => el("tr", {}, ...cells(row).map((cell) => el("td", {}, inline(cell))))))));
  }

  /* Code blocks ---------------------------------------------------------- */

  const NEVER = "(?!)";
  const words = (list) => `\\b(?:${list.split(" ").join("|")})\\b`;
  const grammar = ({ comment = NEVER, string = NEVER, keyword = NEVER, number = "\\b\\d[\\w.]*" }) =>
    new RegExp(`(?<comment>${comment})|(?<string>${string})|(?<keyword>${keyword})|(?<number>${number})`, "gm");

  const QUOTED = `"(?:\\\\.|[^"\\\\\\n])*"|'(?:\\\\.|[^'\\\\\\n])*'`;
  const HASH_COMMENT = "(?<!\\S)#[^\\n]*";
  const JS_WORDS = "as async await break case catch class const continue default delete do else export extends false finally for from function if import in instanceof let new null of return static super switch this throw true try typeof undefined var void while yield";
  const TS_WORDS = `${JS_WORDS} abstract any boolean declare enum implements infer interface is keyof never number private protected public readonly satisfies string type unknown`;
  const PY_WORDS = "and as assert async await break case class continue def del elif else except False finally for from global if import in is lambda match None nonlocal not or pass raise return self True try while with yield";
  const scriptGrammar = (keywords) =>
    grammar({ comment: "//[^\\n]*|/\\*[\\s\\S]*?\\*/", string: `\`(?:\\\\.|[^\`\\\\])*\`|${QUOTED}`, keyword: words(keywords) });

  const GRAMMARS = {
    html: grammar({ comment: "<!--[\\s\\S]*?-->", string: '"[^"]*"', keyword: "</?[\\w-]+|<!doctype|/?>", number: NEVER }),
    css: grammar({ comment: "/\\*[\\s\\S]*?\\*/", string: QUOTED, keyword: "@[\\w-]+|[\\w-]+(?=:\\s)", number: "#[\\da-fA-F]{3,8}\\b|\\b\\d[\\w.%]*" }),
    js: scriptGrammar(JS_WORDS),
    ts: scriptGrammar(TS_WORDS),
    jsonc: grammar({ comment: "//[^\\n]*", string: QUOTED, keyword: words("true false null") }),
    json: grammar({ string: QUOTED, keyword: words("true false null") }),
    python: grammar({ comment: HASH_COMMENT, string: `[rfbRFB]{0,2}(?:"""[\\s\\S]*?"""|'''[\\s\\S]*?'''|${QUOTED})`, keyword: `@[\\w.]+|${words(PY_WORDS)}` }),
    bash: grammar({ comment: HASH_COMMENT, string: QUOTED, number: NEVER }),
    env: grammar({ comment: HASH_COMMENT, string: QUOTED, keyword: "^[A-Z][A-Z\\d_]*(?==)" }),
    rust: grammar({ comment: "//[^\\n]*|/\\*[\\s\\S]*?\\*/", string: `"(?:\\\\.|[^"\\\\])*"|'(?:\\\\.[^'\\n]*|[^'\\\\\\n])'`, keyword: `#!?\\[[^\\]\\n]*\\]|${words("as async await const crate dyn else enum false fn for if impl in let loop match mod move mut pub ref return self Self static struct super trait true type unsafe use where while")}` }),
    rattle: grammar({ comment: "//[^\\n]*", string: '"[^"\\n]*"', keyword: `#!?\\[[^\\]\\n]*\\]|${words("as assert bool const else enum ensures fn for ghost if impl let match mod move mut pub requires return self Self struct trait type u32 unsafe use while")}` }),
    antt: grammar({ comment: "--[^\\n]*", string: QUOTED, keyword: words("abbrev data elim from grind grind_qf in let mod omega pub record ruleset unfoldable use where") }),
    prisma: grammar({ comment: "//[^\\n]*", string: QUOTED, keyword: `@{1,2}[\\w.]+|${words("datasource enum generator model Boolean DateTime Decimal Float Int Json String")}` }),
    sql: grammar({ comment: "--[^\\n]*", string: "'[^'\\n]*'", keyword: words("ADD AFTER ALTER ANALYZE AND AS BEGIN BETWEEN BUFFERS BY CASCADE CHECK COLUMN COMMIT CONFLICT CONSTRAINT COUNT CREATE DEFAULT DELETE DO EACH EXECUTE EXISTS EXPLAIN FOR FOREIGN FROM FUNCTION GRANT GROUP HAVING IN INDEX INSERT INTO IS JOIN KEY LANGUAGE LEFT LIMIT NOT NULL OF OFF ON OR ORDER PRIMARY REFERENCES RETURN RETURNING RETURNS ROLLBACK ROW SELECT SET SUM TABLE TEMPORARY TO TRIGGER UNIQUE UPDATE VALUES VIEW WHEN WHERE") }),
    yaml: grammar({ comment: HASH_COMMENT, string: QUOTED, keyword: `[\\w./-]+(?=:(?:\\s|$))|${words("true false null")}` }),
    dockerfile: grammar({ comment: HASH_COMMENT, string: QUOTED, keyword: words("ARG AS CMD COPY ENTRYPOINT ENV EXPOSE FROM HEALTHCHECK LABEL RUN USER VOLUME WORKDIR") }),
    starlark: grammar({ comment: HASH_COMMENT, string: QUOTED, keyword: words("load True False") }),
    toml: grammar({ comment: HASH_COMMENT, string: QUOTED, keyword: `^\\[[^\\]\\n]+\\]|${words("true false")}` }),
    go: grammar({ comment: "//[^\\n]*|/\\*[\\s\\S]*?\\*/", string: "`[^`]*`|\"(?:\\\\.|[^\"\\\\\\n])*\"|'(?:\\\\.[^'\\n]*|[^'\\\\\\n])'", keyword: words("any bool break byte case chan const continue default defer else error fallthrough false float64 for func go if import int int64 interface iota map nil package range return rune select string struct switch true type var") }),
    graphql: grammar({ comment: "#[^\\n]*", string: `"""[\\s\\S]*?"""|${QUOTED}`, keyword: `[@$][\\w]+|${words("Boolean Float ID Int String directive enum extend false fragment implements input interface mutation null on query scalar schema subscription true type union")}` }),
    dax: grammar({ comment: "(?://|--)[^\\n]*|/\\*[\\s\\S]*?\\*/", string: '"[^"\\n]*"', keyword: "\\b(?:VAR|RETURN|IN|TRUE|FALSE|ASC|DESC|EVALUATE|DEFINE|MEASURE|ORDER BY)\\b|\\b[A-Z][A-Z\\d.]+(?=\\s*\\()" }),
    powerquery: grammar({ comment: "//[^\\n]*|/\\*[\\s\\S]*?\\*/", string: '#?"(?:""|[^"\\n])*"', keyword: `${words("and as each else error false if in is let meta not null or otherwise then true try type")}|\\b[A-Z]\\w+\\.[A-Z]\\w+(?=\\s*\\()` }),
  };
  const ALIASES = { javascript: "js", typescript: "ts", py: "python", sh: "bash" };

  function highlight(code, language) {
    const pattern = GRAMMARS[ALIASES[language] ?? language];
    if (!pattern) return code;

    const fragment = document.createDocumentFragment();
    let end = 0;
    for (const match of code.matchAll(pattern)) {
      const [type] = Object.entries(match.groups).find(([, value]) => value !== undefined);
      fragment.append(code.slice(end, match.index), el("span", { class: `token-${type}` }, match[0]));
      end = match.index + match[0].length;
    }
    fragment.append(code.slice(end));
    return fragment;
  }

  function renderCode(code, language, title, lang) {
    const text = TEXT[lang];
    const codeNode = el("code", {}, highlight(code, language));
    const button = el("button", { type: "button" }, text.copy);
    let timer;

    button.addEventListener("click", async () => {
      let message = text.copied;
      try {
        await navigator.clipboard.writeText(code);
      } catch {
        // Clipboard access can be refused, so select the code for a manual copy.
        getSelection().selectAllChildren(codeNode);
        message = text.copyFailed;
      }
      button.textContent = message;
      $("#status").textContent = message;
      clearTimeout(timer);
      timer = setTimeout(() => {
        button.textContent = text.copy;
        $("#status").textContent = "";
      }, 2000);
    });

    return el("figure", { class: "code" },
      el("figcaption", {}, el("span", { lang: "en", translate: "no" }, title || language), button),
      el("pre", { tabindex: "0", lang: "en", translate: "no" }, codeNode));
  }

  /* Loading content ------------------------------------------------------ */

  const cache = new Map();

  async function fetchDocument(path, folder) {
    const response = await fetch(new URL(path, document.baseURI));
    if (!response.ok) throw new Error(`${response.status} ${path}`);
    // Links are written for GitHub, so they start from the file's address there.
    return { ...parseDocument(await response.text()), base: folder + path.split("/").at(-1) };
  }

  // Resolves to { en, bn }. One of them may be null if a translation is missing.
  function loadPage(page) {
    if (!cache.has(page.id)) {
      const request = Promise.allSettled([fetchDocument(page.files.en, page.base), fetchDocument(page.files.bn, page.base)])
        .then((results) => {
          const failed = results.filter((result) => result.status === "rejected");
          failed.forEach((result) => console.error("Could not load", result.reason));
          if (failed.length > 0) cache.delete(page.id);
          if (failed.length === results.length) throw new Error(`No content for ${page.id}`);
          const [en, bn] = results.map((result) => result.value ?? null);
          return { en, bn };
        });
      cache.set(page.id, request);
    }
    return cache.get(page.id);
  }

  // Pairs the two languages by concept id, in the order of the English file.
  function pairConcepts(docs) {
    const main = docs.en ?? docs.bn;
    return main.concepts.map(({ id, level }) => ({
      id,
      level,
      en: docs.en?.concepts.find((concept) => concept.id === id) ?? null,
      bn: docs.bn?.concepts.find((concept) => concept.id === id) ?? null,
    }));
  }

  const conceptTitle = (concept, lang) => (concept[lang] ?? concept.en ?? concept.bn).title;

  /* Page ----------------------------------------------------------------- */

  const state = { lang: "en", page: null, concept: null, docs: null, error: false };
  const main = $("#main");
  let observer = null;

  function renderPage() {
    const { page, docs, lang } = state;
    const text = TEXT[lang];
    observer?.disconnect();

    const nodes = [el("h1", { tabindex: "-1" }, page.title[lang])];

    if (page.summary) nodes.push(el("p", { class: "lead" }, page.summary[lang]));

    const step = STEPS.find(({ stacks }) => stacks.includes(page));
    if (step) {
      nodes.push(el("p", {},
        el("a", { href: `#/path/${step.id}` }, step.title[lang]),
        ...(page.ready ? [" · ", el("a", { href: page.code }, text.viewCode)] : [])));
    }

    if (state.error) {
      const isFile = location.protocol === "file:";
      nodes.push(el("div", { class: "notice" },
        el("p", {}, isFile ? text.fileProtocol : text.loadFailed),
        ...(isFile ? [renderCode("python -m http.server 8000 --bind 127.0.0.1", "bash", "Terminal", lang)] : [])));
    }

    if (docs) {
      const doc = docs[lang] ?? docs.en ?? docs.bn;
      const intro = el("div", {});
      intro.append(renderBlocks(doc.intro, doc.base, lang));
      nodes.push(intro);
    }

    if (page === GUIDE) nodes.push(...renderStackLists(lang));

    if (docs) nodes.push(...pairConcepts(docs).map((concept) => renderConcept(concept, docs)));
    else if (page.topics && !page.ready) nodes.push(renderPlanned(page, text));
    if (step) nodes.push(renderPager(page, lang));

    main.replaceChildren(...nodes);
    watchConcepts();
  }

  function renderStackLists(lang) {
    return STEPS.map((step) => el("section", { class: "step" },
      el("h2", {}, el("a", { href: `#/path/${step.id}` }, step.title[lang])),
      el("ul", { class: "stack-list" }, ...step.stacks.map((stack) =>
        el("li", {}, el("a", { href: `#/${stack.id}` },
          el("strong", {}, stack.title[lang]),
          el("span", {}, stack.summary[lang])))))));
  }

  function renderPager(page, lang) {
    const index = STACKS.indexOf(page);
    const link = (stack, label, rel) => stack && el("a", { href: `#/${stack.id}`, rel },
      el("span", {}, label), el("strong", {}, stack.title[lang]));
    return el("nav", { class: "pager", "aria-label": `${TEXT[lang].previous}, ${TEXT[lang].next}` },
      ...[link(STACKS[index - 1], TEXT[lang].previous, "prev"), link(STACKS[index + 1], TEXT[lang].next, "next")].filter(Boolean));
  }

  function renderPlanned(page, text) {
    const column = (level) => el("section", {},
      el("h3", {}, text[level]),
      el("ul", { lang: "en" }, ...page.topics[level].map((topic) => el("li", {}, topic))));
    return el("div", {},
      el("div", { class: "notice" }, el("p", {}, text.planned)),
      el("div", { class: "topics" }, column("beginner"), column("intermediate")));
  }

  function renderConcept(concept, docs) {
    const prefix = `concept-${concept.id}`;
    const heading = el("a", { href: `#/${state.page.id}/${concept.id}` });
    const level = el("span", { class: "level" });
    const tabs = {};
    const panels = {};

    for (const lang of Object.keys(LANGS)) {
      tabs[lang] = el("button", {
        type: "button", role: "tab", lang,
        id: `${prefix}-tab-${lang}`, "aria-controls": `${prefix}-panel-${lang}`,
        onclick: () => select(lang),
      }, LANGS[lang]);

      panels[lang] = el("div", {
        class: "panel", role: "tabpanel", lang,
        id: `${prefix}-panel-${lang}`, "aria-labelledby": `${prefix}-tab-${lang}`,
      });
      panels[lang].append(concept[lang]
        ? renderBlocks(concept[lang].lines, docs[lang].base, lang)
        : el("div", { class: "notice" }, el("p", {}, TEXT[lang].untranslated)));
    }

    function select(lang) {
      for (const key of Object.keys(LANGS)) {
        tabs[key].setAttribute("aria-selected", String(key === lang));
        tabs[key].tabIndex = key === lang ? 0 : -1;
        panels[key].hidden = key !== lang;
      }
      heading.textContent = conceptTitle(concept, lang);
      heading.lang = concept[lang] ? lang : "en";
      level.textContent = concept.level ? TEXT[lang][concept.level] : "";
      level.lang = lang;
    }

    // With two tabs, either arrow key moves to the other one.
    const onkeydown = (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const next = panels.en.hidden ? "en" : "bn";
      select(next);
      tabs[next].focus();
    };

    select(state.lang);
    return el("article", { class: "concept", id: prefix, "data-concept": concept.id },
      el("div", { class: "concept-header" }, el("h2", { tabindex: "-1" }, heading), level),
      el("div", { class: "tabs", role: "tablist", "aria-label": TEXT[state.lang].language, onkeydown }, tabs.en, tabs.bn),
      panels.en, panels.bn);
  }

  function renderNav() {
    const { page, docs, lang } = state;

    const list = (items) => el("ul", {}, ...items.map((item) => {
      const current = item === page;
      const entry = el("li", {}, el("a", { href: `#/${item.id}`, "aria-current": current && "page" }, item.title[lang]));
      if (current && docs) {
        entry.append(el("ul", { class: "nav-concepts" }, ...pairConcepts(docs).map((concept) =>
          el("li", {}, el("a", { href: `#/${item.id}/${concept.id}`, "data-concept": concept.id }, conceptTitle(concept, lang))))));
      }
      return entry;
    }));

    $("#nav").replaceChildren(
      list([GUIDE, PATH, GLOSSARY]),
      ...STEPS.flatMap((step) => [el("h2", {}, step.title[lang]), list(step.stacks)]));
  }

  // Marks the concept being read in the sidebar.
  function watchConcepts() {
    observer = new IntersectionObserver((entries) => {
      const visible = entries.find((entry) => entry.isIntersecting);
      if (!visible) return;
      for (const link of document.querySelectorAll(".nav-concepts a")) {
        if (link.dataset.concept === visible.target.dataset.concept) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    }, { rootMargin: "-20% 0px -70% 0px" });
    document.querySelectorAll(".concept").forEach((node) => observer.observe(node));
  }

  function renderChrome() {
    const { lang, page } = state;
    const text = TEXT[lang];
    document.documentElement.lang = lang;
    document.title = page === GUIDE ? text.site : `${page.title[lang]} | ${text.site}`;
    $("[data-text='skip']").textContent = text.skip;
    $("#nav").setAttribute("aria-label", text.nav);
    $("#menu-button").setAttribute("aria-label", text.menu);
    $("#theme-button").setAttribute("aria-label", text.theme);
    $("#language-switch").setAttribute("aria-label", text.language);
    searchInput.placeholder = text.search;
    searchInput.setAttribute("aria-label", text.search);
    for (const button of $("#language-switch").children) {
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    }
  }

  /* Navigation: #/stack/concept?lang=bn ---------------------------------- */

  function readHash() {
    const [path, query] = location.hash.slice(2).split("?");
    const [pageId, conceptId] = path.split("/");
    const lang = new URLSearchParams(query).get("lang");
    return {
      page: PAGES.find((page) => page.id === pageId) ?? GUIDE,
      concept: conceptId || null,
      lang: Object.hasOwn(LANGS, lang) ? lang : null,
    };
  }

  // Keeps the address shareable without adding history entries.
  function updateAddress() {
    const path = [state.page.id, state.concept].filter(Boolean).join("/");
    history.replaceState(null, "", `#/${path}?lang=${state.lang}`);
  }

  // Links from Markdown files name a heading, in either language, and not an id.
  function findConceptId(address) {
    if (!address || !state.docs) return null;
    let name = address;
    try { name = decodeURIComponent(address); } catch { /* not an encoded address */ }
    return pairConcepts(state.docs)
      .find(({ id, en, bn }) => id === name || [en, bn].some((version) => version && slugify(version.title) === name))?.id ?? null;
  }

  async function navigate({ initial = false } = {}) {
    // Ignore ordinary in-page links such as the skip link.
    if (location.hash && !location.hash.startsWith("#/")) return;

    const route = readHash();
    const pageChanged = route.page !== state.page || state.error;
    const langChanged = route.lang !== null && route.lang !== state.lang;
    if (langChanged) {
      state.lang = route.lang;
      storage.set("lang", route.lang);
    }
    closeMenu();
    closeSearch();

    if (pageChanged) {
      state.page = route.page;
      state.docs = null;
      state.error = false;
      if (route.page.ready) {
        let docs = null;
        try { docs = await loadPage(route.page); } catch { /* shown on the page */ }
        if (state.page !== route.page) return; // The reader has already moved on.
        state.docs = docs;
        state.error = docs === null;
      }
    }
    state.concept = findConceptId(route.concept);

    if (pageChanged || langChanged) {
      renderChrome();
      renderNav();
      renderPage();
    }
    updateAddress();

    const article = state.concept && document.getElementById(`concept-${state.concept}`);
    if (article) {
      article.scrollIntoView();
      article.querySelector("h2").focus({ preventScroll: true });
    } else if (!initial) {
      scrollTo(0, 0);
      main.querySelector("h1").focus({ preventScroll: true });
    }
  }

  function setLanguage(lang) {
    if (!state.page) return;
    // The two languages differ in length, so hold the current concept in place.
    const top = $(".topbar").offsetHeight;
    const anchor = [...document.querySelectorAll(".concept")].find((node) => node.getBoundingClientRect().bottom > top);
    const before = anchor?.getBoundingClientRect().top;
    const keepPlace = anchor && before < innerHeight && scrollY > 0;

    state.lang = lang;
    storage.set("lang", lang);
    renderChrome();
    renderNav();
    renderPage();
    updateAddress();

    if (keepPlace) scrollBy(0, document.getElementById(anchor.id).getBoundingClientRect().top - before);
  }

  /* Search --------------------------------------------------------------- */

  const searchInput = $("#search-input");
  const searchResults = $("#search-results");

  function closeSearch() {
    searchResults.hidden = true;
  }

  async function runSearch() {
    const query = searchInput.value;
    const terms = normalise(query).split(/\s+/).filter(Boolean);
    if (terms.length === 0) return closeSearch();

    // Search both languages, whichever one is on screen.
    const matches = [];
    for (const page of PAGES.filter((item) => item.ready)) {
      let docs;
      try { docs = await loadPage(page); } catch { continue; }
      for (const concept of pairConcepts(docs)) {
        const versions = [concept.en, concept.bn].filter(Boolean);
        const titles = normalise(versions.map((version) => version.title).join(" "));
        const body = normalise(versions.map((version) => version.lines.join(" ")).join(" "));
        if (terms.every((term) => titles.includes(term) || body.includes(term))) {
          matches.push({ page, concept, inTitle: terms.every((term) => titles.includes(term)) });
        }
      }
    }
    if (query !== searchInput.value) return; // A newer search has started.

    matches.sort((a, b) => b.inTitle - a.inTitle);
    searchResults.replaceChildren(...(matches.length > 0
      ? matches.slice(0, 12).map(({ page, concept }) =>
        el("a", { href: `#/${page.id}/${concept.id}`, onclick: closeSearch },
          conceptTitle(concept, state.lang), el("span", {}, page.title[state.lang])))
      : [el("p", {}, TEXT[state.lang].noResults)]));
    searchResults.hidden = false;
  }

  /* Menu and events ------------------------------------------------------ */

  function setMenu(open) {
    $("#sidebar").classList.toggle("open", open);
    $("#backdrop").hidden = !open;
    $("#menu-button").setAttribute("aria-expanded", String(open));
  }
  const closeMenu = () => setMenu(false);

  $("#menu-button").addEventListener("click", () => {
    setMenu(true);
    $(".brand").focus();
  });
  $("#backdrop").addEventListener("click", closeMenu);

  $("#language-switch").addEventListener("click", (event) => {
    const lang = event.target.closest("button")?.dataset.lang;
    if (lang) setLanguage(lang);
  });

  $("#theme-button").addEventListener("click", () => {
    const root = document.documentElement;
    const current = root.dataset.theme ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    root.dataset.theme = current === "dark" ? "light" : "dark";
    storage.set("theme", root.dataset.theme);
  });

  let searchTimer;
  searchInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(runSearch, 120);
  });
  searchInput.addEventListener("focus", runSearch);
  $("#search").addEventListener("submit", async (event) => {
    event.preventDefault();
    clearTimeout(searchTimer);
    await runSearch();
    searchResults.querySelector("a")?.click();
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest("#search")) closeSearch();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    closeSearch();
    if ($("#sidebar").classList.contains("open")) {
      closeMenu();
      $("#menu-button").focus();
    }
  });

  addEventListener("hashchange", () => navigate());

  const savedLang = storage.get("lang");
  if (Object.hasOwn(LANGS, savedLang ?? "")) state.lang = savedLang;
  else if (navigator.language.startsWith("bn")) state.lang = "bn";
  navigate({ initial: true });
})();
