import { buildSchema, graphql } from "graphql";

const schema = buildSchema(`
  type Book { title: String!, reviews(first: Int! = 2): [String!]! }
  type Query { book(id: ID!): Book }
`);

const reviews = ["Wonderful end.", "I missed my stop.", "Read it on a boat."];
const books = {
  ferry: { title: "The Ferry to Barishal", reviews: ({ first }) => reviews.slice(0, first) },
  clock: { title: "The Clock at Kamalapur", reviews: () => [] },
};
const rootValue = { book: ({ id }) => books[id] };

// The text stays the same. Only the variables change.
const source = `
  query BookPage($id: ID!, $count: Int! = 1) {
    book(id: $id) { title reviews(first: $count) }
  }
`;
const show = async (variableValues) => {
  const { data, errors } = await graphql({ schema, source, rootValue, variableValues });
  console.log(JSON.stringify(variableValues), "=>", errors ? errors[0].message : JSON.stringify(data.book));
};

await show({ id: "ferry" });
await show({ id: "ferry", count: 3 });
await show({ id: "clock" });

// The values are checked before a resolver runs
await show({});
await show({ id: "ferry", count: "three" });
