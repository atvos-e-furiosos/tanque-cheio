const path = require('path');
const dotenv = require('dotenv');
const { Client } = require('pg');

dotenv.config({ path: path.resolve(__dirname, '../../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../.env'), override: true });

function normalizeDatabaseUrl(databaseUrl) {
  if (!databaseUrl) return databaseUrl;

  const encodedSupabaseSeparator = databaseUrl.match(/%40(aws-[^/]+\.supabase\.com:\d+\/.+)$/);
  if (encodedSupabaseSeparator) {
    databaseUrl = databaseUrl.replace(/%40(aws-[^/]+\.supabase\.com:\d+\/.+)$/, '@$1');
  }

  try {
    new URL(databaseUrl);
    return databaseUrl;
  } catch {
    const protocolMatch = databaseUrl.match(/^(postgres(?:ql)?:\/\/)(.+)$/);
    if (!protocolMatch) return databaseUrl;

    const [, protocol, rest] = protocolMatch;
    const hostSeparator = rest.lastIndexOf('@');
    if (hostSeparator === -1) return databaseUrl;

    const auth = rest.slice(0, hostSeparator);
    const host = rest.slice(hostSeparator + 1);
    const passwordSeparator = auth.indexOf(':');
    if (passwordSeparator === -1) return databaseUrl;

    const user = auth.slice(0, passwordSeparator);
    const password = auth.slice(passwordSeparator + 1);
    return `${protocol}${user}:${encodeURIComponent(password)}@${host}`;
  }
}

function buildDatabaseUrlFromParts() {
  const user = process.env.SUPABASE_DB_USER;
  const password = process.env.SUPABASE_DB_PASSWORD;
  const host = process.env.SUPABASE_DB_HOST;
  const port = process.env.SUPABASE_DB_PORT || '6543';
  const database = process.env.SUPABASE_DB_NAME || 'postgres';

  if (!user || !password || !host) return '';
  return `postgresql://${user}:${encodeURIComponent(password)}@${host}:${port}/${database}`;
}

const databaseUrl = normalizeDatabaseUrl(buildDatabaseUrlFromParts() || process.env.DATABASE_URL || '');

