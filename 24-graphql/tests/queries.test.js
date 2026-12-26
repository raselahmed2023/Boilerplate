import assert from "node:assert/strict";
import { test } from "node:test";
import { openShop } from "./helpers.js";

test("the answer has exactly the shape of the query", async () => {
  const { ask } = openShop();
  const { data } = await ask(`{
    book(id: "letters") { title author { name } }
  }`);

  assert.deepEqual(data, { book: { title: "Letters from Sylhet", author: { name: "Farhana Kabir" } } });
});

test("aliases and fragments: two books in one query", async () => {
  const { ask } = openShop();
  const { data } = await ask(`
    query Compare($left: ID!, $right: ID!) {
      left: book(id: $left) { ...Card }
      right: book(id: $right) { ...Card }
    }
    fragment Card on Book { title price }
  `, { left: "ferry", right: "ferry-audio" });

  assert.deepEqual(data.left, { title: "The Ferry to Barishal", price: 450 });
  assert.deepEqual(data.right, { title: "The Ferry to Barishal (audio)", price: 300 });
});

test("fields that only one kind of book has", async () => {
  const { ask } = openShop();
  const { data } = await ask(`{
    search(text: "ferry") {
      __typename
      ... on Book { title }
      ... on PrintedBook { pages }
      ... on AudioBook { minutes }
    }
    authors: search(text: "mitali") { ... on Author { name } }
  }`);

  assert.deepEqual(data.search, [
    { __typename: "PrintedBook", title: "The Ferry to Barishal", pages: 312 },
    { __typename: "AudioBook", title: "The Ferry to Barishal (audio)", minutes: 540 },
  ]);
  assert.deepEqual(data.authors, [{ name: "Mitali Das" }]);
});

test("a missing book is null, and so is a rating without reviews", async () => {
  const { ask } = openShop();
  const { data, errors } = await ask('{ missing: book(id: "lamp") { title } letters: book(id: "letters") { rating reviews { stars } } }');

  assert.deepEqual(data, { missing: null, letters: { rating: null, reviews: [] } });
  assert.equal(errors, undefined);
});

test("the filter uses every condition", async () => {
  const { ask } = openShop();
  const titles = async (filter) => {
    const { data } = await ask("query ($filter: BookFilter) { books(filter: $filter) { edges { node { title } } } }", { filter });
    return data.books.edges.map(({ node }) => node.title);
  };

  assert.deepEqual(await titles({ genre: "CHILDREN" }), ["River Songs for Children", "The Clock at Kamalapur"]);
  assert.deepEqual(await titles({ genre: "CHILDREN", maxPrice: 200 }), ["River Songs for Children"]);
  assert.deepEqual(await titles({ titleContains: "FERRY", maxPrice: 400 }), ["The Ferry to Barishal (audio)"]);
  assert.equal((await titles({ genre: null })).length, 7);
  assert.equal((await titles(undefined)).length, 7);
});

test("mistakes in a query are found before any resolver runs", async () => {
  const { ask, lookups } = openShop();
  const mistakes = [
    ["{ book(id: 1) { titel } }", {}, /Cannot query field "titel" on type "Book"/],
    ["{ book { title } }", {}, /"ID!" is required/],
    ["{ authors { name }", {}, /Syntax Error/],
    ["query ($filter: BookFilter) { books(filter: $filter) { totalCount } }", { filter: { genre: "POEMS" } }, /does not exist in "Genre" enum/],
  ];
  for (const [query, variables, message] of mistakes) {
    const answer = await ask(query, variables);
    assert.equal(answer.status, 400);
    assert.equal(answer.data, undefined);
    assert.match(answer.errors[0].message, message);
  }
  assert.deepEqual(lookups, []);
});

test("pages: following the cursors gives every book once", async () => {
  const { ask } = openShop();
  const query = `query ($after: String) {
    books(first: 3, after: $after) { totalCount edges { node { id } } pageInfo { hasNextPage hasPreviousPage endCursor } }
  }`;
  const ids = [];
  const flags = [];
  let after = null;
  do {
    const { data: { books } } = await ask(query, { after });
    assert.equal(books.totalCount, 7);
    ids.push(...books.edges.map(({ node }) => node.id));
    flags.push([books.pageInfo.hasPreviousPage, books.pageInfo.hasNextPage]);
    after = books.pageInfo.hasNextPage ? books.pageInfo.endCursor : null;
  } while (after);

  assert.deepEqual(ids, ["kitchen", "letters", "numbers", "river", "clock", "ferry", "ferry-audio"]);
  assert.deepEqual(flags, [[false, true], [true, true], [true, false]]);
});

test("a page can't be empty or huge, and a cursor has to be real", async () => {
  const { ask } = openShop();
  for (const page of ["first: 0", "first: 51", 'first: 3, after: "nonsense"']) {
    const { data, errors } = await ask(`{ books(${page}) { totalCount } }`);
    assert.equal(data, null); // `books` may not be null, so the whole answer is.
    assert.equal(errors[0].extensions.code, "BAD_USER_INPUT");
  }
});
