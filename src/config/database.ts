import { Pool, PoolConfig } from 'pg';
import dotenv from 'dotenv';
import path from 'path';

// arquivo que abre a conexao com o banco. quem precisa rodar query, importa daqui.

// Carrega .env tanto na raiz do repo quanto em src/.env. O segundo nao sobrescreve o primeiro.
dotenv.config({ path: path.resolve(__dirname, '../../.env'), quiet: true });
dotenv.config({ path: path.resolve(__dirname, '../.env'), quiet: true });

const databaseUrl = process.env.DATABASE_URL;
const isLocalDatabaseUrl =
  databaseUrl?.includes('localhost') || databaseUrl?.includes('127.0.0.1');

const poolConfig: PoolConfig = databaseUrl
  ? {
      // jeito supabase. a connection string ja vem com tudo dentro e o SSL precisa estar ligado.
      connectionString: databaseUrl,
      ssl: isLocalDatabaseUrl ? false : { rejectUnauthorized: false },
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 5000,
    }
  : {
      // jeito local, pra quando nao tem DATABASE_URL no .env. monta host/porta/user/senha na mao.
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      database: process.env.DB_NAME || 'bookstore',
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    };

// pool unico pra reaproveitar conexao em vez de abrir uma toda hora.
export const pool = new Pool(poolConfig);

export const databaseConfigSummary = databaseUrl
  ? 'DATABASE_URL'
  : `${poolConfig.host}:${poolConfig.port}/${poolConfig.database} usuario=${poolConfig.user}`;

// atalho pra nao escrever pool.query toda hora la no migrate.
export const query = (text: string, params?: unknown[]) => pool.query(text, params);

// usado no finally do migrate. sem isso o processo fica pendurado depois que termina.
export const closePool = async () => {
  await pool.end();
};
