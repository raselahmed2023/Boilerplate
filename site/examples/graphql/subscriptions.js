import { buildSchema, parse, subscribe } from "graphql";

const schema = buildSchema(`
  type Book { title: String!, stock: Int! }
  type Query { books: [Book!]! }
  type Subscription { stockChanged(bookId: ID!): Book! }
`);

const books = { ferry: { title: "The Ferry to Barishal", stock: 3 }, letters: { title: "Letters from Sylhet", stock: 12 } };

// A small PubSub: one side publishes, the other side listens
const listeners = new Set();
const publish = (bookId) => listeners.forEach((listener) => listener(bookId));

async function* changesOf(wanted) {
  const events = [];
  let wake = () => {};
  const listener = (bookId) => { if (bookId === wanted) { events.push(bookId); wake(); } };
  listeners.add(listener);
  try {
    while (true) {
      if (events.length === 0) await new Promise((resolve) => { wake = resolve; });
      while (events.length > 0) yield { stockChanged: { ...books[events.shift()] } };
    }
  } finally {
    listeners.delete(listener); // Without this, every visitor would leave a listener behind
    console.log("The stream is closed. Listeners left:", listeners.size);
  }
}

const stream = await subscribe({
  schema,
  document: parse('subscription { stockChanged(bookId: "ferry") { title stock } }'),
  rootValue: { stockChanged: ({ bookId }) => changesOf(bookId) },
});

function sell(bookId) {
  books[bookId].stock -= 1;
  console.log("sold:", bookId);
  publish(bookId);
}
for (const [index, bookId] of ["ferry", "letters", "ferry"].entries()) setTimeout(sell, 50 * (index + 1), bookId);

for await (const { data } of stream) {
  console.log("  the page gets", JSON.stringify(data));
  if (data.stockChanged.stock === 1) break; // The visitor leaves the page
}
