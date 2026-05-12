import { query, pool } from '../config/database';

// Migration do banco "Atvos e Furiosos". Cria as 12 tabelas, os índices e os
// triggers de uma vez. Pode rodar quantas vezes precisar: nada é recriado nem
// apagado se já existir, então roda 1x ou 500x dá no mesmo.

const runMigrations = async () => {
  try {
    // -------------------------------------------------------------------------
    // TABELAS
    // A ordem importa: várias FK apontam pra "usuario", então ela vai primeiro.
    // Depois disso o resto pode entrar na ordem que for, desde que toda FK
    // encontre a tabela referenciada já criada.
    // -------------------------------------------------------------------------

    // Quem usa o sistema. "perfil" guarda coordenador ou gerente. "aprovado_por"
    // é auto-referência porque um usuário aprova o cadastro do outro.
    await query(`
      CREATE TABLE IF NOT EXISTS usuario (
        id            SERIAL PRIMARY KEY,
        nome          VARCHAR(255) NOT NULL,
        email         VARCHAR(255) NOT NULL UNIQUE,
        senha_hash    VARCHAR(255) NOT NULL,
        perfil        VARCHAR(50)  NOT NULL,
        status        VARCHAR(50)  NOT NULL DEFAULT 'pendente',
        aprovado_por  INTEGER REFERENCES usuario(id) ON DELETE SET NULL,
        aprovado_em   TIMESTAMP,
        criado_em     TIMESTAMP NOT NULL DEFAULT NOW(),
        atualizado_em TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `);
    console.log('✅ Tabela usuario');

    // Produtores rurais com contrato. Soft delete pelas três colunas
    // "deletado / deletado_em / deletado_por": o registro nunca some de
    // verdade, fica marcado como removido.
    await query(`
      CREATE TABLE IF NOT EXISTS parceiro (
        id                  SERIAL PRIMARY KEY,
        nome                VARCHAR(255),
        cpf                 VARCHAR(14),
        cnpj                VARCHAR(18),
        telefone            VARCHAR(20),
        email               VARCHAR(255),
        cidade              VARCHAR(100),
        estado              VARCHAR(50),
        unidade             VARCHAR(100),
        fazenda             VARCHAR(100),
        area_contratada     FLOAT,
        area_potencial      FLOAT,
        modalidade_contrato VARCHAR(100),
        top15               BOOLEAN NOT NULL DEFAULT FALSE,
        relevancia_area     FLOAT,
        acesso_portal       BOOLEAN NOT NULL DEFAULT FALSE,
        nome_portal         VARCHAR(255),
        data_nascimento     DATE,
        observacoes         TEXT,
        status              VARCHAR(50) NOT NULL DEFAULT 'ativo',
        responsavel_id      INTEGER REFERENCES usuario(id) ON DELETE SET NULL,
        criado_por          INTEGER REFERENCES usuario(id) ON DELETE SET NULL,
        criado_em           TIMESTAMP NOT NULL DEFAULT NOW(),
        atualizado_em       TIMESTAMP NOT NULL DEFAULT NOW(),
        deletado            BOOLEAN NOT NULL DEFAULT FALSE,
        deletado_em         TIMESTAMP,
        deletado_por        INTEGER REFERENCES usuario(id) ON DELETE SET NULL
      )
    `);
    console.log('✅ Tabela parceiro');

    // Empresas que abastecem a operação. Mesma lógica de soft delete do
    // parceiro, mais campos próprios de fornecedor (BP, código, sigla, etc).
    await query(`
      CREATE TABLE IF NOT EXISTS fornecedor (
        id                  SERIAL PRIMARY KEY,
        nome_empresa        VARCHAR(255),
        sigla_empresa       VARCHAR(50),
        cpf                 VARCHAR(14),
        cnpj                VARCHAR(18),
        telefone            VARCHAR(20),
        email               VARCHAR(255),
        cidade              VARCHAR(100),
        estado              VARCHAR(50),
        unidade             VARCHAR(100),
        instancia           VARCHAR(100),
        embaixador_unidade  VARCHAR(255),
        nome_contrato       VARCHAR(255),
        bp                  VARCHAR(100),
        codigo_fornecedor   VARCHAR(100),
        data_nascimento     DATE,
        modalidade_contrato VARCHAR(100),
        meta_acordada       FLOAT,
        volume_fornecimento FLOAT,
        status              VARCHAR(50) NOT NULL DEFAULT 'ativo',
        responsavel_id      INTEGER REFERENCES usuario(id) ON DELETE SET NULL,
        criado_por          INTEGER REFERENCES usuario(id) ON DELETE SET NULL,
        criado_em           TIMESTAMP NOT NULL DEFAULT NOW(),
        atualizado_em       TIMESTAMP NOT NULL DEFAULT NOW(),
        deletado            BOOLEAN NOT NULL DEFAULT FALSE,
        deletado_em         TIMESTAMP,
        deletado_por        INTEGER REFERENCES usuario(id) ON DELETE SET NULL
      )
    `);
    console.log('✅ Tabela fornecedor');

    // Sessão de login ativa. ON DELETE CASCADE no usuario_id: se o usuário for
    // removido, as sessões dele somem junto (não faz sentido manter).
    await query(`
      CREATE TABLE IF NOT EXISTS sessao (
        id            SERIAL PRIMARY KEY,
        usuario_id    INTEGER NOT NULL REFERENCES usuario(id) ON DELETE CASCADE,
        session_token VARCHAR(512) NOT NULL UNIQUE,
        criado_em     TIMESTAMP NOT NULL DEFAULT NOW(),
        expira_em     TIMESTAMP NOT NULL,
        ultimo_acesso TIMESTAMP,
        ip_origem     VARCHAR(45)
      )
    `);
    console.log('✅ Tabela sessao');

    // Log cru de toda mudança em qualquer tabela. Guarda valor antes e depois
    // pra rastrear quem mexeu no quê. ON DELETE SET NULL no usuario porque o
    // log precisa sobreviver mesmo se a conta for deletada.
    await query(`
      CREATE TABLE IF NOT EXISTS auditoria (
        id              SERIAL PRIMARY KEY,
        usuario_id      INTEGER REFERENCES usuario(id) ON DELETE SET NULL,
        tabela_afetada  VARCHAR(100) NOT NULL,
        registro_id     INTEGER NOT NULL,
        campo_alterado  VARCHAR(100),
        valor_anterior  TEXT,
        valor_novo      TEXT,
        operacao        VARCHAR(20) NOT NULL,
        criado_em       TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `);
    console.log('✅ Tabela auditoria');

    // A auditoria já mastigada pra UI: texto curto pronto pra renderizar na
    // timeline da tela do usuário, sem precisar interpretar campo a campo.
    await query(`
      CREATE TABLE IF NOT EXISTS historico_alteracao (
        id                 SERIAL PRIMARY KEY,
        auditoria_id       INTEGER REFERENCES auditoria(id) ON DELETE SET NULL,
        entidade_tipo      VARCHAR(100) NOT NULL,
        entidade_id        INTEGER NOT NULL,
        descricao_resumida TEXT,
        criado_em          TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `);
    console.log('✅ Tabela historico_alteracao');

    // Vínculo formal com parceiro ou fornecedor. entidade_tipo + entidade_id
    // formam uma FK polimórfica: como aponta pra duas tabelas diferentes, não
    // dá pra usar FK real do Postgres, a aplicação que garante a consistência.
    await query(`
      CREATE TABLE IF NOT EXISTS contrato (
        id            SERIAL PRIMARY KEY,
        tipo          VARCHAR(100),
        modalidade    VARCHAR(100),
        entidade_tipo VARCHAR(100),
        entidade_id   INTEGER NOT NULL,
        data_inicio   DATE,
        data_fim      DATE,
        status        VARCHAR(50) NOT NULL DEFAULT 'ativo',
        criado_por    INTEGER REFERENCES usuario(id) ON DELETE SET NULL,
        criado_em     TIMESTAMP NOT NULL DEFAULT NOW(),
        atualizado_em TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `);
    console.log('✅ Tabela contrato');

    // Pedido de alteração feito por um usuário. campos_alterados guarda o diff
    // em JSON (chave: valor novo) pra mostrar exatamente o que mudou.
    await query(`
      CREATE TABLE IF NOT EXISTS alteracao (
        id               SERIAL PRIMARY KEY,
        entidade_tipo    VARCHAR(100) NOT NULL,
        entidade_id      INTEGER NOT NULL,
        solicitante_id   INTEGER REFERENCES usuario(id) ON DELETE SET NULL,
        campos_alterados JSON,
        status           VARCHAR(50) NOT NULL DEFAULT 'pendente',
        criado_em        TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `);
    console.log('✅ Tabela alteracao');

    // Workflow pra coordenador autorizar (ou negar) uma mudança. Os dois
    // snapshots em JSON, dados_anteriores e dados_novos, deixam a tela de
    // revisão exibir o lado-a-lado sem precisar consultar a auditoria.
    await query(`
      CREATE TABLE IF NOT EXISTS aprovacao (
        id                SERIAL PRIMARY KEY,
        tipo_solicitacao  VARCHAR(100),
        entidade_tipo     VARCHAR(100),
        entidade_id       INTEGER NOT NULL,
        solicitante_id    INTEGER REFERENCES usuario(id) ON DELETE SET NULL,
        decisor_id        INTEGER REFERENCES usuario(id) ON DELETE SET NULL,
        dados_anteriores  JSON,
        dados_novos       JSON,
        status            VARCHAR(50) NOT NULL DEFAULT 'pendente',
        justificativa     TEXT,
        solicitado_em     TIMESTAMP NOT NULL DEFAULT NOW(),
        decidido_em       TIMESTAMP
      )
    `);
    console.log('✅ Tabela aprovacao');

    // Caixa de avisos dos usuários. aprovacao_id é nullable porque nem toda
    // notificação vem de um pedido de aprovação. lida_em fica null até o
    // usuário abrir a notificação.
    await query(`
      CREATE TABLE IF NOT EXISTS notificacao (
        id              SERIAL PRIMARY KEY,
        destinatario_id INTEGER REFERENCES usuario(id) ON DELETE CASCADE,
        aprovacao_id    INTEGER REFERENCES aprovacao(id) ON DELETE SET NULL,
        mensagem        TEXT NOT NULL,
        lida            BOOLEAN NOT NULL DEFAULT FALSE,
        criado_em       TIMESTAMP NOT NULL DEFAULT NOW(),
        lida_em         TIMESTAMP
      )
    `);
    console.log('✅ Tabela notificacao');

    // Histórico de contatos: visitas, ligações, reuniões, e-mails. Como
    // serve tanto pra parceiro quanto pra fornecedor, usa o mesmo padrão
    // polimórfico do contrato.
    await query(`
      CREATE TABLE IF NOT EXISTS interacao (
        id             SERIAL PRIMARY KEY,
        entidade_tipo  VARCHAR(100) NOT NULL,
        entidade_id    INTEGER NOT NULL,
        autor_id       INTEGER REFERENCES usuario(id) ON DELETE SET NULL,
        data_interacao TIMESTAMP NOT NULL,
        tipo           VARCHAR(100),
        observacoes    TEXT,
        criado_em      TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `);
    console.log('✅ Tabela interacao');

    // Tabela de junção do relacionamento N:N entre fornecedor e parceiro.
    // O UNIQUE impede cadastrar o mesmo par duas vezes.
    await query(`
      CREATE TABLE IF NOT EXISTS fornecedor_parceiro (
        id            SERIAL PRIMARY KEY,
        fornecedor_id INTEGER NOT NULL REFERENCES fornecedor(id) ON DELETE CASCADE,
        parceiro_id   INTEGER NOT NULL REFERENCES parceiro(id) ON DELETE CASCADE,
        criado_em     TIMESTAMP NOT NULL DEFAULT NOW(),
        UNIQUE (fornecedor_id, parceiro_id)
      )
    `);
    console.log('✅ Tabela fornecedor_parceiro');

    // -------------------------------------------------------------------------
    // ÍNDICES
    // Cobrem os campos que mais aparecem em WHERE: status, FKs e
    // identificadores (CPF, CNPJ, email, token). Os dois GIN servem pra
    // busca textual em português nos nomes (bem mais rápido que LIKE '%x%'
    // pra esse caso).
    // -------------------------------------------------------------------------

    await query(`CREATE INDEX IF NOT EXISTS idx_parceiro_status        ON parceiro(status)`);
    await query(`CREATE INDEX IF NOT EXISTS idx_parceiro_responsavel   ON parceiro(responsavel_id)`);
    await query(`CREATE INDEX IF NOT EXISTS idx_parceiro_cpf           ON parceiro(cpf)`);
    await query(`CREATE INDEX IF NOT EXISTS idx_parceiro_cnpj          ON parceiro(cnpj)`);
    await query(`CREATE INDEX IF NOT EXISTS idx_parceiro_email         ON parceiro(email)`);
    await query(`CREATE INDEX IF NOT EXISTS idx_parceiro_nome_gin      ON parceiro USING GIN (to_tsvector('portuguese', nome))`);

    await query(`CREATE INDEX IF NOT EXISTS idx_fornecedor_status      ON fornecedor(status)`);
    await query(`CREATE INDEX IF NOT EXISTS idx_fornecedor_responsavel ON fornecedor(responsavel_id)`);
    await query(`CREATE INDEX IF NOT EXISTS idx_fornecedor_cpf         ON fornecedor(cpf)`);
    await query(`CREATE INDEX IF NOT EXISTS idx_fornecedor_cnpj        ON fornecedor(cnpj)`);
    await query(`CREATE INDEX IF NOT EXISTS idx_fornecedor_email       ON fornecedor(email)`);
    await query(`CREATE INDEX IF NOT EXISTS idx_fornecedor_codigo      ON fornecedor(codigo_fornecedor)`);
    await query(`CREATE INDEX IF NOT EXISTS idx_fornecedor_nome_gin    ON fornecedor USING GIN (to_tsvector('portuguese', nome_empresa))`);

    await query(`CREATE INDEX IF NOT EXISTS idx_sessao_usuario         ON sessao(usuario_id)`);
    await query(`CREATE INDEX IF NOT EXISTS idx_sessao_token           ON sessao(session_token)`);

    await query(`CREATE INDEX IF NOT EXISTS idx_auditoria_usuario      ON auditoria(usuario_id)`);
    await query(`CREATE INDEX IF NOT EXISTS idx_auditoria_tabela       ON auditoria(tabela_afetada, registro_id)`);

    await query(`CREATE INDEX IF NOT EXISTS idx_aprovacao_status       ON aprovacao(status)`);
    await query(`CREATE INDEX IF NOT EXISTS idx_aprovacao_solicitante  ON aprovacao(solicitante_id)`);
    await query(`CREATE INDEX IF NOT EXISTS idx_aprovacao_decisor      ON aprovacao(decisor_id)`);

    await query(`CREATE INDEX IF NOT EXISTS idx_notificacao_dest       ON notificacao(destinatario_id)`);
    await query(`CREATE INDEX IF NOT EXISTS idx_notificacao_lida       ON notificacao(lida)`);

    await query(`CREATE INDEX IF NOT EXISTS idx_interacao_entidade     ON interacao(entidade_tipo, entidade_id)`);
    await query(`CREATE INDEX IF NOT EXISTS idx_interacao_autor        ON interacao(autor_id)`);

    await query(`CREATE INDEX IF NOT EXISTS idx_contrato_entidade      ON contrato(entidade_tipo, entidade_id)`);
    await query(`CREATE INDEX IF NOT EXISTS idx_contrato_status        ON contrato(status)`);

    console.log('✅ Índices criados/verificados');

    // -------------------------------------------------------------------------
    // FUNÇÃO + TRIGGERS de atualizado_em
    // A função abaixo escreve NOW() na coluna atualizado_em sempre que o
    // registro sofrer UPDATE. Cada uma das 4 tabelas que tem essa coluna
    // ganha um trigger que chama a função no BEFORE UPDATE. Assim a
    // aplicação nunca precisa lembrar de setar essa data na mão.
    // -------------------------------------------------------------------------

    await query(`
      CREATE OR REPLACE FUNCTION fn_set_updated_at()
      RETURNS TRIGGER AS $$
      BEGIN
        NEW.atualizado_em = NOW();
        RETURN NEW;
      END;
      $$ LANGUAGE plpgsql
    `);

    // Postgres < 14 não tem CREATE OR REPLACE TRIGGER, então pra ser
    // idempotente o jeito é dropar antes e recriar.
    const triggers = [
      { name: 'trg_usuario_updated_at',    table: 'usuario' },
      { name: 'trg_parceiro_updated_at',   table: 'parceiro' },
      { name: 'trg_fornecedor_updated_at', table: 'fornecedor' },
      { name: 'trg_contrato_updated_at',   table: 'contrato' },
    ];

    for (const t of triggers) {
      await query(`DROP TRIGGER IF EXISTS ${t.name} ON ${t.table}`);
      await query(`
        CREATE TRIGGER ${t.name}
        BEFORE UPDATE ON ${t.table}
        FOR EACH ROW EXECUTE FUNCTION fn_set_updated_at()
      `);
    }

    console.log('✅ Função fn_set_updated_at e 4 triggers configurados');

    console.log('\n🎉 Migrações concluídas com sucesso!');
  } catch (error) {
    console.error('❌ Erro nas migrações:', error);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
};

runMigrations();
