// Reads the settings and checks them, so that a mistake shows up at the start.
import { config } from "dotenv";

// Reads .env if there is one. Real environment variables always win.
config({ quiet: true });

export function readConfig(env = process.env) {
  const problems = [];

  const port = Number(env.PORT || 4000);
  if (!Number.isInteger(port) || port < 0 || port > 65535) problems.push("PORT must be a number from 0 to 65535.");
  for (const name of ["CUSTOMER_KEY", "STAFF_KEY"]) {
    if (!env[name] || env[name].length < 16) problems.push(`${name} must have at least 16 characters.`);
    // Everybody can read the example values on GitHub.
    else if (env.NODE_ENV === "production" && env[name].includes("change-this")) problems.push(`${name} still has the value from .env.example.`);
  }
  if (env.CUSTOMER_KEY && env.CUSTOMER_KEY === env.STAFF_KEY) problems.push("CUSTOMER_KEY and STAFF_KEY must be different.");
  if (!env.ALLOWED_ORIGIN) problems.push("ALLOWED_ORIGIN is missing.");

  if (problems.length > 0) {
    throw new Error(`Check your .env file:\n- ${problems.join("\n- ")}`);
  }
  return {
    port,
    keys: { nusrat: env.CUSTOMER_KEY, rafi: env.STAFF_KEY },
    allowedOrigin: env.ALLOWED_ORIGIN,
    production: env.NODE_ENV === "production",
  };
}
