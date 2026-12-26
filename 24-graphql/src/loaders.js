// Collects the ids that many resolvers ask for, and looks them all up at once.
import DataLoader from "dataloader";

// DataLoader needs one result for each id, in the same order. A lookup promises neither.
const one = (find) => new DataLoader(async (ids) => {
  const found = new Map((await find(ids)).map((item) => [item.id, item]));
  return ids.map((id) => found.get(id) ?? null);
});

const many = (key, find) => new DataLoader(async (ids) => {
  const groups = Map.groupBy(await find(ids), (item) => item[key]);
  return ids.map((id) => groups.get(id) ?? []);
});

// A loader remembers what it has loaded, so every request gets its own set.
export const createLoaders = (catalog) => ({
  author: one((ids) => catalog.findAuthors(ids)),
  book: one((ids) => catalog.findBooks(ids)),
  booksByAuthor: many("authorId", (ids) => catalog.findBooksByAuthors(ids)),
  reviewsOfBook: many("bookId", (ids) => catalog.findReviews(ids)),
});
