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

const rawDatabaseUrl = buildDatabaseUrlFromParts() || process.env.DATABASE_URL || '';
const databaseUrl = normalizeDatabaseUrl(rawDatabaseUrl);
function maskDatabaseUrl(url) {
  try {
    const parsed = new URL(url);
    return `${parsed.protocol}//${parsed.username}:***@${parsed.host}${parsed.pathname}`;
  } catch {
    return '(URL inválida)';
  }
}

const maskedUrl = maskDatabaseUrl(databaseUrl);

async function main() {
  console.log('DATABASE_URL definida:', Boolean(rawDatabaseUrl));
  console.log('DATABASE_URL mascarada:', maskedUrl || '(vazia)');
  console.log('DATABASE_URL normalizada:', rawDatabaseUrl === databaseUrl ? 'não precisou' : 'sim');

  if (!databaseUrl) {
    throw new Error('DATABASE_URL não foi encontrada em .env ou src/.env');
  }

  const client = new Client({
    connectionString: databaseUrl,
    ssl: /localhost|127\.0\.0\.1/.test(databaseUrl)
      ? false
      : { rejectUnauthorized: false },
  });

  await client.connect();
  console.log('Conectou no banco: sim');

  const current = await client.query(
    'select current_database() as database, current_schema() as schema'
  );
  console.log('Banco atual:', current.rows[0]);

  const table = await client.query(
    "select to_regclass('public.contratos') as contratos"
  );
  console.log('Tabela contratos:', table.rows[0].contratos || 'não encontrada');

  if (table.rows[0].contratos) {
    const total = await client.query('select count(*)::int as total from contratos');
    console.log('Total de contratos:', total.rows[0].total);

    const recent = await client.query(
      `select id, fornecedor_id, descricao, valor, data_inicio, data_fim, excluido
       from contratos
       order by id desc
       limit 5`
    );
    console.log('Últimos contratos:', recent.rows);
  }

  await client.end();
}

main().catch((error) => {
  console.error('Conectou no banco: não');
  console.error('Mensagem:', error.message || '(sem mensagem)');
  if (error.code) {
    console.error('Código:', error.code);
  }
  if (error.detail) {
    console.error('Detalhe:', error.detail);
  }
  process.exit(1);
});
