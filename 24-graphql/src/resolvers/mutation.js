// Everything that changes data.
import { requireStaff, requireViewer } from "../auth.js";

export const Mutation = {
  async addReview(parent, { input }, { viewer, catalog, load }) {
    const { id } = requireViewer(viewer);
    const review = await catalog.addReview({ ...input, personId: id });
    load.reviewsOfBook.clear(input.bookId); // It may remember the list without the new review.
    return review;
  },

  async placeOrder(parent, { input }, { viewer, orders }) {
    const { id } = requireViewer(viewer);
    const { order, missing } = await orders.place({ ...input, customerId: id });

    if (missing) {
      return { __typename: "OutOfStock", message: `Only ${missing.stock} of "${missing.title}" left.`, book: missing };
    }
    return { __typename: "Order", ...order };
  },

  changeOrderStatus(parent, { id, status }, { viewer, orders }) {
    requireStaff(viewer);
    return orders.changeStatus(id, status);
  },
};
