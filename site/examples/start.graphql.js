import { buildSchema, graphql } from "graphql";

const schema = buildSchema(`
  type Product { id: ID!, name: String!, price: Int! }
  type Query { products: [Product!]! }
`);

const rootValue = {
  products: () => [
    { id: 1, name: "Floor rug", price: 2400 },
    { id: 2, name: "Clay lamp", price: 350 },
  ],
};

// Add "price" to the query and run it again.
const source = `
  query { products { name } }
`;

const result = await graphql({ schema, source, rootValue });
console.log(JSON.stringify(result, null, 2));
