import assert from "node:assert/strict";
import { test } from "node:test";
import { openShop } from "./helpers.js";

const ORDER = `mutation Order($input: PlaceOrderInput!) {
  placeOrder(input: $input) {
    __typename
    ... on Order { id status subtotal deliveryCharge total customer { name } items { quantity unitPrice book { title } } }
    ... on OutOfStock { message book { stock } }
  }
}`;
const order = (...items) => ({ input: { area: "OUTSIDE_DHAKA", items } });
const stockOf = async ({ ask }, id) => (await ask("query ($id: ID!) { book(id: $id) { ... on PrintedBook { stock } } }", { id })).data.book.stock;

test("an order uses the shop's own prices and reduces the stock", async () => {
  const shop = openShop();
  const { data } = await shop.ask(ORDER, order({ bookId: "letters", quantity: 2 }, { bookId: "river" }), { as: "nusrat" });

  assert.deepEqual(data.placeOrder, {
    __typename: "Order",
    id: "1001",
    status: "PENDING",
    subtotal: 940,
    deliveryCharge: 120,
    total: 1060,
    customer: { name: "Nusrat Jahan" },
    items: [
      { quantity: 2, unitPrice: 380, book: { title: "Letters from Sylhet" } },
      { quantity: 1, unitPrice: 180, book: { title: "River Songs for Children" } },
    ],
  });
  assert.equal(await stockOf(shop, "letters"), 10);
});

test("audio books need no delivery", async () => {
  const { ask } = openShop();
  const { data } = await ask(ORDER, order({ bookId: "river" }), { as: "nusrat" });
  assert.equal(data.placeOrder.total, 180);
});

test("an order that can't be filled is an answer, not an error, and takes nothing", async () => {
  const shop = openShop();
  const { data, errors } = await shop.ask(ORDER, order({ bookId: "letters" }, { bookId: "ferry", quantity: 4 }), { as: "nusrat" });

  assert.equal(errors, undefined);
  assert.deepEqual(data.placeOrder, {
    __typename: "OutOfStock",
    message: 'Only 3 of "The Ferry to Barishal" left.',
    book: { stock: 3 },
  });
  assert.equal(await stockOf(shop, "letters"), 12);
});

test("two orders can't both get the last copies", async () => {
  const shop = openShop();
  const answers = await Promise.all([1, 2, 3].map(() => shop.ask(ORDER, order({ bookId: "ferry", quantity: 2 }), { as: "nusrat" })));

  assert.deepEqual(answers.map(({ data }) => data.placeOrder.__typename).sort(), ["Order", "OutOfStock", "OutOfStock"]);
  assert.equal(await stockOf(shop, "ferry"), 1);
});

test("wrong values are refused with a code", async () => {
  const { ask } = openShop();
  const wrong = [
    [order(), "BAD_USER_INPUT"],
    [order({ bookId: "ferry", quantity: 0 }), "BAD_USER_INPUT"],
    [order({ bookId: "ferry" }, { bookId: "ferry" }), "BAD_USER_INPUT"],
    [order({ bookId: "lamp" }), "NOT_FOUND"],
  ];
  for (const [variables, code] of wrong) {
    const { data, errors } = await ask(ORDER, variables, { as: "nusrat" });
    assert.deepEqual(data, { placeOrder: null });
    assert.equal(errors[0].extensions.code, code);
  }
});

test("mutations in one request run one after the other", async () => {
  const { ask } = openShop();
  const { data } = await ask(`mutation {
    first: placeOrder(input: { area: INSIDE_DHAKA, items: [{ bookId: "ferry", quantity: 3 }] }) { __typename }
    second: placeOrder(input: { area: INSIDE_DHAKA, items: [{ bookId: "ferry" }] }) { __typename }
  }`, {}, { as: "nusrat" });

  assert.deepEqual(data, { first: { __typename: "Order" }, second: { __typename: "OutOfStock" } });
});

test("a review needs a key and 1 to 5 stars, and appears at once", async () => {
  const { ask } = openShop();
  const query = "mutation ($input: AddReviewInput!) { addReview(input: $input) { stars reviewer { name } book { rating reviews(first: 1) { text } } } }";
  const input = { bookId: "ferry", stars: 3, text: " Read it on a boat. " };

  assert.equal((await ask(query, { input })).errors[0].extensions.code, "UNAUTHENTICATED");
  assert.equal((await ask(query, { input: { ...input, stars: 6 } }, { as: "tanvir" })).errors[0].extensions.code, "BAD_USER_INPUT");

  const { data } = await ask(query, { input }, { as: "tanvir" });
  assert.deepEqual(data.addReview, {
    stars: 3,
    reviewer: { name: "Tanvir Alam" },
    book: { rating: 4, reviews: [{ text: "Read it on a boat." }] },
  });
});

