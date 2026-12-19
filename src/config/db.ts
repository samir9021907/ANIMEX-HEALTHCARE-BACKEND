import pg from 'pg';
import { ENV } from './env.config';

const { Pool } = pg;

export const pool = new Pool({
  connectionString: ENV.DATABASE_URL || undefined,
  ssl: ENV.DATABASE_URL
    ? { rejectUnauthorized: false }
    : undefined,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 15000,
});

let dbConnected = false;

pool.on('error', (err) => {
  console.warn('⚠️ PostgreSQL idle pool client notice:', err.message);
});

export const isDatabaseConnected = (): boolean => dbConnected;

export const hasDatabaseConfig = (): boolean => Boolean(ENV.DATABASE_URL);

export const connectDatabase = async (retries = 2): Promise<boolean> => {
  if (!ENV.DATABASE_URL) {
    dbConnected = false;
    console.warn('⚠️ DATABASE_URL is not configured. Running on persistent local fallback store.');
    return false;
  }

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const client = await pool.connect();
      const res = await client.query('SELECT NOW() as current_time, current_database() as db_name');
      client.release();
      dbConnected = true;
      console.log(`✅ Connected to Neon Cloud PostgreSQL (${res.rows[0].db_name}) at ${res.rows[0].current_time}`);
      return true;
    } catch (error: any) {
      dbConnected = false;
      console.error(`⚠️ Neon PostgreSQL connection attempt ${attempt}/${retries} failed:`, error.message);
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, 1500));
      }
    }
  }

  console.warn('⚡ Fallback: Using persistent local fallback store (.data/local-db.json) for uninterrupted API serving.');
  return false;
};

export const query = async (text: string, params?: any[]) => {
  return pool.query(text, params);
};

export default pool;
