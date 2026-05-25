import path from 'node:path';
import dotenv from 'dotenv';
import { Pool } from 'pg';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

export type QueryResult<T> = {
  rows: T[];
  rowCount: number;
};

export type PoolLike = {
  query: <T = any>(text: string, params?: any[]) => Promise<QueryResult<T>>;
  end: () => Promise<void>;
};

const createTestPool = (): PoolLike => {
  let fornecedorId = 1;
  let contratoId = 1;
  let fornecedores: any[] = [];
  let contratos: any[] = [];
  let usuarios: any[] = [];

  const createContrato = (params: any[]) => ({
    id: contratoId++,
    fornecedor_id: Number(params[0]),
    descricao: params[1],
    valor: Number(params[2]),
    data_inicio: params[3],
    data_fim: params[4],
    excluido: false,
    created_at: new Date(),
  });

  return {
    query: async <T = any>(text: string, params: any[] = []) => {
      const normalizedSql = text.trim().replace(/\s+/g, ' ').toUpperCase();

      if (normalizedSql.startsWith('DELETE FROM USUARIOS')) {
        usuarios = [];
        return { rows: [] as T[], rowCount: 0 };
      }

      if (normalizedSql.startsWith('INSERT INTO USUARIOS')) {
        const [name, email, senha_hash, permissoes] = params;
        const id = usuarios.length + 1;
        usuarios.push({ id, name, email, senha_hash, permissoes });
        return { rows: [] as T[], rowCount: 1 };
      }

      if (normalizedSql.startsWith('SELECT COUNT(*) FROM USUARIOS')) {
        return { rows: [{ count: String(usuarios.length) }] as T[], rowCount: usuarios.length };
      }

      if (normalizedSql.includes('FROM USUARIOS') && normalizedSql.includes('WHERE EMAIL = $1')) {
        const user = usuarios.find((record) => record.email === params[0]);
        return { rows: (user ? [user] : []) as T[], rowCount: user ? 1 : 0 };
      }

      if (normalizedSql.startsWith('CREATE TABLE IF NOT EXISTS CONTRATOS')) {
        return { rows: [] as T[], rowCount: 0 };
      }

      if (normalizedSql.startsWith('TRUNCATE TABLE CONTRATOS')) {
        contratos = [];
        contratoId = 1;
        return { rows: [] as T[], rowCount: 0 };
      }

      if (normalizedSql.startsWith('INSERT INTO CONTRATOS')) {
        const contrato = createContrato(params);
        contratos.push(contrato);
        return { rows: [contrato] as T[], rowCount: 1 };
      }

      if (normalizedSql.includes('FROM CONTRATOS') && normalizedSql.includes('WHERE FORNECEDOR_ID = $1')) {
        const matches = contratos.filter((item) => item.fornecedor_id === Number(params[0]));
        const filtered = normalizedSql.includes('EXCLUIDO = FALSE')
          ? matches.filter((item) => item.excluido === false)
          : matches;
        return {
          rows: filtered.slice(0, normalizedSql.includes('LIMIT 1') ? 1 : filtered.length) as T[],
          rowCount: filtered.length,
        };
      }

      if (normalizedSql.startsWith('UPDATE CONTRATOS SET EXCLUIDO = TRUE')) {
        const contrato = contratos.find((item) => item.id === Number(params[0]) && item.excluido === false);
        if (contrato) {
          contrato.excluido = true;
        }
        return { rows: (contrato ? [contrato] : []) as T[], rowCount: contrato ? 1 : 0 };
      }

      if (normalizedSql.startsWith('UPDATE CONTRATOS SET')) {
        const id = Number(params[params.length - 1]);
        const contrato = contratos.find((item) => item.id === id && item.excluido === false);
        if (!contrato) {
          return { rows: [] as T[], rowCount: 0 };
        }

        const assignments = text.match(/SET\s+([\s\S]+?)\s+WHERE/i)?.[1].split(',') ?? [];
        assignments.forEach((assignment, index) => {
          const field = assignment.split('=')[0].trim();
          contrato[field] = params[index];
        });
        return { rows: [contrato] as T[], rowCount: 1 };
      }

      if (normalizedSql.startsWith('TRUNCATE TABLE FORNECEDORES')) {
        fornecedores = [];
        fornecedorId = 1;
        return { rows: [] as T[], rowCount: 0 };
      }

      if (normalizedSql.includes('FROM FORNECEDORES') && normalizedSql.includes('WHERE CNPJ = $1')) {
        const fornecedor = fornecedores.find((item) => item.cnpj === params[0]);
        return { rows: (fornecedor ? [fornecedor] : []) as T[], rowCount: fornecedor ? 1 : 0 };
      }

      if (normalizedSql.startsWith('INSERT INTO FORNECEDORES')) {
        const fornecedor = {
          id: fornecedorId++,
          nome: params[0],
          cnpj: params[1],
          email: params[2],
          telefone: params[3],
          endereco: params[4],
          created_at: new Date(),
        };
        fornecedores.push(fornecedor);
        return { rows: [fornecedor] as T[], rowCount: 1 };
      }

      if (normalizedSql.includes('FROM FORNECEDORES')) {
        return { rows: [...fornecedores] as T[], rowCount: fornecedores.length };
      }

      return { rows: [] as T[], rowCount: 0 };
    },
    end: async () => {},
  };
};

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

export const query = <T = any>(text: string, params?: any[]): Promise<QueryResult<T>> =>
  pool.query(text, params) as Promise<QueryResult<T>>;

export default pool;
