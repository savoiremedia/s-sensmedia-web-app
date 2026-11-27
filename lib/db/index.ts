import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("Missing DATABASE_URL environment variable");
}

/**
 * `prepare: false` is required for the Supabase pooler (session mode) —
 * prepared statements are not supported there.
 * `max: 1` keeps connections per serverless instance bounded.
 */
const client = postgres(connectionString, { prepare: false, max: 1 });

// Drizzle v1: pass the client as config (`drizzle({ client, relations })`).
// Relations are added here when the CRUD milestone needs `db.query`.
export const db = drizzle({ client });

export type Database = typeof db;
