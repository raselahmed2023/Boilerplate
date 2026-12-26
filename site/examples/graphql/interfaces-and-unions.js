import { buildSchema, graphql } from "graphql";

const schema = buildSchema(`
  interface Book { title: String!, price: Int! }
  type PrintedBook implements Book { title: String!, price: Int!, pages: Int! }
  type AudioBook implements Book { title: String!, price: Int!, minutes: Int! }
  type Author { name: String! }
  union SearchResult = PrintedBook | AudioBook | Author
  type Query { books: [Book!]!, search(text: String!): [SearchResult!]! }
`);

// GraphQL finds the type of each object in __typename
const books = [
  { __typename: "PrintedBook", title: "The Ferry to Barishal", price: 450, pages: 312 },
  { __typename: "AudioBook", title: "The Ferry to Barishal (audio)", price: 300, minutes: 540 },
];
const authors = [{ __typename: "Author", name: "Ferdous Barua" }];

const rootValue = {
  books,
  search: ({ text }) => [...books, ...authors].filter((item) => (item.title ?? item.name).includes(text)),
};
const ask = (source) => graphql({ schema, source, rootValue });

// Shared fields need no fragment
console.log(JSON.stringify((await ask("{ books { title price } }")).data.books, null, 2));

// Only printed books have pages
console.log((await ask("{ books { pages } }")).errors[0].message, "\n");

const { data } = await ask(`{
  search(text: "Fer") {
    __typename
    ... on Book { title }
    ... on PrintedBook { pages }
    ... on AudioBook { minutes }
    ... on Author { name }
  }
}`);
for (const item of data.search) console.log(JSON.stringify(item));
