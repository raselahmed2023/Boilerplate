// Opens the database: a PostgreSQL inside Node.js, or a real server.
import { existsSync } from "node:fs";

import { PGlite, type Transaction } from "@electric-sql/pglite";
import pg from "pg";

// Something that can run SQL: the database itself, or one transaction.
export interface Queryable {
  // Runs one statement. Values are sent separately and fill in $1, $2 and so on.
  query<Row = Record<string, unknown>>(sql: string, values?: unknown[]): Promise<Row[]>;
  // Runs a whole SQL file.
  run(sql: string): Promise<void>;
}

export interface Database extends Queryable {
  // Keeps all changes that `work` makes, or none of them if it throws an error.
  transaction<Result>(work: (tx: Queryable) => Promise<Result>): Promise<Result>;
  // Lends one connection to `work`, for statements that must follow each other.
  session<Result>(work: (connection: Queryable) => Promise<Result>): Promise<Result>;
  close(): Promise<void>;
}

// "Today" must be today at the library's desk, wherever the server is.
const TIME_ZONE = "Asia/Dhaka";

// PostgreSQL's numbers for its types. A date stays text, because a Date object also has a time.
const DATE = 1082;
const BIGINT = 20;
const parsers = { [DATE]: (text: string) => text, [BIGINT]: Number };

// "postgres://..." connects to a server. Anything else is a folder for the PostgreSQL inside Node.js.
export async function openDatabase(url = getDatabaseUrl()): Promise<Database> {
  return /^postgres(ql)?:/.test(url) ? openServer(url) : openEmbedded(url);
}

function getDatabaseUrl(): string {
  if (existsSync(".env")) process.loadEnvFile();
  return process.env["DATABASE_URL"] ?? "./data";
}

// Keeps up to 10 connections open and lends one to each query.
function openServer(url: string): Database {
  const pool = new pg.Pool({ connectionString: url, max: 10, options: `-c TimeZone=${TIME_ZONE}` });
  for (const [type, parse] of Object.entries(parsers)) pg.types.setTypeParser(Number(type), parse);
  // Without this, a connection that breaks while nobody uses it would stop the program.
  pool.on("error", (error) => console.error("Lost a database connection:", error.message));

  const wrap = (connection: pg.Pool | pg.PoolClient): Queryable => ({
    query: async (sql, values) => (await connection.query(sql, values)).rows,
    run: async (sql) => void (await connection.query(sql)),
  });

  const session: Database["session"] = async (work) => {
    const client = await pool.connect();
    try {
      return await work(wrap(client));
    } finally {
      client.release();
    }
  };

  return {
    ...wrap(pool),
    session,
    transaction: (work) =>
      session(async (tx) => {
        await tx.run("BEGIN");
        try {
          const result = await work(tx);
          await tx.run("COMMIT");
          return result;
        } catch (error) {
          await tx.run("ROLLBACK");
          throw error;
        }
      }),
    close: () => pool.end(),
  };
}

// Has one connection only, so there is nothing to lend.
async function openEmbedded(folder: string): Promise<Database> {
  const embedded = await PGlite.create(folder, { parsers });
  await embedded.exec(`SET TIME ZONE '${TIME_ZONE}'`);

  const wrap = (connection: PGlite | Transaction): Queryable => ({
    query: async <Row>(sql: string, values?: unknown[]) => (await connection.query<Row>(sql, values)).rows,
    run: async (sql) => void (await connection.exec(sql)),
  });

  return {
    ...wrap(embedded),
    session: (work) => work(wrap(embedded)),
    transaction: (work) => embedded.transaction((tx) => work(wrap(tx))),
    close: () => embedded.close(),
  };
}
