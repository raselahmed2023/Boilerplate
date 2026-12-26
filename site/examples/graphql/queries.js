import { buildSchema, graphql } from "graphql";

const schema = buildSchema(`
  type Author { name: String!, city: String, books: [Book!]! }
  type Book { title: String!, price: Int! }
  type Query { authors: [Author!]! }
`);

const rootValue = {
  authors: [
    { name: "Farhana Kabir", city: "Barishal", books: [{ title: "The Ferry to Barishal", price: 450 }] },
    { name: "Mitali Das", city: null, books: [{ title: "River Songs", price: 180 }] },
  ],
};

const ask = (source) => graphql({ schema, source, rootValue });

// The answer has the same shape as the query
const page = await ask(`
  query AuthorList {
    authors { name city books { title } }
  }
`);
console.log(JSON.stringify(page.data, null, 2));

// These queries are refused before any work is done
const mistakes = ["{ authors { nmae } }", "{ authors }", "{ authors { name }"];
for (const source of mistakes) {
  const { data, errors } = await ask(source);
  console.log(`\n${source}\n${errors[0].message}\ndata: ${data}`);
}
