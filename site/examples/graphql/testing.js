import { buildSchema, graphql } from "graphql";

const schema = buildSchema(`
  type Book { title: String!, stock: Int!, buyingPrice: Int }
  type Query { book(id: ID!): Book }
  type Mutation { sell(id: ID!): Book }
`);

// Each test opens its own shop, so tests can't disturb each other
function openShop() {
  const books = { ferry: { title: "The Ferry to Barishal", stock: 1 } };
  const rootValue = {
    book: ({ id }) => books[id] && {
      ...books[id],
      buyingPrice(args, { role }) { if (role !== "staff") throw new Error("Only for staff."); return 290; },
    },
    sell({ id }) {
      if (books[id].stock === 0) throw new Error("Sold out.");
      books[id].stock -= 1;
      return books[id];
    },
  };
  return (source, role = "visitor") => graphql({ schema, source, rootValue, contextValue: { role } });
}

const same = (actual, expected) => {
  const [a, b] = [actual, expected].map((value) => JSON.stringify(value));
  if (a !== b) throw new Error(`expected ${b}, but got ${a}`);
};
async function test(name, run) {
  try { await run(openShop()); console.log("passed:", name); } catch (error) { console.log("FAILED:", name, "-", error.message); }
}

await test("the last copy can be sold once", async (ask) => {
  same((await ask('mutation { sell(id: "ferry") { stock } }')).data, { sell: { stock: 0 } });
  same((await ask('mutation { sell(id: "ferry") { stock } }')).errors[0].message, "Sold out.");
});
await test("the buying price is private, and the title still arrives", async (ask) => {
  const { data, errors } = await ask('{ book(id: "ferry") { title buyingPrice } }');
  same(data.book, { title: "The Ferry to Barishal", buyingPrice: null });
  same(errors[0].path, ["book", "buyingPrice"]);
});
await test("staff see the buying price", async (ask) => {
  same((await ask('{ book(id: "ferry") { buyingPrice } }', "staff")).data.book.buyingPrice, 300); // Correct this number
});
