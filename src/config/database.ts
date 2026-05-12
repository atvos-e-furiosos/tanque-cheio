import { Pool, PoolConfig } from 'pg';
import dotenv from 'dotenv';
import path from 'path';

// Carrega o .env que fica em src/.env, independente do cwd onde o script roda
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const poolConfig: PoolConfig = process.env.DATABASE_URL
  ? {
      // Modo Supabase (pooler) — usa connection string + SSL
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 5000,
    }
  : {
      // Fallback local — host/port/db/user/pass
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      database: process.env.DB_NAME || 'bookstore',
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    };

export const pool = new Pool(poolConfig);

export const query = (text: string, params?: unknown[]) => pool.query(text, params);

export const closePool = async () => {
  await pool.end();
};
