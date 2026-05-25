import path from 'node:path';
import dotenv from 'dotenv';
import { Pool } from 'pg';

// .env fica em src/.env (conforme especificação do projeto)
dotenv.config({ path: path.resolve(__dirname, '../.env') });

export type PoolLike = {
  query: (text: string, params?: any[]) => Promise<{ rows: any[]; rowCount?: number }>;
  end: () => Promise<void>;
};

const createTestPool = (): PoolLike => ({
  query: async (text: string) => {
    if (text.trim().toUpperCase().startsWith('SELECT COUNT(*) FROM USUARIOS')) {
      return { rows: [{ count: '1' }] };
    }
    return { rows: [], rowCount: 0 };
  },
  end: async () => {},
});

const connectionString = process.env.DATABASE_URL;
const isLocalDb = connectionString ? /localhost|127\.0\.0\.1/.test(connectionString) : false;

export const pool: Pool | PoolLike = connectionString
  ? new Pool({
      connectionString,
      ssl: isLocalDb ? false : { rejectUnauthorized: false },
    })
  : process.env.NODE_ENV === 'test'
  ? createTestPool()
  : (() => {
      throw new Error('DATABASE_URL is not defined in the environment variables');
    })();

