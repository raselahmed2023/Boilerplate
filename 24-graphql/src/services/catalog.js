// The authors, books and reviews of the shop.
import { problem } from "../errors.js";

// Where a book stands in the list. The id keeps two books with the same title apart.
export const byTitle = ({ title, id }) => `${title}\n${id}`;

const contains = (text, part) => text.toLowerCase().includes(part.trim().toLowerCase());

// Each find method stands for one question to a database. It gets many ids at once and, like
// a database, gives back only what it finds. `onLookup` makes these questions visible.
export class Catalog {
  #authors;
  #books;
  #reviews;
  #onLookup;
  #onStockChange;

  constructor({ authors, books, reviews, onLookup = () => {}, onStockChange = () => {} }) {
    this.#authors = [...authors].sort((a, b) => (a.name < b.name ? -1 : 1));
    this.#books = books.map((book) => ({ ...book })).sort((a, b) => (byTitle(a) < byTitle(b) ? -1 : 1));
    this.#reviews = [...reviews];
    this.#onLookup = onLookup;
    this.#onStockChange = onStockChange;
  }

  async listAuthors() {
    this.#onLookup("all authors");
    return this.#authors;
  }

  async findAuthors(ids) {
    this.#onLookup("authors", ids);
    return this.#authors.filter(({ id }) => ids.includes(id));
  }

  async listBooks({ genre, maxPrice, titleContains = "" } = {}) {
    this.#onLookup("a list of books");
    return this.#books.filter((book) =>
      (genre == null || book.genre === genre) &&
      (maxPrice == null || book.price <= maxPrice) &&
      contains(book.title, titleContains ?? ""));
  }

  async findBooks(ids) {
    this.#onLookup("books", ids);
    return this.#books.filter(({ id }) => ids.includes(id));
  }

  async findBooksByAuthors(authorIds) {
    this.#onLookup("books by authors", authorIds);
    return this.#books.filter(({ authorId }) => authorIds.includes(authorId));
  }

  // Newest first
  async findReviews(bookIds) {
    this.#onLookup("reviews of books", bookIds);
    return this.#reviews.filter(({ bookId }) => bookIds.includes(bookId)).reverse();
  }

  async search(text) {
    this.#onLookup("a search");
    return [
      ...this.#books.filter(({ title }) => contains(title, text)),
      ...this.#authors.filter(({ name }) => contains(name, text)),
    ];
  }

  async addReview({ bookId, personId, stars, text }) {
    if (stars < 1 || stars > 5) throw problem("BAD_USER_INPUT", "Give 1 to 5 stars.");
    if (text.trim().length < 3 || text.length > 500) throw problem("BAD_USER_INPUT", "Write 3 to 500 characters.");
    this.#find(bookId);

    const review = { id: `review-${this.#reviews.length + 1}`, bookId, personId, stars, text: text.trim(), createdAt: new Date() };
    this.#reviews.push(review);
    return review;
  }

  // Takes every book or none of them. There is no await in here, so two orders can't both get the last copy.
  takeFromStock(items) {
    const lines = items.map(({ bookId, quantity }) => ({ book: this.#find(bookId), quantity }));
    const missing = lines.find(({ book, quantity }) => book.format === "print" && book.stock < quantity);
    if (missing) return { missing: missing.book };

    this.#changeStock(lines, -1);
    return { lines: lines.map(({ book, quantity }) => ({ bookId: book.id, quantity, unitPrice: book.price, format: book.format })) };
  }

  returnToStock(items) {
    this.#changeStock(items.map(({ bookId, quantity }) => ({ book: this.#find(bookId), quantity })), 1);
  }

  // Audio books never run out, so they have no stock.
  #changeStock(lines, direction) {
    for (const { book, quantity } of lines.filter(({ book }) => book.format === "print")) {
      book.stock += direction * quantity;
      this.#onStockChange(book.id);
    }
  }

  #find(bookId) {
    const book = this.#books.find(({ id }) => id === bookId);
    if (!book) throw problem("NOT_FOUND", `There is no book "${bookId}".`);
    return book;
  }
}
