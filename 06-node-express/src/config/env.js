// Reads the settings and checks them, so that a mistake shows up at the start.
import { config } from "dotenv";

// Reads .env if there is one. Real environment variables always win.
config({ quiet: true });

export function readConfig(env = process.env) {
  const problems = [];

  const port = Number(env.PORT || 4000);
  if (!Number.isInteger(port) || port < 0 || port > 65535) problems.push("PORT must be a number from 0 to 65535.");
  if (!env.API_KEY || env.API_KEY.length < 16) problems.push("API_KEY must have at least 16 characters.");
  if (!env.ALLOWED_ORIGIN) problems.push("ALLOWED_ORIGIN is missing.");

  if (problems.length > 0) {
    throw new Error(`Check your .env file:\n- ${problems.join("\n- ")}`);
  }
  return { port, apiKey: env.API_KEY, allowedOrigin: env.ALLOWED_ORIGIN };
}
