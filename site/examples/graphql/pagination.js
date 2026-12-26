import { buildSchema, graphql } from "graphql";

const schema = buildSchema(`
  type Order { id: ID! }
  type OrderEdge { node: Order!, cursor: String! }
  type PageInfo { hasNextPage: Boolean!, endCursor: String }
  type OrderConnection { edges: [OrderEdge!]!, pageInfo: PageInfo! }
  type Query { orders(first: Int! = 3, after: String): OrderConnection!, page(number: Int!): [Order!]! }
`);

let orders = [1006, 1005, 1004, 1003, 1002, 1001].map((id) => ({ id })); // Newest first
const toCursor = ({ id }) => btoa(`order:${id}`);
const fromCursor = (cursor) => Number(atob(cursor).split(":")[1]);

const rootValue = {
  orders({ first, after }) {
    const rest = after ? orders.filter(({ id }) => id < fromCursor(after)) : orders;
    const edges = rest.slice(0, first).map((node) => ({ node, cursor: toCursor(node) }));
    return { edges, pageInfo: { hasNextPage: rest.length > first, endCursor: edges.at(-1)?.cursor } };
  },
  page: ({ number }) => orders.slice((number - 1) * 3, number * 3),
};
const ask = async (source) => (await graphql({ schema, source, rootValue })).data;
const byCursor = (after = "") => ask(`{ orders(first: 3${after && `, after: "${after}"`}) { edges { node { id } } pageInfo { hasNextPage endCursor } } }`);
const ids = (list) => list.map(({ id }) => id).join(", ");

const first = (await byCursor()).orders;
console.log("First page:           ", ids(first.edges.map(({ node }) => node)));
console.log("Cursor of the last one:", first.pageInfo.endCursor);

orders = [{ id: 1007 }, ...orders]; // Somebody orders while we read

const second = (await byCursor(first.pageInfo.endCursor)).orders;
console.log("Next page, by cursor: ", ids(second.edges.map(({ node }) => node)));
console.log("Next page, by number: ", ids((await ask("{ page(number: 2) { id } }")).page), "(1004 comes twice)");
console.log("Is there more?        ", second.pageInfo.hasNextPage);
