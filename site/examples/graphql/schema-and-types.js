import { buildSchema, graphql } from "graphql";

const schema = buildSchema(`
  "A book that the shop sells"
  type Book {
    id: ID!
    title: String!
    price: Int!
    weight: Float
    isNew: Boolean!
  }
  type Query { books: [Book!]! }
`);

const rootValue = {
  books: [
    { id: 1, title: "Letters from Sylhet", price: 380, weight: 0.31, isNew: true },
    { id: 2, title: "River Songs", price: 180, weight: null, isNew: false },
  ],
};

// An ID always arrives as text, even if it was a number
const answer = await graphql({ schema, rootValue, source: "{ books { id title weight isNew } }" });
console.log(answer.data.books.map((book) => JSON.stringify(book)).join("\n"));

// The schema can describe itself. GraphiQL uses this for its help.
const about = await graphql({
  schema,
  source: `{ __type(name: "Book") { description fields { name type { kind name ofType { name } } } } }`,
});
const { description, fields } = about.data.__type;
console.log("\n" + description);
for (const { name, type } of fields) {
  console.log(`- ${name}: ${type.kind === "NON_NULL" ? `${type.ofType.name}, never null` : type.name}`);
}
