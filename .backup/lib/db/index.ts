import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import * as schema from './schema';

let db: ReturnType<typeof drizzle> | null = null;

/**
 * Get or create the database instance
 */
export function getDb() {
  if (!db) {
    const dbPath = process.env.DATABASE_PATH || 'data/agentclinic.db';
    const sqlite = new Database(dbPath);
    db = drizzle(sqlite, { schema });
  }
  return db;
}

/**
 * Export schema for use in queries
 */
export { schema };
