import { buildSchema, graphql } from "graphql";

// The server -------------------------------------------------------------
const schema = buildSchema(`
  type Book { title: String!, price: Int! }
  type Query { book(id: ID!): Book, orders: [String!] }
`);
const rootValue = {
  book: ({ id }) => (id === "ferry" ? { title: "The Ferry to Barishal", price: 450 } : null),
  orders() { throw new Error("Send your key to do this."); },
};

// It takes the place of the network here, so that the example runs without one
async function fetch(url, { body }) {
  console.log("request: ", body);
  const { query, variables } = JSON.parse(body);
  const answer = await graphql({ schema, source: query, rootValue, variableValues: variables });
  return Response.json(answer, { status: answer.data === undefined ? 400 : 200 });
}

// The web page -----------------------------------------------------------
async function ask(query, variables = {}) {
  const response = await fetch("/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/graphql-response+json" },
    body: JSON.stringify({ query, variables }),
  });
  const { data, errors = [] } = await response.json();
  console.log("status:  ", response.status);
  for (const { message, path } of errors) console.log("problem: ", path?.join(".") ?? "query", "-", message);
  if (!data) throw new Error(errors[0].message);
  return data;
}

const { book } = await ask("query ($id: ID!) { book(id: $id) { title price } }", { id: "ferry" });
console.log(`${book.title}: ৳${book.price}\n`);

// Status 200, and still a problem inside. The book is there.
console.log("data:    ", JSON.stringify(await ask('{ book(id: "ferry") { title } orders }')), "\n");

await ask("{ book { titel } }").catch(() => console.log("No data at all"));
