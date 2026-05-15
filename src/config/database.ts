import { Pool, PoolConfig } from 'pg';
import dotenv from 'dotenv';
import path from 'path';

// arquivo que abre a conexao com o banco. quem precisa rodar query, importa daqui.

// pega o .env la em src/.env independente de onde o script foi chamado. assim nao depende do cwd.
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const poolConfig: PoolConfig = process.env.DATABASE_URL
  ? {
      // jeito supabase. a connection string ja vem com tudo dentro e o SSL precisa estar ligado.
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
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

// atalho pra nao escrever pool.query toda hora la no migrate.
export const query = (text: string, params?: unknown[]) => pool.query(text, params);

// usado no finally do migrate. sem isso o processo fica pendurado depois que termina.
export const closePool = async () => {
  await pool.end();
};
