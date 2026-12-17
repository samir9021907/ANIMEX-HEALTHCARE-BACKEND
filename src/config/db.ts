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
  connectionTimeoutMillis: 8000,
});

let dbConnected = false;

pool.on('error', (err) => {
  console.error('❌ PostgreSQL Client Error:', err.message);
  dbConnected = false;
});

export const isDatabaseConnected = (): boolean => dbConnected;

export const connectDatabase = async (): Promise<boolean> => {
  if (!ENV.DATABASE_URL) {
    dbConnected = false;
    console.warn('⚠️ DATABASE_URL is not configured. Running on persistent local fallback store.');
    return false;
  }

  try {
    const client = await pool.connect();
    const res = await client.query('SELECT NOW() as current_time, current_database() as db_name');
    client.release();
    dbConnected = true;
    console.log(`✅ Connected to Neon Cloud PostgreSQL (${res.rows[0].db_name}) at ${res.rows[0].current_time}`);
    return true;
  } catch (error: any) {
    dbConnected = false;
    console.error('⚠️ Neon PostgreSQL connection failed:', error.message);
    console.warn('⚡ Fallback: Using persistent local fallback store (.data/local-db.json) for uninterrupted API serving.');
    return false;
  }
};

export const query = async (text: string, params?: any[]) => {
  return pool.query(text, params);
};

export default pool;
