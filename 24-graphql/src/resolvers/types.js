// Fields that need more than a property with the same name.
import { GraphQLScalarType } from "graphql";
import { requireStaff, requireViewer } from "../auth.js";
import { problem } from "../errors.js";
import { MAX_PAGE_SIZE, paginate } from "../pagination.js";
import { newestFirst } from "./query.js";

const bookType = ({ format }) => (format === "audio" ? "AudioBook" : "PrintedBook");

const bookFields = {
  author: (book, args, { load }) => load.author.load(book.authorId),

  async reviews(book, { first }, { load }) {
    if (first < 1 || first > MAX_PAGE_SIZE) throw problem("BAD_USER_INPUT", `Ask for 1 to ${MAX_PAGE_SIZE} reviews.`);
    return (await load.reviewsOfBook.load(book.id)).slice(0, first);
  },

  async rating(book, args, { load }) {
    const reviews = await load.reviewsOfBook.load(book.id);
    if (reviews.length === 0) return null;
    const average = reviews.reduce((sum, { stars }) => sum + stars, 0) / reviews.length;
    return Math.round(average * 10) / 10;
  },
};

export const types = {
  Author: {
    books: (author, args, { load }) => load.booksByAuthor.load(author.id),
  },

  Book: { __resolveType: bookType },
  SearchResult: { __resolveType: (item) => (item.format ? bookType(item) : "Author") },
  AudioBook: bookFields,
  PrintedBook: {
    ...bookFields,
    isAvailable: (book) => book.stock > 0,
    buyingPrice(book, args, { viewer }) {
      requireStaff(viewer);
      return book.buyingPrice;
    },
  },

  Review: {
    book: (review, args, { load }) => load.book.load(review.bookId),
    reviewer: (review, args, { people }) => people.get(review.personId),
  },

  Person: {
    // Reviews lead to people as well, so the check belongs here and not only at `me`.
    async orders(person, page, { viewer, orders }) {
      if (requireViewer(viewer).id !== person.id) requireStaff(viewer);
      return paginate(await orders.list({ customerId: person.id }), newestFirst, page);
    },
  },

  Order: {
    customer: (order, args, { people }) => people.get(order.customerId),
  },
  OrderItem: {
    book: (item, args, { load }) => load.book.load(item.bookId),
  },

  DateTime: new GraphQLScalarType({
    name: "DateTime",
    coerceOutputValue: (date) => date.toISOString(),
  }),
};
