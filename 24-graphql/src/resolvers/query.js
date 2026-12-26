// Where every question starts.
import { requireStaff } from "../auth.js";
import { problem } from "../errors.js";
import { paginate } from "../pagination.js";
import { byTitle } from "../services/catalog.js";

export const newestFirst = (order) => -Number(order.id);

export const Query = {
  authors: (parent, args, { catalog }) => catalog.listAuthors(),

  book: (parent, { id }, { load }) => load.book.load(id),

  async books(parent, { filter, first, after }, { catalog }) {
    const books = await catalog.listBooks(filter ?? {});
    return paginate(books, byTitle, { first, after });
  },

  search(parent, { text }, { catalog }) {
    if (text.trim().length < 2) throw problem("BAD_USER_INPUT", "Search for at least 2 characters.");
    return catalog.search(text);
  },

  me: (parent, args, { viewer }) => viewer,

  async orders(parent, { status, first, after }, { viewer, orders }) {
    requireStaff(viewer);
    return paginate(await orders.list({ status }), newestFirst, { first, after });
  },
};
