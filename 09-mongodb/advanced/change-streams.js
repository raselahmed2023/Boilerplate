// Tells the shop at once when a product is sold out.
import { Product } from "../src/models/product.js";

const soldOut = [{ $match: { operationType: "update", "updateDescription.updatedFields.stock": 0 } }];

// Pass the last saved token to continue where the program stopped.
export function watchSoldOut(notify, token) {
  const stream = Product.watch(soldOut, {
    fullDocument: "updateLookup",
    ...(token && { resumeAfter: token }),
  });
  stream.on("change", (change) => notify(change.fullDocument, change._id));
  return stream;
}
