// npm run setup: writes .env with secrets of its own, creates the tables, the first admin and some doctors.
// npm run migrate: only creates or updates the tables. Use this one on a real server.
import { randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

import { loadEnvFile, readConfig } from "./config.ts";
import { openDatabase, type Database } from "./db/database.ts";
import { migrate } from "./db/migrate.ts";
import { createPasswords } from "./features/auth/passwords.ts";
import * as doctors from "./features/doctors/doctors.repository.ts";
import * as users from "./features/users/users.repository.ts";

const DOCTORS = [
  { name: "Dr. Farzana Haque", specialty: "Child health", room: "101" },
  { name: "Dr. Imran Chowdhury", specialty: "Heart", room: "203" },
  { name: "Dr. Shirin Sultana", specialty: "Skin", room: "105" },
];

function writeEnvFile(): void {
  if (existsSync(".env")) return;
  const secret = () => randomBytes(24).toString("base64url");
  const text = readFileSync(".env.example", "utf8")
    .replace(/^#.*npm run setup.*\r?\n/m, "")
    .replace(/^JWT_SECRET=.*$/m, `JWT_SECRET=${secret()}${secret()}`)
    .replace(/^ADMIN_PASSWORD=.*$/m, `ADMIN_PASSWORD=${secret()}`);
  writeFileSync(".env", text, { mode: 0o600 });
  console.log("Created .env with new secrets.");
}

async function addSampleData(db: Database): Promise<void> {
  const { ADMIN_EMAIL: email, ADMIN_PASSWORD: password } = process.env;
  if (!email || !password) throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD are missing in .env.");

  const passwordHash = await createPasswords().hash(password);
  const admin = await users.add(db, { name: "Clinic Admin", email: email.toLowerCase(), passwordHash, role: "admin" });
  if (admin) for (const doctor of DOCTORS) await doctors.add(db, doctor);
  console.log(`\nLog in as the admin with\n  ${email}\n  the ADMIN_PASSWORD in your .env file\n\nNext: npm start`);
}

const onlyTables = process.argv.includes("--only-tables");
if (!onlyTables) writeEnvFile();
loadEnvFile();

const db = await openDatabase(readConfig().databaseUrl);
try {
  const applied = await migrate(db);
  console.log(applied.length > 0 ? `Applied: ${applied.join(", ")}` : "The tables are up to date.");
  if (!onlyTables) await addSampleData(db);
} finally {
  await db.close();
}
