/*
 * The website's MongoDB database. It holds three collections:
 *
 *   users     a name, the hash of a password and the learner's progress
 *   sessions  one document for each login; MongoDB deletes it when it ends
 *   attempts  recent logins and registrations, to slow down guessing
 */
import { attachDatabasePool } from "@vercel/functions";
import { MongoClient } from "mongodb";

const NAME = process.env.MONGODB_DATABASE || "boilerplate_tutorials";
let connection = null;

async function connect() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");
  const client = new MongoClient(uri, { maxPoolSize: 5, maxIdleTimeMS: 5000, serverSelectionTimeoutMS: 5000 });
  try {
    await client.connect();
  } catch (error) {
    await client.close(); // Otherwise it keeps trying in the background.
    throw error;
  }
  attachDatabasePool(client); // Closes idle connections before Vercel pauses the function.
  const db = client.db(NAME);
  await Promise.all([
    db.collection("users").createIndex({ key: 1 }, { unique: true }),
    db.collection("sessions").createIndex({ endsAt: 1 }, { expireAfterSeconds: 0 }),
    db.collection("sessions").createIndex({ userId: 1 }),
    db.collection("attempts").createIndex({ endsAt: 1 }, { expireAfterSeconds: 0 }),
  ]);
  return { client, users: db.collection("users"), sessions: db.collection("sessions"), attempts: db.collection("attempts") };
}

// One connection for all requests of this server. After a failure, the next request tries again.
export function database() {
  connection ??= connect().catch((error) => {
    connection = null;
    throw error;
  });
  return connection;
}

export async function disconnect() {
  const open = await connection;
  connection = null;
  await open?.client.close();
}
