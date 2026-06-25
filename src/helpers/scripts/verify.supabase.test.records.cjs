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
  return databaseUrl;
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

async function main() {
  const client = new Client({
    connectionString: databaseUrl,
    ssl: /localhost|127\.0\.0\.1/.test(databaseUrl)
      ? false
      : { rejectUnauthorized: false },
  });

  await client.connect();

  const queries = [
    ['usuario', "SELECT id, nome FROM usuario WHERE nome LIKE 'TESTE_INTEGRACAO_CODEX_%' ORDER BY id DESC LIMIT 1"],
    ['parceiro', "SELECT id, nome FROM parceiro WHERE nome LIKE 'TESTE_INTEGRACAO_CODEX_%' ORDER BY id DESC LIMIT 1"],
    ['fornecedores', "SELECT id, nome_empresa FROM fornecedores WHERE nome_empresa LIKE 'TESTE_INTEGRACAO_CODEX_%' ORDER BY id DESC LIMIT 1"],
    ['contratos', "SELECT id, descricao FROM contratos WHERE descricao LIKE 'TESTE_INTEGRACAO_CODEX_%' ORDER BY id DESC LIMIT 1"],
    ['contrato', "SELECT id, tipo, modalidade FROM contrato ORDER BY id DESC LIMIT 1"],
    ['auditoria', "SELECT id, valor_novo FROM auditoria WHERE valor_novo LIKE 'TESTE_INTEGRACAO_CODEX_%' ORDER BY id DESC LIMIT 1"],
    ['historico_alteracao', "SELECT id, descricao_resumida FROM historico_alteracao WHERE descricao_resumida LIKE 'TESTE_INTEGRACAO_CODEX_%' ORDER BY id DESC LIMIT 1"],
    ['aprovacao', "SELECT id, justificativa FROM aprovacao WHERE justificativa LIKE 'TESTE_INTEGRACAO_CODEX_%' ORDER BY id DESC LIMIT 1"],
    ['notificacao', "SELECT id, mensagem FROM notificacao WHERE mensagem LIKE 'TESTE_INTEGRACAO_CODEX_%' ORDER BY id DESC LIMIT 1"],
    ['interacao', "SELECT id, observacoes FROM interacao WHERE observacoes LIKE 'TESTE_INTEGRACAO_CODEX_%' ORDER BY id DESC LIMIT 1"],
  ];

  for (const [table, sql] of queries) {
    const result = await client.query(sql);
    console.log(`${table}:`, result.rows[0] ?? 'não encontrado');
  }

  await client.end();
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
