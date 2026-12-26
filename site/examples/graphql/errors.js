import { buildSchema, graphql, GraphQLError } from "graphql";

const schema = buildSchema(`
  type Order { id: ID!, total: Int! }
  type OutOfStock { message: String!, left: Int! }
  union OrderResult = Order | OutOfStock
  type Query { title: String, orders: [Order!], report: String }
  type Mutation { order(quantity: Int!): OrderResult }
`);

const rootValue = {
  title: "The Ferry to Barishal",
  orders() { throw new GraphQLError("Only staff can do this.", { extensions: { code: "FORBIDDEN" } }); },
  report() { throw new Error("Can't connect to db.internal, password=secret"); },
  order: ({ quantity }) => quantity > 3
    ? { __typename: "OutOfStock", message: "Only 3 left.", left: 3 }
    : { __typename: "Order", id: 1001, total: quantity * 450 },
};

// Servers such as Yoga hide errors that nobody expected. This is the idea.
const hide = (error) => (error.originalError && !(error.originalError instanceof GraphQLError)
  ? { message: "Unexpected error.", path: error.path }
  : error);

async function show(title, source) {
  const { data, errors = [] } = await graphql({ schema, source, rootValue });
  console.log(`\n${title}\n  data: ${JSON.stringify(data)}`);
  for (const error of errors.map(hide)) console.log(`  error: ${JSON.stringify(error)}`);
}

await show("1. The request is wrong", "{ titel }");
await show("2. One field fails, the rest arrives", "{ title orders { id } }");
await show("3. An unexpected error", "{ title report }");

const order = (quantity) => `mutation { order(quantity: ${quantity}) { ... on Order { total } ... on OutOfStock { message left } } }`;
await show("4. A normal result, described in the schema", order(5));
await show("5. The order works", order(2));
