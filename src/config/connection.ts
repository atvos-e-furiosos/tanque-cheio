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

const createTestPool = (): PoolLike => {
  let parceiroId = 1;
  let fornecedorId = 1;
  let contratoId = 1;
  let atualizaId = 1;
  let solicitacaoId = 1;
  let interacaoId = 1;
  let auditoriaId = 1;
  let notificacaoId = 1;
  let parceiros: any[] = [];
  let fornecedores: any[] = [];
  let contratos: any[] = [];
  let usuarios: any[] = [];
  let atualizadados: any[] = [];
  let solicitacoes: any[] = [];
  let interacoes: any[] = [];
  let auditorias: any[] = [];
  let notificacoes: any[] = [];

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

  const entityStore = (table: string) => table === 'PARCEIRO' ? parceiros : fornecedores;
  const setEntityStore = (table: string, rows: any[]) => {
    if (table === 'PARCEIRO') {
      parceiros = rows;
      return;
    }

    fornecedores = rows;
  };
  const nextEntityId = (table: string) => table === 'PARCEIRO' ? parceiroId++ : fornecedorId++;
  const resetEntityId = (table: string) => {
    if (table === 'PARCEIRO') {
      parceiroId = 1;
      return;
    }

    fornecedorId = 1;
  };
  const audit = (acao: string, entidade: string, entidadeId: number, usuarioId?: number | null) => {
    auditorias.push({
      id: auditoriaId++,
      acao,
      entidade,
      entidade_id: entidadeId,
      usuario_id: usuarioId ?? null,
      criado_em: new Date(),
    });
  };
  const parseInsertFields = (sql: string, table: string) => {
    const match = sql.match(new RegExp(`INSERT\\s+INTO\\s+${table}\\s*\\(([^)]+)\\)`, 'i'));
    return match?.[1].split(',').map((field) => field.trim()) ?? [];
  };

  const pool: PoolLike = {
    query: async <T = any>(text: string, params: any[] = []) => {
      const normalizedSql = text.trim().replace(/\s+/g, ' ').toUpperCase();

      if (['BEGIN', 'COMMIT', 'ROLLBACK'].includes(normalizedSql)) {
        return { rows: [] as T[], rowCount: 0 };
      }

      if (normalizedSql.startsWith('DELETE FROM USUARIOS') || normalizedSql.startsWith('DELETE FROM USUARIO')) {
        usuarios = [];
        return { rows: [] as T[], rowCount: 0 };
      }

      if (normalizedSql.startsWith('INSERT INTO USUARIOS') || normalizedSql.startsWith('INSERT INTO USUARIO')) {
        const [nome, email, senha_hash, perfil, status] = params;
        const id = usuarios.length + 1;
        const user = { id, nome, email, senha_hash, perfil, status };
        usuarios.push(user);
        return { rows: [user] as T[], rowCount: 1 };
      }

      if (normalizedSql.startsWith('SELECT COUNT(*) FROM USUARIOS') || normalizedSql.startsWith('SELECT COUNT(*) FROM USUARIO')) {
        return { rows: [{ count: String(usuarios.length) }] as T[], rowCount: usuarios.length };
      }

      if (
        (normalizedSql.includes('FROM USUARIOS') || normalizedSql.includes('FROM USUARIO')) &&
        normalizedSql.includes('WHERE EMAIL = $1')
      ) {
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

      if (normalizedSql.startsWith('CREATE TABLE IF NOT EXISTS ATUALIZADADOS')) {
        return { rows: [] as T[], rowCount: 0 };
      }

      if (normalizedSql.startsWith('DELETE FROM ATUALIZADADOS')) {
        const ids = params[0] as number[] | undefined;
        atualizadados = ids ? atualizadados.filter((item) => !ids.includes(item.id)) : [];
        return { rows: [] as T[], rowCount: 0 };
      }

      if (normalizedSql.startsWith('INSERT INTO ATUALIZADADOS') && normalizedSql.includes('VALUES ($1, 80')) {
        const rows = [
          { id: Number(params[0]), quantidade: 80, status: 'pendente', observacao: 'registro base' },
          { id: Number(params[1]), quantidade: 120, status: 'em_andamento', observacao: 'registro para persistencia' },
        ].map((item) => ({ ...item, created_at: new Date(), updated_at: null }));
        atualizadados.push(...rows);
        return { rows: [] as T[], rowCount: rows.length };
      }

      if (normalizedSql.startsWith('INSERT INTO ATUALIZADADOS')) {
        const row = {
          id: atualizaId++,
          quantidade: Number(params[0]),
          status: params[1],
          observacao: params[2],
          created_at: new Date(),
          updated_at: null,
        };
        atualizadados.push(row);
        return { rows: [row] as T[], rowCount: 1 };
      }

      if (normalizedSql.startsWith('UPDATE ATUALIZADADOS')) {
        const id = Number(params[params.length - 1]);
        const row = atualizadados.find((item) => item.id === id);
        if (!row) {
          return { rows: [] as T[], rowCount: 0 };
        }

        const assignments = text.match(/SET\s+([\s\S]+?)\s+WHERE/i)?.[1].split(',') ?? [];
        assignments.forEach((assignment, index) => {
          const field = assignment.split('=')[0].trim();
          row[field] = params[index];
        });
        return { rows: [row] as T[], rowCount: 1 };
      }

      if (normalizedSql.includes('FROM ATUALIZADADOS') && normalizedSql.includes('WHERE ID = $1')) {
        const row = atualizadados.find((item) => item.id === Number(params[0]));
        return { rows: (row ? [row] : []) as T[], rowCount: row ? 1 : 0 };
      }

      if (normalizedSql.includes('FROM ATUALIZADADOS')) {
        return { rows: [...atualizadados] as T[], rowCount: atualizadados.length };
      }

      if (normalizedSql.startsWith('CREATE TABLE IF NOT EXISTS SOLICITACOES')) {
        return { rows: [] as T[], rowCount: 0 };
      }

      if (normalizedSql.startsWith('TRUNCATE TABLE SOLICITACOES')) {
        solicitacoes = [];
        solicitacaoId = 1;
        return { rows: [] as T[], rowCount: 0 };
      }

      if (normalizedSql.startsWith('INSERT INTO SOLICITACOES')) {
        const now = new Date();
        const row = {
          id: solicitacaoId++,
          titulo: params[0],
          descricao: params[1],
          status: params[2],
          dados_alteracao: normalizedSql.includes('DADOS_ALTERACAO') ? params[3] : null,
          alteracoes_aplicadas: null,
          justificativa: normalizedSql.includes('JUSTIFICATIVA') ? params[3] : null,
          aprovador_id: null,
          decidido_em: null,
          criado_em: now,
          atualizado_em: now,
        };
        solicitacoes.push(row);
        return { rows: [row] as T[], rowCount: 1 };
      }

      if (normalizedSql.startsWith('UPDATE SOLICITACOES SET')) {
        const id = Number(params[3]);
        const row = solicitacoes.find((item) => item.id === id);
        if (!row) {
          return { rows: [] as T[], rowCount: 0 };
        }

        row.status = params[0];
        row.aprovador_id = Number(params[1]);
        row.justificativa = params[2];
        row.alteracoes_aplicadas = row.status === 'APROVADA' ? row.dados_alteracao : row.alteracoes_aplicadas;
        row.decidido_em = new Date();
        row.atualizado_em = new Date();
        return { rows: [row] as T[], rowCount: 1 };
      }

      if (normalizedSql.includes('FROM SOLICITACOES') && normalizedSql.includes('WHERE ID = $1')) {
        const row = solicitacoes.find((item) => item.id === Number(params[0]));
        return { rows: (row ? [row] : []) as T[], rowCount: row ? 1 : 0 };
      }

      if (normalizedSql.includes('FROM SOLICITACOES')) {
        const rows = [...solicitacoes].sort((a, b) => {
          const criadoDiff = Number(b.criado_em) - Number(a.criado_em);
          return criadoDiff || b.id - a.id;
        });
        return { rows: rows as T[], rowCount: rows.length };
      }

      if (normalizedSql.startsWith('TRUNCATE TABLE PARCEIRO')) {
        parceiros = [];
        parceiroId = 1;
        return { rows: [] as T[], rowCount: 0 };
      }

      if (normalizedSql.startsWith('TRUNCATE TABLE FORNECEDORES')) {
        fornecedores = [];
        fornecedorId = 1;
        return { rows: [] as T[], rowCount: 0 };
      }

      if (normalizedSql.startsWith('TRUNCATE TABLE INTERACAO')) {
        interacoes = [];
        interacaoId = 1;
        return { rows: [] as T[], rowCount: 0 };
      }

      if (normalizedSql.startsWith('TRUNCATE TABLE AUDITORIA')) {
        auditorias = [];
        auditoriaId = 1;
        return { rows: [] as T[], rowCount: 0 };
      }

      if (normalizedSql.startsWith('TRUNCATE TABLE NOTIFICACAO')) {
        notificacoes = [];
        notificacaoId = 1;
        return { rows: [] as T[], rowCount: 0 };
      }

      if (normalizedSql.includes('FROM FORNECEDORES') && normalizedSql.includes('WHERE CNPJ = $1')) {
        const fornecedor = fornecedores.find((item) => item.cnpj === params[0]);
        return { rows: (fornecedor ? [fornecedor] : []) as T[], rowCount: fornecedor ? 1 : 0 };
      }

      if (normalizedSql.includes('FROM PARCEIRO') && normalizedSql.includes('WHERE CNPJ = $1')) {
        const parceiro = parceiros.find((item) => item.cnpj === params[0]);
        return { rows: (parceiro ? [parceiro] : []) as T[], rowCount: parceiro ? 1 : 0 };
      }

      if (normalizedSql.startsWith('INSERT INTO PARCEIRO')) {
        const fields = parseInsertFields(text, 'parceiro');
        const cnpjIndex = fields.indexOf('cnpj');
        const cpfIndex = fields.indexOf('cpf');
        const cnpj = cnpjIndex >= 0 ? params[cnpjIndex] : undefined;
        const cpf = cpfIndex >= 0 ? params[cpfIndex] : undefined;

        if (
          parceiros.some((item) =>
            (cnpj && item.cnpj === cnpj && item.deletado === false) ||
            (cpf && item.cpf === cpf && item.deletado === false)
          )
        ) {
          throw new Error('duplicate key value violates unique constraint');
        }

        const row = fields.reduce<Record<string, unknown>>((acc, field, index) => {
          acc[field] = params[index];
          return acc;
        }, {});
        const parceiro = {
          id: nextEntityId('PARCEIRO'),
          deletado: false,
          criado_em: new Date(),
          atualizado_em: new Date(),
          ...row,
        };
        parceiros.push(parceiro);
        audit('cadastro', 'parceiro', parceiro.id);
        return { rows: [parceiro] as T[], rowCount: 1 };
      }

      if (normalizedSql.startsWith('INSERT INTO FORNECEDORES') && params.length === 0) {
        const matches = [...text.matchAll(/\('([^']*)',\s*'([^']*)',\s*'([^']*)'\)/g)];
        const rows = matches.map((match) => {
          if (fornecedores.some((item) => item.cnpj === match[2])) {
            throw new Error('duplicate key value violates unique constraint');
          }
          const fornecedor = {
            id: fornecedorId++,
            nome: match[1],
            cnpj: match[2],
            email: match[3],
            telefone: null,
            endereco: null,
            deletado: false,
            created_at: new Date(),
            atualizado_em: new Date(),
          };
          fornecedores.push(fornecedor);
          return fornecedor;
        });
        return { rows: rows as T[], rowCount: rows.length };
      }

      if (normalizedSql.startsWith('INSERT INTO FORNECEDORES')) {
        const fields = parseInsertFields(text, 'fornecedores');
        const cnpjIndex = fields.indexOf('cnpj');
        const cnpj = cnpjIndex >= 0 ? params[cnpjIndex] : params[1];

        if (fornecedores.some((item) => item.cnpj === cnpj && item.deletado === false)) {
          throw new Error('duplicate key value violates unique constraint');
        }
        const row = fields.length > 0
          ? fields.reduce<Record<string, unknown>>((acc, field, index) => {
              acc[field] = params[index];
              return acc;
            }, {})
          : {
              nome: params[0],
              cnpj: params[1],
              email: params[2],
              telefone: params[3],
              endereco: params[4],
            };
        const fornecedor = {
          id: nextEntityId('FORNECEDORES'),
          deletado: false,
          created_at: new Date(),
          atualizado_em: new Date(),
          ...row,
        };
        fornecedores.push(fornecedor);
        audit('cadastro', 'fornecedores', fornecedor.id);
        return { rows: [fornecedor] as T[], rowCount: 1 };
      }

      if (normalizedSql.startsWith('UPDATE PARCEIRO') || normalizedSql.startsWith('UPDATE FORNECEDORES')) {
        const table = normalizedSql.startsWith('UPDATE PARCEIRO') ? 'PARCEIRO' : 'FORNECEDORES';
        const rows = entityStore(table);
        const id = Number(params[params.length - 1]);
        const row = rows.find((item) => item.id === id && item.deletado === false);

        if (!row) {
          return { rows: [] as T[], rowCount: 0 };
        }

        if (normalizedSql.includes('SET DELETADO = TRUE')) {
          row.deletado = true;
          row.deletado_em = new Date();
          row.deletado_por = params[0] ?? null;
          row.atualizado_em = new Date();
          audit('exclusao', table.toLowerCase(), id, row.deletado_por);
          return { rows: [row] as T[], rowCount: 1 };
        }

        const assignments = text.match(/SET\s+([\s\S]+?)\s+WHERE/i)?.[1].split(',') ?? [];
        assignments.forEach((assignment, index) => {
          const field = assignment.split('=')[0].trim();
          if (field !== 'atualizado_em') {
            row[field] = params[index];
          }
        });
        row.atualizado_em = new Date();
        audit('atualizacao', table.toLowerCase(), id);
        return { rows: [row] as T[], rowCount: 1 };
      }

      if (normalizedSql.includes('COUNT(*)') && normalizedSql.includes('FROM PARCEIRO')) {
        const total = parceiros.filter((item) => item.deletado === false).length;
        return { rows: [{ total }] as T[], rowCount: 1 };
      }

      if (normalizedSql.includes('COUNT(*)') && normalizedSql.includes('FROM FORNECEDORES')) {
        const total = fornecedores.filter((item) => item.deletado === false).length;
        return { rows: [{ total }] as T[], rowCount: 1 };
      }

      if (normalizedSql.includes('FROM PARCEIRO')) {
        let rows = [...parceiros];
        if (normalizedSql.includes('DELETADO = FALSE')) {
          rows = rows.filter((item) => item.deletado === false);
        }
        if (normalizedSql.includes('WHERE ID = $1')) {
          rows = rows.filter((item) => item.id === Number(params[0]));
        }
        return { rows: rows as T[], rowCount: rows.length };
      }

      if (normalizedSql.includes('FROM FORNECEDORES')) {
        let rows = [...fornecedores];
        if (normalizedSql.includes('DELETADO = FALSE')) {
          rows = rows.filter((item) => item.deletado === false);
        }
        if (normalizedSql.includes('WHERE ID = $1')) {
          rows = rows.filter((item) => item.id === Number(params[0]));
        }
        return { rows: rows as T[], rowCount: rows.length };
      }

      if (normalizedSql.startsWith('INSERT INTO INTERACAO')) {
        const row = {
          id: interacaoId++,
          entidade_tipo: params[0],
          entidade_id: Number(params[1]),
          autor_id: params[2] ?? null,
          data_interacao: params[3] ? new Date(params[3]) : new Date(),
          tipo: params[4] ?? null,
          observacoes: params[5] ?? null,
          criado_em: new Date(),
        };
        interacoes.push(row);
        audit('interacao', row.entidade_tipo, row.entidade_id, row.autor_id);
        return { rows: [row] as T[], rowCount: 1 };
      }

      if (normalizedSql.includes('COUNT(*)') && normalizedSql.includes('FROM INTERACAO')) {
        return { rows: [{ total: interacoes.length }] as T[], rowCount: 1 };
      }

      if (normalizedSql.includes('FROM INTERACAO')) {
        let rows = [...interacoes];
        if (normalizedSql.includes('WHERE ENTIDADE_ID = $1')) {
          rows = rows.filter((item) => item.entidade_id === Number(params[0]));
        }
        rows.sort((a, b) => Number(b.data_interacao) - Number(a.data_interacao) || Number(b.criado_em) - Number(a.criado_em));
        return { rows: rows as T[], rowCount: rows.length };
      }

      if (normalizedSql.includes('FROM AUDITORIA')) {
        const rows = [...auditorias].sort((a, b) => Number(b.criado_em) - Number(a.criado_em));
        return { rows: rows.slice(0, 100) as T[], rowCount: rows.length };
      }

      if (normalizedSql.includes('FROM APROVACAO')) {
        return { rows: [] as T[], rowCount: 0 };
      }

      if (normalizedSql.startsWith('INSERT INTO NOTIFICACAO')) {
        const row = {
          id: notificacaoId++,
          destinatario_id: Number(params[0]),
          aprovacao_id: params[1] === null ? null : Number(params[1]),
          mensagem: params[2],
          lida: false,
          criado_em: new Date(),
        };
        notificacoes.push(row);
        return { rows: [row] as T[], rowCount: 1 };
      }

      return { rows: [] as T[], rowCount: 0 };
    },
    connect: async () => ({
      query: <T = any>(text: string, params?: any[]) => pool.query<T>(text, params),
      release: () => {},
    }),
    end: async () => {
      pool.ended = true;
    },
    ended: false,
  };

  return pool;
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
  ? process.env.NODE_ENV === 'test'
    ? createTestPool()
    : (new Pool({
      connectionString,
      ssl: isLocalDb ? false : { rejectUnauthorized: false },
    }) as unknown as PoolLike)
  : process.env.NODE_ENV === 'test'
    ? createTestPool()
    : (() => {
        throw new Error('DATABASE_URL is not defined in the environment variables');
      })();

export const query = <T = any>(text: string, params?: any[]): Promise<QueryResult<T>> =>
  pool.query(text, params) as Promise<QueryResult<T>>;

export const databaseConfigSummary = connectionString ? 'DATABASE_URL' : 'pool de teste em memória';

export default pool;
