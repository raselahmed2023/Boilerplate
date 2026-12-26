// The web page of the shop: a list of books, and one book with its live stock.
import { ask, listen } from "./ask.js";

const element = (id) => document.getElementById(id);

const BOOKS = `
  query Books($after: String) {
    books(first: 4, after: $after) {
      edges { node { id title price author { name } } }
      pageInfo { hasNextPage endCursor }
    }
  }`;

const BOOK = `
  query Book($id: ID!) {
    book(id: $id) {
      __typename
      title
      rating
      ... on PrintedBook { stock }
      ... on AudioBook { minutes narrator }
      reviews { stars text reviewer { name } }
    }
  }`;

const STOCK = `subscription Stock($id: ID!) { stockChanged(bookId: $id) { stock } }`;

const ORDER = `
  mutation Order($id: ID!) {
    placeOrder(input: { area: INSIDE_DHAKA, items: [{ bookId: $id }] }) {
      __typename
      ... on Order { id total }
      ... on OutOfStock { message }
    }
  }`;

let after = null;
let stopListening = () => {};

async function showMoreBooks() {
  const { books } = await ask(BOOKS, { after });
  for (const { node } of books.edges) {
    const button = document.createElement("button");
    button.textContent = `${node.title}, ${node.author.name}, ৳${node.price}`;
    button.addEventListener("click", () => showBook(node.id).catch(showProblem));
    const row = document.createElement("li");
    row.append(button);
    element("books").append(row);
  }
  after = books.pageInfo.endCursor;
  element("more").hidden = !books.pageInfo.hasNextPage;
}

async function showBook(id) {
  stopListening();
  const { book } = await ask(BOOK, { id });

  element("title").textContent = book.title;
  element("rating").textContent = book.rating === null ? "No reviews yet" : `${book.rating} of 5 stars`;
  element("reviews").replaceChildren(...book.reviews.map(({ stars, text, reviewer }) => {
    const row = document.createElement("li");
    row.textContent = `${stars}/5: ${text} (${reviewer.name})`;
    return row;
  }));

  if (book.__typename === "PrintedBook") {
    const showStock = (stock) => { element("details").textContent = `${stock} left`; };
    showStock(book.stock);
    stopListening = listen(STOCK, { id }, ({ data }) => data && showStock(data.stockChanged.stock));
  } else {
    element("details").textContent = `${book.minutes} minutes, read by ${book.narrator}`;
  }

  element("order").onclick = () => order(id).catch(showProblem);
  element("message").textContent = "";
  element("book").hidden = false;
}

async function order(id) {
  const { placeOrder } = await ask(ORDER, { id }, { key: element("key").value });
  const answers = {
    Order: () => `Thank you! Order ${placeOrder.id} costs ৳${placeOrder.total} with delivery.`,
    OutOfStock: () => placeOrder.message,
  };
  element("message").textContent = answers[placeOrder?.__typename]?.() ?? "The order was not accepted. Is your key right?";
}

const showProblem = (error) => { element("message").textContent = error.message; };

element("more").addEventListener("click", () => showMoreBooks().catch(showProblem));
showMoreBooks().catch(showProblem);
