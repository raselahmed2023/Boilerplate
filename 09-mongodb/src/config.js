// Reads the database's address from .env.
import dotenv from "dotenv";

dotenv.config({ quiet: true });

export function getDatabaseUri(env = process.env) {
  const uri = env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is missing. Copy .env.example to .env first.");
  }
  return uri;
}
