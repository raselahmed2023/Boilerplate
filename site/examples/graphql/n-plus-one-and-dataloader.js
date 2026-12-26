import { buildSchema, graphql } from "graphql";

const schema = buildSchema(`
  type Author { name: String! }
  type Book { title: String!, author: Author }
  type Query { books: [Book!]! }
`);

const authors = [{ id: 2, name: "Imtiaz Karim" }, { id: 1, name: "Farhana Kabir" }];
const rows = [["The Ferry", 1], ["Letters", 1], ["The Clock", 2], ["Numbers", 2], ["Lost Pages", 9]];

// Stands for a database that gives back what it finds, in any order
async function findAuthors(ids) {
  console.log(`  SELECT * FROM authors WHERE id IN (${ids.join(", ")})`);
  return authors.filter(({ id }) => ids.includes(id));
}

// The idea of DataLoader in a few lines
function createLoader(findMany) {
  const cache = new Map();
  let waiting = [];
  async function runBatch() {
    const batch = waiting;
    waiting = [];
    const found = await findMany(batch.map(({ id }) => id));
    for (const { id, resolve } of batch) resolve(found.find((item) => item.id === id) ?? null);
  }
  return (id) => {
    if (!cache.has(id)) cache.set(id, new Promise((resolve) => {
      if (waiting.length === 0) setTimeout(runBatch); // After all resolvers of this moment
      waiting.push({ id, resolve });
    }));
    return cache.get(id);
  };
}

async function run(title, loadAuthor) {
  console.log(title);
  const books = rows.map(([title, authorId]) => ({ title, author: () => loadAuthor(authorId) }));
  const { data } = await graphql({ schema, source: "{ books { title author { name } } }", rootValue: { books } });
  console.log(" ", data.books.map(({ title, author }) => `${title}: ${author?.name ?? "unknown"}`).join(", "));
}

await run("Without a loader", async (id) => (await findAuthors([id]))[0]);
await run("With a loader", createLoader(findAuthors));