const statements = [
  `CREATE TABLE IF NOT EXISTS usuario (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255),
    email VARCHAR(255) UNIQUE,
    senha_hash VARCHAR(255),
    perfil VARCHAR(50),
    status VARCHAR(50) NOT NULL DEFAULT 'pendente',
    aprovado_por INTEGER,
    aprovado_em TIMESTAMP,
    criado_em TIMESTAMP NOT NULL DEFAULT NOW(),
    atualizado_em TIMESTAMP NOT NULL DEFAULT NOW()
  )`,

  `CREATE TABLE IF NOT EXISTS parceiro (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255),
    cpf VARCHAR(14),
    cnpj VARCHAR(18),
    telefone VARCHAR(20),
    email VARCHAR(255),
    cidade VARCHAR(100),
    estado VARCHAR(50),
    unidade VARCHAR(100),
    fazenda VARCHAR(100),
    area_contratada FLOAT,
    area_potencial FLOAT,
    modalidade_contrato VARCHAR(100),
    top15 BOOLEAN NOT NULL DEFAULT FALSE,
    relevancia_area FLOAT,
    acesso_portal BOOLEAN NOT NULL DEFAULT FALSE,
    nome_portal VARCHAR(255),
    data_nascimento DATE,
    observacoes TEXT,
    status VARCHAR(50) NOT NULL DEFAULT 'ativo',
    responsavel_id INTEGER,
    criado_por INTEGER,
    criado_em TIMESTAMP NOT NULL DEFAULT NOW(),
    atualizado_em TIMESTAMP NOT NULL DEFAULT NOW(),
    deletado BOOLEAN NOT NULL DEFAULT FALSE,
    deletado_em TIMESTAMP,
    deletado_por INTEGER
  )`,

  `CREATE TABLE IF NOT EXISTS fornecedores (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255),
    nome_empresa VARCHAR(255),
    sigla_empresa VARCHAR(50),
    cpf VARCHAR(14),
    cnpj VARCHAR(18) UNIQUE,
    telefone VARCHAR(20),
    email VARCHAR(255),
    endereco TEXT,
    cidade VARCHAR(100),
    estado VARCHAR(50),
    unidade VARCHAR(100),
    instancia VARCHAR(100),
    embaixador_unidade VARCHAR(255),
    nome_contrato VARCHAR(255),
    bp VARCHAR(100),
    codigo_fornecedor VARCHAR(100),
    data_nascimento DATE,
    modalidade_contrato VARCHAR(100),
    meta_acordada FLOAT,
    volume_fornecimento FLOAT,
    categoria VARCHAR(100),
    valor_contrato NUMERIC(12,2) NOT NULL DEFAULT 0,
    ativo BOOLEAN NOT NULL DEFAULT TRUE,
    excluido BOOLEAN NOT NULL DEFAULT FALSE,
    status VARCHAR(50) NOT NULL DEFAULT 'ativo',
    responsavel_id INTEGER,
    criado_por INTEGER,
    criado_em TIMESTAMP NOT NULL DEFAULT NOW(),
    atualizado_em TIMESTAMP NOT NULL DEFAULT NOW(),
    deletado BOOLEAN NOT NULL DEFAULT FALSE,
    deletado_em TIMESTAMP,
    deletado_por INTEGER,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,

  `CREATE TABLE IF NOT EXISTS contratos (
    id SERIAL PRIMARY KEY,
    fornecedor_id INTEGER NOT NULL,
    descricao TEXT NOT NULL,
    valor NUMERIC(12,2) NOT NULL CHECK (valor > 0),
    data_inicio DATE NOT NULL,
    data_fim DATE NOT NULL,
    excluido BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,

  `CREATE INDEX IF NOT EXISTS idx_contratos_fornecedor ON contratos(fornecedor_id)`,

  `CREATE TABLE IF NOT EXISTS auditoria (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER,
    tabela_afetada VARCHAR(100) NOT NULL,
    registro_id INTEGER NOT NULL,
    campo_alterado VARCHAR(100),
    valor_anterior TEXT,
    valor_novo TEXT,
    operacao VARCHAR(20) NOT NULL,
    criado_em TIMESTAMP NOT NULL DEFAULT NOW()
  )`,

  `CREATE TABLE IF NOT EXISTS historico_alteracao (
    id SERIAL PRIMARY KEY,
    auditoria_id INTEGER,
    entidade_tipo VARCHAR(100) NOT NULL,
    entidade_id INTEGER NOT NULL,
    descricao_resumida TEXT,
    criado_em TIMESTAMP NOT NULL DEFAULT NOW()
  )`,

  `CREATE TABLE IF NOT EXISTS aprovacao (
    id SERIAL PRIMARY KEY,
    tipo_solicitacao VARCHAR(100),
    entidade_tipo VARCHAR(100),
    entidade_id INTEGER NOT NULL,
    solicitante_id INTEGER,
    decisor_id INTEGER,
    dados_anteriores JSON,
    dados_novos JSON,
    status VARCHAR(50) NOT NULL DEFAULT 'pendente',
    justificativa TEXT,
    solicitado_em TIMESTAMP NOT NULL DEFAULT NOW(),
    decidido_em TIMESTAMP
  )`,

  `CREATE TABLE IF NOT EXISTS notificacao (
    id SERIAL PRIMARY KEY,
    destinatario_id INTEGER,
    aprovacao_id INTEGER,
    mensagem TEXT NOT NULL,
    lida BOOLEAN NOT NULL DEFAULT FALSE,
    criado_em TIMESTAMP NOT NULL DEFAULT NOW(),
    lida_em TIMESTAMP
  )`,

  `CREATE TABLE IF NOT EXISTS interacao (
    id SERIAL PRIMARY KEY,
    entidade_tipo VARCHAR(100) NOT NULL,
    entidade_id INTEGER NOT NULL,
    autor_id INTEGER,
    data_interacao TIMESTAMP NOT NULL DEFAULT NOW(),
    tipo VARCHAR(100),
    observacoes TEXT,
    criado_em TIMESTAMP NOT NULL DEFAULT NOW()
  )`,
];

const fornecedorColumns = [
  ['nome', 'VARCHAR(255)'],
  ['nome_empresa', 'VARCHAR(255)'],
  ['sigla_empresa', 'VARCHAR(50)'],
  ['cpf', 'VARCHAR(14)'],
  ['cnpj', 'VARCHAR(18)'],
  ['telefone', 'VARCHAR(20)'],
  ['email', 'VARCHAR(255)'],
  ['endereco', 'TEXT'],
  ['cidade', 'VARCHAR(100)'],
  ['estado', 'VARCHAR(50)'],
  ['unidade', 'VARCHAR(100)'],
  ['instancia', 'VARCHAR(100)'],
  ['embaixador_unidade', 'VARCHAR(255)'],
  ['nome_contrato', 'VARCHAR(255)'],
  ['bp', 'VARCHAR(100)'],
  ['codigo_fornecedor', 'VARCHAR(100)'],
  ['data_nascimento', 'DATE'],
  ['modalidade_contrato', 'VARCHAR(100)'],
  ['meta_acordada', 'FLOAT'],
  ['volume_fornecimento', 'FLOAT'],
  ['categoria', 'VARCHAR(100)'],
  ['valor_contrato', 'NUMERIC(12,2) NOT NULL DEFAULT 0'],
  ['ativo', 'BOOLEAN NOT NULL DEFAULT TRUE'],
  ['excluido', 'BOOLEAN NOT NULL DEFAULT FALSE'],
  ['status', "VARCHAR(50) NOT NULL DEFAULT 'ativo'"],
  ['responsavel_id', 'INTEGER'],
  ['criado_por', 'INTEGER'],
  ['criado_em', 'TIMESTAMP NOT NULL DEFAULT NOW()'],
  ['deletado', 'BOOLEAN NOT NULL DEFAULT FALSE'],
  ['deletado_em', 'TIMESTAMP'],
  ['deletado_por', 'INTEGER'],
  ['atualizado_em', 'TIMESTAMP NOT NULL DEFAULT NOW()'],
  ['created_at', 'TIMESTAMPTZ NOT NULL DEFAULT NOW()'],
];

async function main() {
  if (!databaseUrl) {
    throw new Error('DATABASE_URL não encontrada em .env ou src/.env');
  }

  const client = new Client({
    connectionString: databaseUrl,
    ssl: /localhost|127\.0\.0\.1/.test(databaseUrl)
      ? false
      : { rejectUnauthorized: false },
  });

  await client.connect();
  console.log('Conectou no Supabase.');

  for (const statement of statements) {
    await client.query(statement);
  }

  for (const [column, type] of fornecedorColumns) {
    await client.query(`ALTER TABLE fornecedores ADD COLUMN IF NOT EXISTS ${column} ${type}`);
  }

  const tables = await client.query(`
    SELECT table_name
    FROM information_schema.tables
    WHERE table_schema = 'public'
      AND table_name IN (
        'usuario',
        'parceiro',
        'fornecedores',
        'contratos',
        'auditoria',
        'historico_alteracao',
        'aprovacao',
        'notificacao',
        'interacao'
      )
    ORDER BY table_name
  `);

  console.log('Tabelas prontas:', tables.rows.map((row) => row.table_name));
  await client.end();
}

main().catch((error) => {
  console.error('Falha ao preparar schema do Supabase.');
  console.error(error.message);
  process.exit(1);
});
