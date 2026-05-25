import { Pool, PoolConfig } from 'pg';
import dotenv from 'dotenv';
import path from 'path';
import { pool as testPool, query as testQuery } from '../database/connection';

dotenv.config({ path: path.resolve(__dirname, '../../.env'), quiet: true });
dotenv.config({ path: path.resolve(__dirname, '../.env'), quiet: true });

const databaseUrl = process.env.DATABASE_URL;
const isLocalDatabaseUrl =
  databaseUrl?.includes('localhost') || databaseUrl?.includes('127.0.0.1');

const poolConfig: PoolConfig = databaseUrl
  ? {
      connectionString: databaseUrl,
      ssl: isLocalDatabaseUrl ? false : { rejectUnauthorized: false },
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 5000,
    }
  : {
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432', 10),
      database: process.env.DB_NAME || 'bookstore',
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    };

export const pool = (process.env.NODE_ENV === 'test' ? testPool : new Pool(poolConfig)) as unknown as Pool;

export const databaseConfigSummary = databaseUrl
  ? 'DATABASE_URL'
  : `${poolConfig.host}:${poolConfig.port}/${poolConfig.database} usuario=${poolConfig.user}`;

export const query = (text: string, params?: unknown[]) => pool.query(text, params);

export const closePool = async () => {
  await pool.end();
};
