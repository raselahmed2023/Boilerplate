import { buildSchema, graphql } from "graphql";

const schema = buildSchema(`
  enum Genre { NOVEL COOKING }
  input BookFilter { genre: Genre, maxPrice: Int }
  input BookBy @oneOf { id: ID, title: String }
  type Book { id: ID!, title: String!, genre: Genre!, price: Int! }
  type Query { books(filter: BookFilter): [Book!]!, book(by: BookBy!): Book }
`);

const books = [
  { id: "ferry", title: "The Ferry to Barishal", genre: "NOVEL", price: 450 },
  { id: "letters", title: "Letters from Sylhet", genre: "NOVEL", price: 380 },
  { id: "kitchen", title: "A Kitchen in Old Dhaka", genre: "COOKING", price: 750 },
];

const rootValue = {
  books: ({ filter }) => books.filter((book) =>
    (filter?.genre == null || book.genre === filter.genre) &&
    (filter?.maxPrice == null || book.price <= filter.maxPrice)),
  book: ({ by }) => books.find(({ id, title }) => id === by.id || title === by.title),
};

async function show(query) {
  const { data, errors } = await graphql({ schema, source: query, rootValue });
  console.log(query, "\n =>", errors ? errors[0].message : JSON.stringify(data));
}

await show("{ books(filter: { genre: NOVEL, maxPrice: 400 }) { title } }");
await show("{ books(filter: { genre: null }) { id } }");
await show("{ books(filter: { genre: POEMS }) { id } }"); // Not in the enum

// @oneOf: exactly one of the fields
await show('{ book(by: { title: "Letters from Sylhet" }) { id } }');
await show('{ book(by: { id: "ferry", title: "Letters from Sylhet" }) { id } }');
