/*
 * Good places to learn the mathematics behind data and AI. They belong to
 * other people, so the website only links to them. All five are in English
 * and cost nothing.
 *
 * MATH says which page of them fits a lesson. The build stops if a lesson has
 * been renamed.
 */
export const RESOURCES = {
  "3blue1brown": {
    name: "3Blue1Brown",
    url: "https://www.3blue1brown.com/?topic=linear-algebra",
    kind: { en: "Animated films", bn: "অ্যানিমেশন ভিডিও" },
    text: {
      en: "See what vectors and matrices do before you calculate with them.",
      bn: "হিসাব শেখার আগে চোখে দেখুন, Vector ও Matrix আসলে কী করে।",
    },
  },
  statquest: {
    name: "StatQuest",
    url: "https://statquest.org/video_index.html#stats_fundamentals",
    kind: { en: "Short videos", bn: "ছোট ভিডিও" },
    text: {
      en: "Statistics in plain words, one small idea at a time.",
      bn: "সহজ ভাষায় পরিসংখ্যান, একবারে একটি করে ছোট ধারণা।",
    },
  },
  "seeing-theory": {
    name: "Seeing Theory",
    url: "https://seeing-theory.brown.edu/",
    kind: { en: "Interactive pictures", bn: "ছবি, যা নিজে চালানো যায়" },
    text: {
      en: "Flip coins and roll dice in the browser, and watch probability at work.",
      bn: "ব্রাউজারেই কয়েন ছুড়ুন, ছক্কা চালুন, আর সম্ভাবনা কীভাবে কাজ করে তা দেখুন।",
    },
  },
  "mit-18-06": {
    name: "MIT 18.06, Gilbert Strang",
    url: "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/",
    kind: { en: "University course", bn: "বিশ্ববিদ্যালয়ের কোর্স" },
    text: {
      en: "All of linear algebra, with lectures, problems, solutions and exams.",
      bn: "পুরো Linear Algebra: লেকচার, অনুশীলনী, সমাধান ও পরীক্ষার প্রশ্ন।",
    },
  },
  "mml-book": {
    name: "Mathematics for Machine Learning",
    url: "https://mml-book.github.io/",
    kind: { en: "Textbook, free PDF", bn: "পাঠ্যবই, বিনা মূল্যের PDF" },
    text: {
      en: "A firm foundation: linear algebra, calculus and probability in one book.",
      bn: "ভিত্তি মজবুত করার বই: Linear Algebra, Calculus ও Probability এক জায়গায়।",
    },
  },
};

const COURSE = "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages";

export const MATH = {
  "numpy/vectorized-math": [["3blue1brown", "Vectors", "https://www.3blue1brown.com/lessons/vectors"]],
  "numpy/aggregation-and-axis": [
    ["statquest", "Statistics Fundamentals", "https://statquest.org/video_index.html#stats_fundamentals"],
    ["seeing-theory", "Basic Probability", "https://seeing-theory.brown.edu/basic-probability/index.html"],
  ],
  "numpy/random-numbers": [
    ["seeing-theory", "Probability Distributions", "https://seeing-theory.brown.edu/probability-distributions/index.html"],
    ["3blue1brown", "But what is the Central Limit Theorem?", "https://www.3blue1brown.com/lessons/clt"],
  ],
  "numpy/linear-algebra": [
    ["3blue1brown", "Linear transformations and matrices", "https://www.3blue1brown.com/lessons/linear-transformations"],
    ["mit-18-06", "Projection Matrices and Least Squares", `${COURSE}/least-squares-determinants-and-eigenvalues/projection-matrices-and-least-squares/`],
    ["mml-book", "Chapter 2: Linear Algebra", "https://mml-book.github.io/"],
  ],
  "pandas/plotting": [["statquest", "Statistics Fundamentals", "https://statquest.org/video_index.html#stats_fundamentals"]],
  "rag/embeddings": [["3blue1brown", "Large Language Models explained briefly", "https://www.3blue1brown.com/lessons/mini-llm"]],
  "rag/similarity-search": [
    ["3blue1brown", "Dot products and duality", "https://www.3blue1brown.com/lessons/dot-products"],
    ["mml-book", "Chapter 3: Analytic Geometry", "https://mml-book.github.io/"],
  ],
};
