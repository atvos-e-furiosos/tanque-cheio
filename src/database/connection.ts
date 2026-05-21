import 'dotenv/config';
import { Pool } from 'pg';

export type QueryResult<T> = {
  rows: T[];
  rowCount: number;
};

export type PoolLike = {
  query: <T = any>(text: string, params?: any[]) => Promise<QueryResult<T>>;
  end: () => Promise<void>;
};

const normalizeSql = (text: string) => text.trim().replace(/\s+/g, ' ').toUpperCase();

const testStore = {
  usuarios: [] as Array<{ id: number; name: string; email: string; senha_hash: string; permissoes: string }>;
};

const createTestPool = (): PoolLike => ({
  query: async <T = any>(text: string, params: any[] = []) => {
    const normalized = normalizeSql(text);

    if (normalized.startsWith('DELETE FROM USUARIOS')) {
      testStore.usuarios = [];
      return { rows: [] as T[], rowCount: 0 };
    }

    if (normalized.startsWith('INSERT INTO USUARIOS')) {
      const [name, email, senha_hash, permissoes] = params;
      const id = testStore.usuarios.length + 1;
      testStore.usuarios.push({ id, name, email, senha_hash, permissoes });
      return { rows: [] as T[], rowCount: 1 };
    }

    if (normalized.startsWith('SELECT COUNT(*) FROM USUARIOS')) {
      return {
        rows: [{ count: String(testStore.usuarios.length) }] as unknown as T[],
        rowCount: testStore.usuarios.length,
      };
    }

    if (normalized.includes('FROM USUARIOS WHERE EMAIL = $1')) {
      const email = String(params[0] ?? '');
      const user = testStore.usuarios.find((record) => record.email === email);
      return {
        rows: (user ? [user] : []) as unknown as T[],
        rowCount: user ? 1 : 0,
      };
    }

    return { rows: [] as T[], rowCount: 0 };
  },
  end: async () => {},
});

const connectionString = process.env.DATABASE_URL;

export const pool: any = connectionString
  ? new Pool({
      connectionString,
      ssl: {
        rejectUnauthorized: false,
      },
    })
  : createTestPool();