// Reads the settings and checks them, so that a mistake shows up at the start.
import { existsSync } from "node:fs";

import { z } from "zod";

const settings = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().min(0).max(65535).default(4000),
  DATABASE_URL: z.string().min(1).default("./data"),
  JWT_SECRET: z.string("is missing. Run: npm run setup").min(32, "needs at least 32 characters"),
  ALLOWED_ORIGIN: z.url().default("http://localhost:3000"),
  TRUSTED_PROXIES: z.coerce.number().int().min(0).default(0),
});

export interface Config {
  isProduction: boolean;
  port: number;
  databaseUrl: string;
  jwtSecret: string;
  allowedOrigin: string;
  trustedProxies: number;
}

// Real environment variables always win over the .env file.
export function loadEnvFile(): void {
  if (existsSync(".env")) process.loadEnvFile();
}

export function readConfig(env: NodeJS.ProcessEnv = process.env): Config {
  const result = settings.safeParse(env);
  if (!result.success) {
    const problems = result.error.issues.map((issue) => `- ${issue.path.join(".")} ${issue.message}`);
    throw new Error(`Check your settings in .env:\n${problems.join("\n")}`);
  }
  const values = result.data;
  return {
    isProduction: values.NODE_ENV === "production",
    port: values.PORT,
    databaseUrl: values.DATABASE_URL,
    jwtSecret: values.JWT_SECRET,
    allowedOrigin: values.ALLOWED_ORIGIN,
    trustedProxies: values.TRUSTED_PROXIES,
  };
}
