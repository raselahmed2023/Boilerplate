// Opens the database: a PostgreSQL inside Node.js, or a real server. See 14-postgresql for the details.
import { PGlite, type Transaction } from "@electric-sql/pglite";
import pg from "pg";

import { log } from "../shared/log.ts";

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
  close(): Promise<void>;
}

// count(*) is a bigint, which arrives as text unless we convert it.
const BIGINT = 20;

export async function openDatabase(url: string): Promise<Database> {
  return /^postgres(ql)?:/.test(url) ? openServer(url) : openEmbedded(url);
}

function openServer(url: string): Database {
  const pool = new pg.Pool({ connectionString: url, max: 10 });
  pg.types.setTypeParser(BIGINT, Number);
  // Without this, a connection that breaks while nobody uses it would stop the program.
  pool.on("error", (error) => log("database_connection_lost", { message: error.message }));

  const wrap = (connection: pg.Pool | pg.PoolClient): Queryable => ({
    query: async (sql, values) => (await connection.query(sql, values)).rows,
    run: async (sql) => void (await connection.query(sql)),
  });

  return {
    ...wrap(pool),
    transaction: async (work) => {
      const client = await pool.connect();
      const tx = wrap(client);
      try {
        await tx.run("BEGIN");
        const result = await work(tx);
        await tx.run("COMMIT");
        return result;
      } catch (error) {
        await tx.run("ROLLBACK");
        throw error;
      } finally {
        client.release();
      }
    },
    close: () => pool.end(),
  };
}

async function openEmbedded(folder: string): Promise<Database> {
  const embedded = await PGlite.create(folder, { parsers: { [BIGINT]: Number } });

  const wrap = (connection: PGlite | Transaction): Queryable => ({
    query: async <Row>(sql: string, values?: unknown[]) => (await connection.query<Row>(sql, values)).rows,
    run: async (sql) => void (await connection.exec(sql)),
  });

  return {
    ...wrap(embedded),
    transaction: (work) => embedded.transaction((tx) => work(wrap(tx))),
    close: () => embedded.close(),
  };
}

// PostgreSQL gives every kind of error its own code.
const hasCode = (error: unknown, code: string) => error instanceof Error && "code" in error && error.code === code;
export const isDuplicate = (error: unknown) => hasCode(error, "23505");
export const isMissingReference = (error: unknown) => hasCode(error, "23503");
