/*
 * The tutorials of the website, in the order in which people should learn them.
 * Each step's id is also its id in LEARNING-PATH.md.
 *
 * `runs` says what the "Try it yourself" editor does with the examples in
 * site/examples/<slug>/. Tutorials without it need a server, a database or a
 * terminal, so their code can only be read and copied here.
 */
export const REPOSITORY = "https://github.com/raselahmed2023/Boilerplate";

const both = (text) => ({ en: text, bn: text });

export const STEPS = [
  {
    id: "web-basics",
    title: { en: "Web basics", bn: "ওয়েবের ভিত্তি" },
    tutorials: [
      {
        slug: "html",
        folder: "01-html",
        name: both("HTML"),
        runs: "html",
        summary: {
          en: "The structure of every web page: text, links, pictures and forms.",
          bn: "প্রতিটি ওয়েব পৃষ্ঠার কাঠামো: লেখা, লিংক, ছবি ও ফর্ম।",
        },
      },
      {
        slug: "css",
        folder: "02-css",
        name: both("CSS"),
        runs: "html",
        summary: {
          en: "How a page looks: colours, spacing and layouts for every screen.",
          bn: "পৃষ্ঠা দেখতে কেমন হবে: রং, ফাঁকা জায়গা ও সব মাপের পর্দার বিন্যাস।",
        },
      },
      {
        slug: "javascript",
        folder: "03-javascript",
        name: both("JavaScript"),
        runs: "javascript",
        summary: {
          en: "Make a page respond to people, and load data from a server.",
          bn: "পৃষ্ঠাকে মানুষের কাজে সাড়া দিতে শেখান, আর সার্ভার থেকে তথ্য আনুন।",
        },
      },
      {
        slug: "git",
        folder: "13-git-github",
        name: { en: "Git and GitHub", bn: "Git ও GitHub" },
        summary: {
          en: "Keep every version of your work, and build it together with a team.",
          bn: "কাজের প্রতিটি সংস্করণ ধরে রাখুন, আর দলের সঙ্গে মিলে কাজ করুন।",
        },
      },
    ],
  },
  {
    id: "typescript-and-apis",
    title: { en: "TypeScript and APIs", bn: "TypeScript ও API" },
    tutorials: [
      {
        slug: "typescript",
        folder: "04-typescript",
        name: both("TypeScript"),
        runs: "typescript",
        summary: {
          en: "JavaScript with types, so that mistakes show up while you write.",
          bn: "Type যুক্ত JavaScript, যাতে কোড লেখার সময়ই ভুল ধরা পড়ে।",
        },
      },
      {
        slug: "express",
        folder: "06-node-express",
        name: both("Express"),
        summary: {
          en: "Build an API with Node.js that shows products and takes orders.",
          bn: "Node.js দিয়ে এমন API তৈরি করুন, যা পণ্য দেখায় ও অর্ডার নেয়।",
        },
      },
    ],
  },
  {
    id: "databases",
    title: { en: "Databases", bn: "ডেটাবেস" },
    tutorials: [
      {
        slug: "postgresql",
        folder: "14-postgresql",
        name: both("PostgreSQL"),
        runs: "sql",
        summary: {
          en: "Plain SQL, from the first SELECT to transactions and indexes.",
          bn: "সাধারণ SQL, প্রথম SELECT থেকে Transaction ও Index পর্যন্ত।",
        },
      },
      {
        slug: "drizzle",
        folder: "11-drizzle-orm",
        name: both("Drizzle"),
        summary: {
          en: "Write SQL queries in TypeScript, with a type for every result.",
          bn: "TypeScript-এই SQL Query লিখুন, যেখানে প্রতিটি ফলাফলের Type জানা।",
        },
      },
      {
        slug: "prisma",
        folder: "10-prisma-orm",
        name: both("Prisma"),
        summary: {
          en: "Work with a database through typed methods instead of SQL.",
          bn: "SQL-এর বদলে Type-সহ Method দিয়ে ডেটাবেসের কাজ করুন।",
        },
      },
      {
        slug: "mongodb",
        folder: "09-mongodb",
        name: both("MongoDB"),
        summary: {
          en: "Store data as documents instead of tables.",
          bn: "টেবিলের বদলে Document আকারে তথ্য রাখুন।",
        },
      },
    ],
  },
  {
    id: "complete-backend",
    title: { en: "A complete backend", bn: "একটি পূর্ণাঙ্গ ব্যাকএন্ড" },
    tutorials: [
      {
        slug: "express-auth",
        folder: "15-express-auth-api",
        name: { en: "Login API", bn: "লগইন API" },
        summary: {
          en: "Accounts, passwords, tokens and roles, done safely.",
          bn: "নিরাপদ অ্যাকাউন্ট, পাসওয়ার্ড, Token ও ভূমিকা।",
        },
      },
      {
        slug: "team-workspaces",
        folder: "16-team-workspaces",
        name: { en: "Team workspaces", bn: "দলের Workspace" },
        summary: {
          en: "One product for many companies, each with its own private data.",
          bn: "অনেক প্রতিষ্ঠানের জন্য একটি পণ্য, যেখানে সবার তথ্য আলাদা।",
        },
      },
    ],
  },
  {
    id: "going-live",
    title: { en: "Going live", bn: "সবার জন্য প্রকাশ" },
    tutorials: [
      {
        slug: "docker",
        folder: "12-docker",
        name: both("Docker"),
        summary: {
          en: "Pack a program so that it runs the same way everywhere.",
          bn: "প্রোগ্রামকে এমনভাবে বেঁধে দিন, যেন সব জায়গায় একইভাবে চলে।",
        },
      },
    ],
  },
  {
    id: "side-routes",
    title: { en: "More languages", bn: "আরও ভাষা" },
    tutorials: [
      {
        slug: "python",
        folder: "05-python",
        name: both("Python"),
        runs: "python",
        summary: {
          en: "A friendly language for everyday tools and data.",
          bn: "দৈনন্দিন টুল ও তথ্যের কাজের জন্য সহজ একটি ভাষা।",
        },
      },
      {
        slug: "fastapi",
        folder: "07-python-fastapi",
        name: both("FastAPI"),
        summary: {
          en: "Build web APIs from ordinary Python functions.",
          bn: "সাধারণ Python Function থেকেই ওয়েব API তৈরি করুন।",
        },
      },
      {
        slug: "rattle",
        folder: "08-rattle",
        name: both("Rattle"),
        summary: {
          en: "A research language in which you prove that your code is right.",
          bn: "গবেষণামূলক একটি ভাষা, যেখানে কোড যে ঠিক তা প্রমাণ করা যায়।",
        },
      },
    ],
  },
];

export const TUTORIALS = STEPS.flatMap((step) => step.tutorials.map((tutorial) => ({ ...tutorial, step })));

// The empty editors on the page /try, and the ending of their files.
export const LANGUAGES = {
  html: { name: "HTML, CSS and JavaScript", file: "index.html", extension: "html" },
  javascript: { name: "JavaScript", file: "main.js", extension: "js" },
  typescript: { name: "TypeScript", file: "main.ts", extension: "ts" },
  python: { name: "Python", file: "main.py", extension: "py" },
  sql: { name: "PostgreSQL", file: "query.sql", extension: "sql" },
};
