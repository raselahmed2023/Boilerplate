// Answers that go on: the client gets a new one for each event.
import { problem } from "../errors.js";
import { createLoaders } from "../loaders.js";

export const Subscription = {
  stockChanged: {
    // Runs once and gives back the stream of events for this book.
    async subscribe(parent, { bookId }, { load, pubSub }) {
      const book = await load.book.load(bookId);
      if (book?.format !== "print") throw problem("NOT_FOUND", `There is no printed book "${bookId}".`);
      return pubSub.subscribe("stockChanged", bookId);
    },

    // Runs for each event. New loaders, because the old ones remember the old stock.
    resolve(bookId, args, context) {
      context.load = createLoaders(context.catalog);
      return context.load.book.load(bookId);
    },
  },
};
