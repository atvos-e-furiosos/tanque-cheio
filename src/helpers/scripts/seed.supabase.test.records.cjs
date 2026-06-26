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
const marker = `TESTE_INTEGRACAO_CODEX_${new Date().toISOString().replace(/[-:.TZ]/g, '').slice(0, 14)}`;

async function tableExists(client, tableName) {
  const result = await client.query(
    "select to_regclass($1) as table_name",
    [`public.${tableName}`],
  );
  return Boolean(result.rows[0]?.table_name);
}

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
  await client.query('BEGIN');

  try {
    const inserted = [];

    const usuario = await client.query(
      `INSERT INTO usuario (nome, email, senha_hash, perfil, status)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      [
        `${marker} - Usuário teste`,
        `${marker.toLowerCase()}@teste.local`,
        'hash_teste_nao_usar_em_producao',
        'administrador',
        'aprovado',
      ],
    );
    const usuarioId = usuario.rows[0].id;
    inserted.push({ tabela: 'usuario', id: usuarioId });

    const parceiro = await client.query(
      `INSERT INTO parceiro
        (nome, cpf, telefone, email, cidade, estado, unidade, fazenda, observacoes, criado_por)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING id`,
      [
        `${marker} - Parceiro teste`,
        '00000000000',
        '11999990000',
        `${marker.toLowerCase()}-parceiro@teste.local`,
        'São Paulo',
        'SP',
        'Unidade teste',
        'Fazenda teste',
        `Registro criado para validar persistência no Supabase: ${marker}`,
        usuarioId,
      ],
    );
    const parceiroId = parceiro.rows[0].id;
    inserted.push({ tabela: 'parceiro', id: parceiroId });

    const fornecedor = await client.query(
      `INSERT INTO fornecedores
        (nome, nome_empresa, sigla_empresa, cnpj, telefone, email, endereco, cidade, estado,
         categoria, valor_contrato, ativo, nome_contrato, codigo_fornecedor, criado_por)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, true, $12, $13, $14)
       RETURNING id`,
      [
        `${marker} - Fornecedor teste`,
        `${marker} - Empresa teste`,
        'TST',
        String(Date.now()).slice(-14).padStart(14, '0'),
        '11999991111',
        `${marker.toLowerCase()}-fornecedor@teste.local`,
        'Rua de Teste, 123',
        'São Paulo',
        'SP',
        'teste',
        1000,
        `${marker} - Contrato fornecedor`,
        marker,
        usuarioId,
      ],
    );
    const fornecedorId = fornecedor.rows[0].id;
    inserted.push({ tabela: 'fornecedores', id: fornecedorId });

    const contrato = await client.query(
      `INSERT INTO contratos (fornecedor_id, descricao, valor, data_inicio, data_fim)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      [
        fornecedorId,
        `${marker} - Contrato teste persistido`,
        2500.75,
        '2026-01-01',
        '2026-12-31',
      ],
    );
    const contratoId = contrato.rows[0].id;
    inserted.push({ tabela: 'contratos', id: contratoId });

    if (await tableExists(client, 'contrato')) {
      const contratoSingular = await client.query(
        `INSERT INTO contrato (tipo, modalidade, entidade_tipo, entidade_id, data_inicio, data_fim, criado_por)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING id`,
        ['teste', 'validacao', 'fornecedor', fornecedorId, '2026-01-01', '2026-12-31', usuarioId],
      );
      inserted.push({ tabela: 'contrato', id: contratoSingular.rows[0].id });
    }

    const auditoria = await client.query(
      `INSERT INTO auditoria
        (usuario_id, tabela_afetada, registro_id, campo_alterado, valor_anterior, valor_novo, operacao)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id`,
      [
        usuarioId,
        'fornecedores',
        fornecedorId,
        'teste_persistencia',
        null,
        marker,
        'TESTE',
      ],
    );
    const auditoriaId = auditoria.rows[0].id;
    inserted.push({ tabela: 'auditoria', id: auditoriaId });

    const historico = await client.query(
      `INSERT INTO historico_alteracao
        (auditoria_id, entidade_tipo, entidade_id, descricao_resumida)
       VALUES ($1, $2, $3, $4)
       RETURNING id`,
      [
        auditoriaId,
        'fornecedor',
        fornecedorId,
        `${marker} - Histórico criado para comprovar teste no Supabase`,
      ],
    );
    inserted.push({ tabela: 'historico_alteracao', id: historico.rows[0].id });

    const aprovacao = await client.query(
      `INSERT INTO aprovacao
        (tipo_solicitacao, entidade_tipo, entidade_id, solicitante_id, dados_anteriores, dados_novos, status, justificativa)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id`,
      [
        'teste',
        'fornecedor',
        fornecedorId,
        usuarioId,
        JSON.stringify({ estado: 'antes do teste' }),
        JSON.stringify({ marker }),
        'pendente',
        `${marker} - Aprovação criada para teste`,
      ],
    );
    const aprovacaoId = aprovacao.rows[0].id;
    inserted.push({ tabela: 'aprovacao', id: aprovacaoId });

    const notificacao = await client.query(
      `INSERT INTO notificacao (destinatario_id, aprovacao_id, mensagem)
       VALUES ($1, $2, $3)
       RETURNING id`,
      [
        usuarioId,
        aprovacaoId,
        `${marker} - Notificação criada para teste de persistência`,
      ],
    );
    inserted.push({ tabela: 'notificacao', id: notificacao.rows[0].id });

    const interacao = await client.query(
      `INSERT INTO interacao
        (entidade_tipo, entidade_id, autor_id, data_interacao, tipo, observacoes)
       VALUES ($1, $2, $3, NOW(), $4, $5)
       RETURNING id`,
      [
        'fornecedor',
        fornecedorId,
        usuarioId,
        'teste',
        `${marker} - Interação criada para validar registro no banco`,
      ],
    );
    inserted.push({ tabela: 'interacao', id: interacao.rows[0].id });

    await client.query('COMMIT');

    console.log('Marker:', marker);
    console.log('Registros criados:');
    for (const row of inserted) {
      console.log(`- ${row.tabela}: id ${row.id}`);
    }
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error('Falha ao inserir registros de teste.');
  console.error(error.message);
  process.exit(1);
});
