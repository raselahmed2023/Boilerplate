import { buildSchema, graphql } from "graphql";

const schema = buildSchema(`
  type Book { title: String!, price: Int!, pages: Int! }
  type Query { book(id: ID!): Book }
`);

const books = {
  ferry: { title: "The Ferry to Barishal", price: 450, pages: 312 },
  letters: { title: "Letters from Sylhet", price: 380, pages: 224 },
};
const rootValue = { book: ({ id }) => books[id] };
const ask = (source, variableValues) => graphql({ schema, source, rootValue, variableValues });

// Both want the key "book" in the answer
const clash = await ask(`{ book(id: "ferry") { title } book(id: "letters") { title } }`);
console.log(clash.errors[0].message);

// Aliases give them different keys, and the fragment holds the shared fields
const source = `
  query Compare($withPages: Boolean!) {
    left: book(id: "ferry") { ...BookCard }
    right: book(id: "letters") { ...BookCard }
  }
  fragment BookCard on Book {
    title
    price
    pages @include(if: $withPages)
  }
`;
for (const withPages of [false, true]) {
  const { data } = await ask(source, { withPages });
  console.log(`\nwithPages: ${withPages}`);
  console.log(JSON.stringify(data, null, 2));
}
