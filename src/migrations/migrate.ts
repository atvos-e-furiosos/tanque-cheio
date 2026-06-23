import { query, pool } from '../config/connection';
import bcrypt from 'bcrypt';

// arquivo que cria as tabelas. pode rodar de novo sem medo, todas tem IF NOT EXISTS.
/* eslint-disable @typescript-eslint/no-require-imports */

const runMigrations = async () => {
  try {
    // 01 - usuario
    // quem usa o sistema. usuario novo entra como pendente ate um admin aprovar.
    await query(`
      CREATE TABLE IF NOT EXISTS usuario (
        id            SERIAL PRIMARY KEY,
        nome          VARCHAR(255) NOT NULL,
        email         VARCHAR(255) NOT NULL UNIQUE,
        senha_hash    VARCHAR(255) NOT NULL,
        perfil        VARCHAR(50)  NOT NULL,
        status        VARCHAR(50)  NOT NULL DEFAULT 'pendente',
        aprovado_por  INTEGER REFERENCES usuario(id),
        aprovado_em   TIMESTAMP,
        criado_em     TIMESTAMP NOT NULL DEFAULT NOW(),
        atualizado_em TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `);
    console.log('01 usuario');

    const usuariosPadrao = [
      {
        nome: process.env.DEFAULT_ADMIN_NAME ?? 'Usuario Administrador',
        email: process.env.DEFAULT_ADMIN_EMAIL ?? 'administrador@atvos.com',
        senha: process.env.DEFAULT_ADMIN_PASSWORD ?? 'admin123',
        perfil: 'administrador',
      },
      {
        nome: process.env.DEFAULT_COORDENADOR_NAME ?? 'Usuario Coordenador',
        email: process.env.DEFAULT_COORDENADOR_EMAIL ?? 'coordenador@atvos.com',
        senha: process.env.DEFAULT_COORDENADOR_PASSWORD ?? 'coordenador123',
        perfil: 'coordenador',
      },
      {
        nome: process.env.DEFAULT_OPERADOR_NAME ?? 'Usuario Operador',
        email: process.env.DEFAULT_OPERADOR_EMAIL ?? 'operador@atvos.com',
        senha: process.env.DEFAULT_OPERADOR_PASSWORD ?? 'operador123',
        perfil: 'operador',
      },
    ];

    for (const usuario of usuariosPadrao) {
      const senhaHash = await bcrypt.hash(usuario.senha, 10);
      await query(
        `INSERT INTO usuario (nome, email, senha_hash, perfil, status)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (email) DO UPDATE
            SET nome = EXCLUDED.nome,
                senha_hash = EXCLUDED.senha_hash,
                perfil = EXCLUDED.perfil,
                status = EXCLUDED.status,
                atualizado_em = NOW()`,
        [
          usuario.nome,
          usuario.email,
          senhaHash,
          usuario.perfil,
          'ativo',
        ],
      );
    }
    console.log('01b usuarios padrao');

    // 02 - parceiro
    // os produtor rural. nao apaga de verdade, so marca como deletado pra nao perder o historico.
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
        responsavel_id      INTEGER REFERENCES usuario(id),
        criado_por          INTEGER REFERENCES usuario(id),
        criado_em           TIMESTAMP NOT NULL DEFAULT NOW(),
        atualizado_em       TIMESTAMP NOT NULL DEFAULT NOW(),
        deletado            BOOLEAN NOT NULL DEFAULT FALSE,
        deletado_em         TIMESTAMP,
        deletado_por        INTEGER REFERENCES usuario(id)
      )
    `);
    console.log('02 parceiro');

    // 03 - fornecedor
    // as empresas que fornecem. delete tambem eh soh flag, igual o parceiro.
    await query(`
      CREATE TABLE IF NOT EXISTS fornecedores (
        id                  SERIAL PRIMARY KEY,
        nome                VARCHAR(255),
        nome_empresa        VARCHAR(255),
        sigla_empresa       VARCHAR(50),
        cpf                 VARCHAR(14),
        cnpj                VARCHAR(18) UNIQUE,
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
        responsavel_id      INTEGER REFERENCES usuario(id),
        criado_por          INTEGER REFERENCES usuario(id),
        criado_em           TIMESTAMP NOT NULL DEFAULT NOW(),
        atualizado_em       TIMESTAMP NOT NULL DEFAULT NOW(),
        deletado            BOOLEAN NOT NULL DEFAULT FALSE,
        deletado_em         TIMESTAMP,
        deletado_por        INTEGER REFERENCES usuario(id)
      )
    `);
    await query('ALTER TABLE fornecedores ADD COLUMN IF NOT EXISTS nome VARCHAR(255)');
    console.log('03 fornecedor');

    // 04 - sessao
    // guarda o login. se apagar o usuario, a sessao some junto (CASCADE).
    await query(`
      CREATE TABLE IF NOT EXISTS sessao (
        id            SERIAL PRIMARY KEY,
        usuario_id    INTEGER NOT NULL REFERENCES usuario(id),
        session_token VARCHAR(512) NOT NULL UNIQUE,
        criado_em     TIMESTAMP NOT NULL DEFAULT NOW(),
        expira_em     TIMESTAMP NOT NULL,
        ultimo_acesso TIMESTAMP,
        ip_origem     VARCHAR(45)
      )
    `);
    console.log('04 sessao');

    // 05 - auditoria
    // salva tudo que muda: quem mexeu, em qual tabela, o que era antes e o que virou.
    await query(`
      CREATE TABLE IF NOT EXISTS auditoria (
        id              SERIAL PRIMARY KEY,
        usuario_id      INTEGER REFERENCES usuario(id),
        tabela_afetada  VARCHAR(100) NOT NULL,
        registro_id     INTEGER NOT NULL,
        campo_alterado  VARCHAR(100),
        valor_anterior  TEXT,
        valor_novo      TEXT,
        operacao        VARCHAR(20) NOT NULL,
        criado_em       TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `);
    console.log('05 auditoria');

    // 06 - historico_alteracao
    // parecido com auditoria mas ja com texto pronto pra mostrar na tela.
    await query(`
      CREATE TABLE IF NOT EXISTS historico_alteracao (
        id                 SERIAL PRIMARY KEY,
        auditoria_id       INTEGER REFERENCES auditoria(id),
        entidade_tipo      VARCHAR(100) NOT NULL,
        entidade_id        INTEGER NOT NULL,
        descricao_resumida TEXT,
        criado_em          TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `);
    console.log('06 historico_alteracao');

    // 07 - contrato
    // serve pra parceiro e pra fornecedor. o campo entidade_tipo diz qual dos dois.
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
        criado_por    INTEGER REFERENCES usuario(id),
        criado_em     TIMESTAMP NOT NULL DEFAULT NOW(),
        atualizado_em TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `);
    console.log('07 contrato');

    // 08 - alteracao
    // quando alguem pede pra mudar um cadastro cai aqui. os campos novos vao em json.
    await query(`
      CREATE TABLE IF NOT EXISTS alteracao (
        id               SERIAL PRIMARY KEY,
        entidade_tipo    VARCHAR(100) NOT NULL,
        entidade_id      INTEGER NOT NULL,
        solicitante_id   INTEGER REFERENCES usuario(id),
        campos_alterados JSON,
        status           VARCHAR(50) NOT NULL DEFAULT 'pendente',
        criado_em        TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `);
    console.log('08 alteracao');

    // 09 - aprovacao
    // o coordenador aprova ou recusa. salvo os dados antigos e os novos pra dar pra comparar.
    await query(`
      CREATE TABLE IF NOT EXISTS aprovacao (
        id                SERIAL PRIMARY KEY,
        tipo_solicitacao  VARCHAR(100),
        entidade_tipo     VARCHAR(100),
        entidade_id       INTEGER NOT NULL,
        solicitante_id    INTEGER REFERENCES usuario(id),
        decisor_id        INTEGER REFERENCES usuario(id),
        dados_anteriores  JSON,
        dados_novos       JSON,
        status            VARCHAR(50) NOT NULL DEFAULT 'pendente',
        justificativa     TEXT,
        solicitado_em     TIMESTAMP NOT NULL DEFAULT NOW(),
        decidido_em       TIMESTAMP
      )
    `);
    console.log('09 aprovacao');

    // 09b - solicitacoes
    // fluxo novo usado pela tela de solicitacoes e pela API /aprovacoes.
    await query(`
      CREATE TABLE IF NOT EXISTS solicitacoes (
        id SERIAL PRIMARY KEY,
        titulo VARCHAR(255) NOT NULL,
        descricao TEXT,
        status VARCHAR(20) NOT NULL DEFAULT 'PENDENTE',
        dados_alteracao JSONB,
        alteracoes_aplicadas JSONB,
        justificativa TEXT,
        aprovador_id INTEGER,
        decidido_em TIMESTAMP,
        criado_em TIMESTAMP NOT NULL DEFAULT NOW(),
        atualizado_em TIMESTAMP NOT NULL DEFAULT NOW(),
        CONSTRAINT solicitacoes_status_check
          CHECK (status IN ('PENDENTE', 'APROVADA', 'REJEITADA'))
      )
    `);
    console.log('09b solicitacoes');

    // 10 - notificacao
    // aviso pro usuario. enquanto ele nao abre, lida_em fica null.
    await query(`
      CREATE TABLE IF NOT EXISTS notificacao (
        id              SERIAL PRIMARY KEY,
        destinatario_id INTEGER REFERENCES usuario(id),
        aprovacao_id    INTEGER REFERENCES aprovacao(id),
        titulo          VARCHAR(255) NOT NULL DEFAULT 'Nova notificacao',
        tipo            VARCHAR(50) NOT NULL DEFAULT 'geral',
        mensagem        TEXT NOT NULL,
        lida            BOOLEAN NOT NULL DEFAULT FALSE,
        criado_em       TIMESTAMP NOT NULL DEFAULT NOW(),
        lida_em         TIMESTAMP,
        email_destinatario VARCHAR(255),
        email_status    VARCHAR(50) NOT NULL DEFAULT 'skipped',
        email_enviado_em TIMESTAMP
      )
    `);
    await query(`
      ALTER TABLE notificacao
        ADD COLUMN IF NOT EXISTS titulo VARCHAR(255) NOT NULL DEFAULT 'Nova notificacao',
        ADD COLUMN IF NOT EXISTS tipo VARCHAR(50) NOT NULL DEFAULT 'geral',
        ADD COLUMN IF NOT EXISTS email_destinatario VARCHAR(255),
        ADD COLUMN IF NOT EXISTS email_status VARCHAR(50) NOT NULL DEFAULT 'skipped',
        ADD COLUMN IF NOT EXISTS email_enviado_em TIMESTAMP
    `);
    console.log('10 notificacao');

    // 11 - interacao
    // anota visita, ligacao, reuniao, etc. usa entidade_tipo igual o contrato.
    await query(`
      CREATE TABLE IF NOT EXISTS interacao (
        id             SERIAL PRIMARY KEY,
        entidade_tipo  VARCHAR(100) NOT NULL,
        entidade_id    INTEGER NOT NULL,
        autor_id       INTEGER REFERENCES usuario(id),
        data_interacao TIMESTAMP NOT NULL,
        tipo           VARCHAR(100),
        observacoes    TEXT,
        criado_em      TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `);
    console.log('11 interacao');

    // 12 - fornecedor_parceiro
    // tabela do meio pra ligar fornecedor com parceiro (N pra N). o UNIQUE eh pra nao duplicar par.
    await query(`
      CREATE TABLE IF NOT EXISTS fornecedor_parceiro (
        id            SERIAL PRIMARY KEY,
        fornecedor_id INTEGER NOT NULL REFERENCES fornecedores(id),
        parceiro_id   INTEGER NOT NULL REFERENCES parceiro(id),
        criado_em     TIMESTAMP NOT NULL DEFAULT NOW(),
        UNIQUE (fornecedor_id, parceiro_id)
      )
    `);
    console.log('12 fornecedor_parceiro');

    console.log('\n ok!');
  } catch (error) {
    console.error(' erro:', error);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
};

runMigrations();
