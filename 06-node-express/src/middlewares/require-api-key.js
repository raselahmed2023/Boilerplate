// Lets only staff through, by checking a secret key.
import { createHash, timingSafeEqual } from "node:crypto";
import { AppError } from "../utils/app-error.js";

const hash = (text) => createHash("sha256").update(text).digest();

export function requireApiKey(apiKey) {
  const expected = hash(`Bearer ${apiKey}`);

  return (req, res, next) => {
    // This comparison takes the same time however much of the key is right.
    if (!timingSafeEqual(hash(req.get("Authorization") ?? ""), expected)) {
      res.set("WWW-Authenticate", "Bearer");
      throw new AppError(401, "unauthorized", "Send a valid API key.");
    }
    next();
  };
}
