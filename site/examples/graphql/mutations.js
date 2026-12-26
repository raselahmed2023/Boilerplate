import { buildSchema, graphql } from "graphql";

const schema = buildSchema(`
  type Book { title: String!, stock: Int! }
  type Query { book: Book! }
  type Mutation { sell(quantity: Int!): Book, restock(quantity: Int!): Book }
`);

const book = { title: "The Ferry to Barishal", stock: 3 };
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const rootValue = {
  book,
  async sell({ quantity }) {
    console.log(`  sell ${quantity}: starts`);
    await wait(50); // For example, a slow database
    if (book.stock < quantity) throw new Error(`Only ${book.stock} left.`);
    book.stock -= quantity;
    console.log(`  sell ${quantity}: done`);
    return { ...book };
  },
  restock({ quantity }) {
    book.stock += quantity;
    console.log(`  restock ${quantity}: done`);
    return { ...book };
  },
};

// The fields run one after the other. If one fails, the next one still runs.
const source = `
  mutation {
    first: sell(quantity: 2) { stock }
    second: sell(quantity: 5) { stock }
    third: restock(quantity: 10) { stock }
  }
`;
const { data, errors } = await graphql({ schema, source, rootValue });
console.log(JSON.stringify(data));
console.log(errors.map(({ path, message }) => `${path}: ${message}`).join("\n"));
