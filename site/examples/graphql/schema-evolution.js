import { BreakingChangeType, buildSchema, DangerousChangeType, findSchemaChanges, graphql } from "graphql";

const before = buildSchema(`
  enum Genre { NOVEL COOKING }
  type Book { title: String!, genre: Genre!, isAvailable: Boolean!, price: Int! }
  type Query { books(genre: Genre): [Book!]! }
`);

const careful = buildSchema(`
  enum Genre { NOVEL COOKING POEMS }
  type Book {
    title: String!
    genre: Genre!
    isAvailable: Boolean! @deprecated(reason: "Use stock.")
    stock: Int!
    price: Int!
  }
  type Query { books(genre: Genre): [Book!]! }
`);

const careless = buildSchema(`
  enum Genre { NOVEL }
  type Book { title: String, genre: Genre!, stock: Int!, price: Int! }
  type Query { books(genre: Genre!): [Book!]! }
`);

const levelOf = ({ type }) =>
  type in BreakingChangeType ? "BREAKS" : type in DangerousChangeType ? "risky " : "safe  ";

for (const [name, after] of Object.entries({ careful, careless })) {
  console.log(`\nThe ${name} change`);
  for (const change of findSchemaChanges(before, after)) console.log(" ", levelOf(change), change.description);
}

// An old client still works after the careful change
const rootValue = { books: [{ title: "River Songs", isAvailable: true, stock: 4 }] };
for (const [name, schema] of Object.entries({ careful, careless })) {
  const { data, errors } = await graphql({ schema, rootValue, source: "{ books { title isAvailable } }" });
  console.log(`\nOld client, ${name}:`, errors ? errors[0].message : JSON.stringify(data));
}
