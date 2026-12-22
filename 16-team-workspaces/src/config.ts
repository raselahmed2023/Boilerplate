// The settings. Every one has a value that works on your own computer.
import { existsSync } from "node:fs";

// Real environment variables always win over the .env file.
if (existsSync(".env")) process.loadEnvFile();

export const config = {
  port: Number(process.env["PORT"] ?? 4000),
  databaseUrl: process.env["DATABASE_URL"] ?? "./data",
  websiteUrl: process.env["WEBSITE_URL"] ?? "http://localhost:3000",
};
