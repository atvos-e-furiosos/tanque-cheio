import path from 'node:path';
import dotenv from 'dotenv';
import { Pool, types } from 'pg';

// pg interpreta TIMESTAMP (sem timezone) como hora local por padrão.
// Forçar leitura como UTC para que toLocaleTimeString(..., {timeZone}) funcione corretamente.
types.setTypeParser(1114, (val: string) => new Date(val + 'Z'));

dotenv.config({ path: path.resolve(process.cwd(), '.env') });
dotenv.config({ path: path.resolve(process.cwd(), '..', '.env') });

export type QueryResult<T> = {
  rows: T[];
  rowCount: number;
};

export type PoolLike = {
  query: <T = any>(text: string, params?: any[]) => Promise<QueryResult<T>>;
  connect: () => Promise<{
    query: <T = any>(text: string, params?: any[]) => Promise<QueryResult<T>>;
    release: () => void;
  }>;
  end: () => Promise<void>;
  ended: boolean;
};

function buildDatabaseUrlFromParts(): string | undefined {
  const user = process.env.SUPABASE_DB_USER;
  const password = process.env.SUPABASE_DB_PASSWORD;
  const host = process.env.SUPABASE_DB_HOST;
  const port = process.env.SUPABASE_DB_PORT ?? '6543';
  const database = process.env.SUPABASE_DB_NAME ?? 'postgres';

  if (!user || !password || !host) {
    return undefined;
  }

  return `postgresql://${user}:${encodeURIComponent(password)}@${host}:${port}/${database}`;
}

function normalizeDatabaseUrl(databaseUrl?: string): string | undefined {
  if (!databaseUrl) {
    return undefined;
  }

  const encodedSupabaseSeparator = databaseUrl.match(/%40(aws-[^/]+\.supabase\.com:\d+\/.+)$/);
  if (encodedSupabaseSeparator) {
    databaseUrl = databaseUrl.replace(/%40(aws-[^/]+\.supabase\.com:\d+\/.+)$/, '@$1');
  }

  try {
    new URL(databaseUrl);
    return databaseUrl;
  } catch {
    const protocolMatch = databaseUrl.match(/^(postgres(?:ql)?:\/\/)(.+)$/);
    if (!protocolMatch) {
      return databaseUrl;
    }

    const [, protocol, rest] = protocolMatch;
    const hostSeparator = rest.lastIndexOf('@');
    if (hostSeparator === -1) {
      return databaseUrl;
    }

    const auth = rest.slice(0, hostSeparator);
    const host = rest.slice(hostSeparator + 1);
    const passwordSeparator = auth.indexOf(':');
    if (passwordSeparator === -1) {
      return databaseUrl;
    }

    const user = auth.slice(0, passwordSeparator);
    const password = auth.slice(passwordSeparator + 1);
    return `${protocol}${user}:${encodeURIComponent(password)}@${host}`;
  }
}

const connectionString = normalizeDatabaseUrl(buildDatabaseUrlFromParts() ?? process.env.DATABASE_URL);
const isLocalDb = connectionString ? /localhost|127\.0\.0\.1/.test(connectionString) : false;

if (!connectionString) {
  throw new Error('DATABASE_URL is not defined in the environment variables');
}

export const pool: PoolLike = new Pool({
  connectionString,
  ssl: isLocalDb ? false : { rejectUnauthorized: false },
}) as unknown as PoolLike;

export const query = <T = any>(text: string, params?: any[]): Promise<QueryResult<T>> =>
  pool.query(text, params) as Promise<QueryResult<T>>;

export const databaseConfigSummary = 'DATABASE_URL';

export default pool;
