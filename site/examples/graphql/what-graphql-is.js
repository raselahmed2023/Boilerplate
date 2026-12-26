import { buildSchema, graphql } from "graphql";

const schema = buildSchema(`
  type Book { title: String!, price: Int!, pages: Int!, author: Author! }
  type Author { name: String!, city: String! }
  type Query { book: Book! }
`);

// This is everything that the shop knows about the book
const rootValue = {
  book: {
    title: "The Ferry to Barishal",
    price: 450,
    pages: 312,
    author: { name: "Farhana Kabir", city: "Barishal" },
  },
};

async function ask(source) {
  const { data } = await graphql({ schema, source, rootValue });
  console.log(source, "\n=>", JSON.stringify(data), "\n");
}

// Two pages of one website need different parts
await ask("{ book { title price } }");
await ask("{ book { title author { name } } }");

// A REST address would send all of it each time
console.log("Everything:", JSON.stringify(rootValue).length, "characters");
