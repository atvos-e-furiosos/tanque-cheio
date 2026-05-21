import 'dotenv/config';
import { Pool } from 'pg';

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

export const pool: Pool | PoolLike = connectionString
  ? new Pool({
      connectionString,
      ssl: {
        rejectUnauthorized: false,
      },
    })
  : process.env.NODE_ENV === 'test'
  ? createTestPool()
  : (() => {
      throw new Error('DATABASE_URL is not defined in the enviroment variables');
    })();