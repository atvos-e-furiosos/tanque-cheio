import { query, pool } from '../config/database';

// migration do banco. pode rodar quantas vezes quiser, nada quebra nem é apagado.

const runMigrations = async () => {
  try {
    // usuarios do sistema. cadastro novo fica pendente até alguem aprovar.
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
    console.log('usuario');

    // produtores rurais com contrato. delete aqui é só uma flag, o registro fica salvo.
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
    console.log('parceiro');

    // empresas fornecedoras. mesma ideia de delete do parceiro.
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
    console.log('fornecedor');

    // sessao de login. se apagar o usuario, a sessao some junto.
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
    console.log('sessao');

    // log bruto de toda mudança no banco: quem fez, no quê, antes e depois.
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
    console.log('auditoria');

    // mesmo conteúdo da auditoria, só que já em texto pra mostrar na tela.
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
    console.log('historico_alteracao');

    // contrato vale tanto pra parceiro quanto pra fornecedor. entidade_tipo diz qual.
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
    console.log('contrato');

    // pedido de mudança num cadastro. os campos novos ficam em json.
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
    console.log('alteracao');

    // coordenador aprova ou nega o pedido. guarda os dois lados pra comparar.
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
    console.log('aprovacao');

    // aviso pro usuario. lida_em fica null até alguem abrir.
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
    console.log('notificacao');

    // visita, ligação, reunião, e-mail. mesmo esquema do contrato pra apontar pra parceiro ou fornecedor.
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
    console.log('interacao');

    // liga fornecedor com parceiro (N pra N). UNIQUE pra não duplicar par.
    await query(`
      CREATE TABLE IF NOT EXISTS fornecedor_parceiro (
        id            SERIAL PRIMARY KEY,
        fornecedor_id INTEGER NOT NULL REFERENCES fornecedor(id) ON DELETE CASCADE,
        parceiro_id   INTEGER NOT NULL REFERENCES parceiro(id) ON DELETE CASCADE,
        criado_em     TIMESTAMP NOT NULL DEFAULT NOW(),
        UNIQUE (fornecedor_id, parceiro_id)
      )
    `);
    console.log('fornecedor_parceiro');

    // indices comuns: status, FKs, cpf/cnpj/email. GIN nos nomes pra busca textual em pt-br.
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

    console.log(' indices');

    // função que preenche atualizado_em sozinha quando o registro recebe um UPDATE.
    await query(`
      CREATE OR REPLACE FUNCTION fn_set_updated_at()
      RETURNS TRIGGER AS $$
      BEGIN
        NEW.atualizado_em = NOW();
        RETURN NEW;
      END;
      $$ LANGUAGE plpgsql
    `);

    // dropa antes de criar pra poder rodar de novo sem erro.
    await query(`DROP TRIGGER IF EXISTS trg_usuario_updated_at ON usuario`);
    await query(`
      CREATE TRIGGER trg_usuario_updated_at
      BEFORE UPDATE ON usuario
      FOR EACH ROW EXECUTE FUNCTION fn_set_updated_at()
    `);

    await query(`DROP TRIGGER IF EXISTS trg_parceiro_updated_at ON parceiro`);
    await query(`
      CREATE TRIGGER trg_parceiro_updated_at
      BEFORE UPDATE ON parceiro
      FOR EACH ROW EXECUTE FUNCTION fn_set_updated_at()
    `);

    await query(`DROP TRIGGER IF EXISTS trg_fornecedor_updated_at ON fornecedor`);
    await query(`
      CREATE TRIGGER trg_fornecedor_updated_at
      BEFORE UPDATE ON fornecedor
      FOR EACH ROW EXECUTE FUNCTION fn_set_updated_at()
    `);

    await query(`DROP TRIGGER IF EXISTS trg_contrato_updated_at ON contrato`);
    await query(`
      CREATE TRIGGER trg_contrato_updated_at
      BEFORE UPDATE ON contrato
      FOR EACH ROW EXECUTE FUNCTION fn_set_updated_at()
    `);

    console.log(' triggers');
    console.log('\n ok!');
  } catch (error) {
    console.error(' erro:', error);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
};

runMigrations();
