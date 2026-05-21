import path from 'node:path';
import dotenv from 'dotenv';
import { Pool } from 'pg';

// .env fica em src/.env (conforme especificação do projeto)
dotenv.config({ path: path.resolve(__dirname, '../.env') });

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not defined in the environment variables');
}

// Postgres local não usa SSL; ambientes gerenciados (Supabase, Neon, etc.) sim.
const isLocalDb = /localhost|127\.0\.0\.1/.test(process.env.DATABASE_URL);

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: isLocalDb ? false : { rejectUnauthorized: false },
});
