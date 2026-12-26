import { buildSchema, graphql } from "graphql";

// The same field, once with and once without the last "!"
const schema = buildSchema(`
  type Book { title: String!, rating: Float, stock: Int! }
  type Query {
    book: Book
    orders: [String!]
    strictOrders: [String!]!
    shelf: [Book]
    strictShelf: [Book!]
  }
`);

const fail = () => { throw new Error("Only for staff."); };
const good = { title: "Letters from Sylhet", rating: null, stock: 12 };
const broken = { title: "River Songs", rating: null, stock: null }; // stock may not be null

const rootValue = {
  book: good,
  orders: fail,
  strictOrders: fail,
  shelf: [good, broken],
  strictShelf: [good, broken],
};

const sources = [
  "{ book { title rating } }",
  "{ book { title } orders }",
  "{ book { title } strictOrders }",
  "{ shelf { title stock } }",
  "{ strictShelf { title stock } }",
];
for (const source of sources) {
  const { data, errors = [] } = await graphql({ schema, source, rootValue });
  console.log(source);
  console.log("  data:  ", JSON.stringify(data));
  for (const { path, message } of errors) console.log(`  error at ${path.join(".")}: ${message}`);
}
