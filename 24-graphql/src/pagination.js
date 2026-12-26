// Cuts one page out of a long list, in the form that most GraphQL clients know ("connection").
import { problem } from "./errors.js";

export const MAX_PAGE_SIZE = 50;

// A cursor is a bookmark: the position of an item, packed into a text.
const toCursor = (position) => Buffer.from(JSON.stringify(position)).toString("base64url");

function fromCursor(cursor) {
  try {
    return JSON.parse(Buffer.from(cursor, "base64url"));
  } catch {
    throw problem("BAD_USER_INPUT", "This cursor is not valid.");
  }
}

// The items must be sorted by `positionOf`, from small to large.
export function paginate(items, positionOf, { first, after }) {
  if (first < 1 || first > MAX_PAGE_SIZE) throw problem("BAD_USER_INPUT", `Ask for 1 to ${MAX_PAGE_SIZE} items.`);

  const last = after == null ? null : fromCursor(after);
  const rest = last === null ? items : items.filter((item) => positionOf(item) > last);
  const edges = rest.slice(0, first).map((node) => ({ node, cursor: toCursor(positionOf(node)) }));

  return {
    edges,
    totalCount: items.length,
    pageInfo: {
      hasNextPage: rest.length > edges.length,
      hasPreviousPage: rest.length < items.length,
      startCursor: edges.at(0)?.cursor,
      endCursor: edges.at(-1)?.cursor,
    },
  };
}