test("two reviews in one request: the second answer knows both", async () => {
  const { ask } = openShop();
  const review = (stars) => `addReview(input: { bookId: "letters", stars: ${stars}, text: "Good." }) { book { rating reviews { stars } } }`;
  const { data } = await ask(`mutation { first: ${review(5)} second: ${review(2)} }`, {}, { as: "nusrat" });

  assert.deepEqual(data.first.book, { rating: 5, reviews: [{ stars: 5 }] });
  assert.deepEqual(data.second.book, { rating: 3.5, reviews: [{ stars: 2 }, { stars: 5 }] });
});

test("orders are private, on every way through the graph", async () => {
  const { ask } = openShop();
  await ask(ORDER, order({ bookId: "letters" }), { as: "nusrat" });
  const THROUGH_REVIEWS = '{ book(id: "ferry") { title reviews { reviewer { id orders { totalCount } } } } }';

  // Tanvir sees his own orders, but not those of Nusrat. The rest of the answer still arrives.
  const { data, errors } = await ask(THROUGH_REVIEWS, {}, { as: "tanvir" });
  assert.equal(data.book.title, "The Ferry to Barishal");
  assert.deepEqual(data.book.reviews.map(({ reviewer }) => reviewer), [
    { id: "tanvir", orders: { totalCount: 0 } },
    { id: "nusrat", orders: null },
  ]);
  assert.deepEqual(errors.map(({ path, extensions }) => [path.join("."), extensions.code]), [["book.reviews.1.reviewer.orders", "FORBIDDEN"]]);

  assert.equal((await ask(THROUGH_REVIEWS, {}, { as: "rafi" })).data.book.reviews[1].reviewer.orders.totalCount, 1);
});

test("only staff see all orders and the buying price", async () => {
  const { ask } = openShop();
  const query = '{ orders { totalCount } book(id: "ferry") { ... on PrintedBook { buyingPrice } } }';
  const codes = async (as) => (await ask(query, {}, { as })).errors?.map(({ extensions }) => extensions.code);

  assert.deepEqual(await codes(), ["UNAUTHENTICATED", "UNAUTHENTICATED"]);
  assert.deepEqual(await codes("nusrat"), ["FORBIDDEN", "FORBIDDEN"]);
  assert.deepEqual((await ask(query, {}, { as: "rafi" })).data, { orders: { totalCount: 0 }, book: { buyingPrice: 290 } });
});

test("a wrong key is refused, and no key means a visitor", async () => {
  const { ask, send } = openShop();
  assert.deepEqual((await ask("{ me { name } }")).data, { me: null });
  assert.deepEqual((await ask("{ me { name } }", {}, { as: "nusrat" })).data, { me: { name: "Nusrat Jahan" } });

  const refused = await send({ query: "{ me { name } }" }, { Authorization: "Bearer wrong" });
  assert.equal(refused.status, 401);
});

test("staff move an order step by step, and cancelling returns the books", async () => {
  const shop = openShop();
  await shop.ask(ORDER, order({ bookId: "ferry", quantity: 2 }), { as: "nusrat" });
  const change = (status, as = "rafi") => shop.ask("mutation ($status: OrderStatus!) { changeOrderStatus(id: 1001, status: $status) { status } }", { status }, { as });

  assert.equal((await change("PACKED", "nusrat")).errors[0].extensions.code, "FORBIDDEN");
  assert.equal((await change("DELIVERED")).errors[0].message, "An order can't go from PENDING to DELIVERED.");
  assert.equal((await change("PACKED")).data.changeOrderStatus.status, "PACKED");
  assert.equal((await change("CANCELLED")).data.changeOrderStatus.status, "CANCELLED");
  assert.equal(await stockOf(shop, "ferry"), 3);
});

test("a new order doesn't move the next page, and neither does one that leaves the list", async () => {
  const { ask } = openShop();
  const buy = () => ask(ORDER, order({ bookId: "river" }), { as: "nusrat" });
  const page = async (after) => {
    const { data } = await ask("query ($after: String) { orders(status: PENDING, first: 2, after: $after) { edges { cursor node { id } } } }", { after }, { as: "rafi" });
    return data.orders.edges;
  };
  for (let i = 0; i < 4; i++) await buy();

  const first = await page(null);
  assert.deepEqual(first.map(({ node }) => node.id), ["1004", "1003"]);

  await buy();
  await ask("mutation { changeOrderStatus(id: 1003, status: PACKED) { id } }", {}, { as: "rafi" });
  assert.deepEqual((await page(first.at(-1).cursor)).map(({ node }) => node.id), ["1002", "1001"]);
});
