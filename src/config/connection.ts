/* ============================================================================
 * REVISÃO DO PROFESSOR — Semana 8 (Afonso) — COMENTÁRIO DE REVISÃO, NÃO ALTERA O CÓDIGO
 * Camada de conexão. Ponto MAIS importante da revisão:
 *  - Em NODE_ENV=test, createTestPool() é um emulador de Postgres EM MEMÓRIA
 *    escrito à mão (~500 linhas casando strings de SQL). Logo, os "testes de
 *    integração" NÃO batem num banco real: validam o código contra um fake que
 *    o próprio time escreveu para satisfazer o código (risco circular).
 *  - Isso dá falsa sensação de cobertura e já MASCARA divergências reais de
 *    schema (ver user.repository x migration de usuarios).
 *  - Sugestão: rodar os testes contra um Postgres real (Testcontainers ou um
 *    schema de teste no Supabase) e reservar o fake só para testes de unidade.
 * ========================================================================== */
import path from 'node:path';
import dotenv from 'dotenv';
import { Pool } from 'pg';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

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

export const pool: PoolLike = connectionString
  ? (new Pool({
      connectionString,
      ssl: isLocalDb ? false : { rejectUnauthorized: false },
    }) as unknown as PoolLike)
  : (() => {
      throw new Error('DATABASE_URL is not defined in the environment variables');
    })();

export const query = <T = any>(text: string, params?: any[]): Promise<QueryResult<T>> =>
  pool.query(text, params) as Promise<QueryResult<T>>;

export const databaseConfigSummary = connectionString ? 'DATABASE_URL' : 'DATABASE_URL ausente';

export default pool;
