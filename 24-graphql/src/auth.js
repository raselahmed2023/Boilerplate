// Finds out who is asking, and decides what this person may do.
import { createHash, timingSafeEqual } from "node:crypto";
import { GraphQLError } from "graphql";
import { problem } from "./errors.js";

const hash = (text) => createHash("sha256").update(text).digest();

// Without a key you are a visitor. A wrong key is a mistake, so the whole request is refused.
export function findViewer(header, people, keys) {
  if (!header) return null;

  // This comparison takes the same time however much of the key is right.
  const viewer = people.find(({ id }) => keys[id] && timingSafeEqual(hash(header), hash(`Bearer ${keys[id]}`)));
  if (viewer) return viewer;
  throw new GraphQLError("This key is not valid.", { extensions: { code: "UNAUTHENTICATED", http: { status: 401 } } });
}

export function requireViewer(viewer) {
  if (!viewer) throw problem("UNAUTHENTICATED", "Send your key to do this.");
  return viewer;
}

export function requireStaff(viewer) {
  if (requireViewer(viewer).role !== "staff") throw problem("FORBIDDEN", "Only staff can do this.");
}
