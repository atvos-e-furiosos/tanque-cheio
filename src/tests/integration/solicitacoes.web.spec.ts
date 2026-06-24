import request from 'supertest';
import { app } from '../../server';
import { pool } from '../../config/connection';

describe('Fluxo web de solicitacoes', () => {
  let solicitacaoId: number;

  beforeAll(async () => {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS usuario (
        id SERIAL PRIMARY KEY,
        nome VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        senha_hash VARCHAR(255) NOT NULL,
        perfil VARCHAR(50) NOT NULL,
        status VARCHAR(50) NOT NULL DEFAULT 'pendente'
      )
    `);
    await pool.query(`
      CREATE TABLE IF NOT EXISTS parceiro (
        id SERIAL PRIMARY KEY,
        nome VARCHAR(255),
        cpf VARCHAR(14),
        cnpj VARCHAR(18),
        telefone VARCHAR(20),
        email VARCHAR(255),
        cidade VARCHAR(100),
        estado VARCHAR(50),
        status VARCHAR(50) NOT NULL DEFAULT 'ativo',
        responsavel_id INTEGER,
        atualizado_em TIMESTAMP NOT NULL DEFAULT NOW(),
        deletado BOOLEAN NOT NULL DEFAULT FALSE
      )
    `);
    await pool.query(`
      CREATE TABLE IF NOT EXISTS aprovacao (
        id SERIAL PRIMARY KEY,
        entidade_id INTEGER NOT NULL,
        status VARCHAR(50) NOT NULL DEFAULT 'pendente'
      )
    `);
    await pool.query(`
      CREATE TABLE IF NOT EXISTS auditoria (
        id SERIAL PRIMARY KEY,
        usuario_id INTEGER,
        tabela_afetada VARCHAR(100) NOT NULL,
        registro_id INTEGER NOT NULL,
        campo_alterado VARCHAR(100),
        valor_anterior TEXT,
        valor_novo TEXT,
        operacao VARCHAR(20) NOT NULL,
        criado_em TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `);
    await pool.query(`
      CREATE TABLE IF NOT EXISTS notificacao (
        id SERIAL PRIMARY KEY,
        destinatario_id INTEGER REFERENCES usuario(id),
        aprovacao_id INTEGER REFERENCES aprovacao(id),
        titulo VARCHAR(255) NOT NULL DEFAULT 'Nova notificacao',
        tipo VARCHAR(50) NOT NULL DEFAULT 'geral',
        mensagem TEXT NOT NULL,
        lida BOOLEAN NOT NULL DEFAULT FALSE,
        criado_em TIMESTAMP NOT NULL DEFAULT NOW(),
        lida_em TIMESTAMP,
        email_destinatario VARCHAR(255),
        email_status VARCHAR(50) NOT NULL DEFAULT 'skipped',
        email_enviado_em TIMESTAMP
      )
    `);
    await pool.query(`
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
  });

  beforeEach(async () => {
    await pool.query('DELETE FROM notificacao WHERE destinatario_id IN (101)');
    await pool.query('DELETE FROM usuario WHERE id IN (101, 102)');
    await pool.query('DELETE FROM parceiro WHERE id = 910001');
    await pool.query('TRUNCATE TABLE solicitacoes RESTART IDENTITY');
    await pool.query(
      `INSERT INTO usuario (id, nome, email, senha_hash, perfil, status)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [101, 'Admin Teste', 'admin.web@teste.com', 'hash', 'administrador', 'ativo'],
    );
    await pool.query(
      `INSERT INTO usuario (id, nome, email, senha_hash, perfil, status)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [102, 'Coordenador Teste', 'coordenador.web@teste.com', 'hash', 'coordenador', 'ativo'],
    );
    await pool.query(
      `INSERT INTO parceiro (id, nome, cpf, telefone, email, cidade, estado, status, responsavel_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
      [910001, 'Parceiro Original', '12345678901', '11999999999', 'original@teste.com', 'Sao Paulo', 'SP', 'ativo', 101],
    );

    const result = await pool.query<{ id: number }>(
      `
        INSERT INTO solicitacoes (titulo, descricao, status, dados_alteracao)
        VALUES ($1, $2, $3, $4)
        RETURNING id
      `,
      [
        'Alteracao cadastral',
        'Atualizacao de contato solicitada pelo usuario',
        'PENDENTE',
        {
          solicitante: 'Joao Silva',
          tipo: 'Alteracao cadastral',
          contrato: 'Fazenda Santa Clara Ltda',
          responsavel: 'Ana Beatriz',
          comparacoes: [
            {
              campo: 'E-mail',
              atual: 'antigo@santaclara.com.br',
              solicitado: 'contato@santaclara.com.br',
            },
          ],
        },
      ],
    );

    solicitacaoId = result.rows[0].id;
  });

  afterAll(async () => {
    if (!pool.ended) {
      await pool.query('TRUNCATE TABLE solicitacoes RESTART IDENTITY');
      await pool.end();
    }
  });

  it('permite que admin acesse a listagem de solicitacoes', async () => {
    const response = await request(app)
      .get('/solicitacoes')
      .set('x-usuario-id', '1')
      .set('x-usuario-nome', 'Ana Beatriz')
      .set('x-usuario-perfil', 'administrador');

    expect(response.status).toBe(200);
    expect(response.text).toContain('Solicitacoes para analise');
    expect(response.text).toContain('Fazenda Santa Clara Ltda');
    expect(response.text).toContain(`/solicitacoes/${solicitacaoId}`);
  });

  it('exibe o atalho de solicitacoes na home para perfil autorizado', async () => {
    const response = await request(app)
      .get('/inicio')
      .set('x-usuario-id', '1')
      .set('x-usuario-nome', 'Ana Beatriz')
      .set('x-usuario-perfil', 'administrador');

    expect(response.status).toBe(200);
    expect(response.text).toContain('href="/solicitacoes"');
    expect(response.text).toContain('Solicitacoes');
  });

  it('renderiza a pagina de perfil para usuario autenticado', async () => {
    const response = await request(app)
      .get('/perfil')
      .set('x-usuario-id', '1')
      .set('x-usuario-nome', 'Ana Beatriz')
      .set('x-usuario-email', 'ana@example.com')
      .set('x-usuario-perfil', 'administrador');

    expect(response.status).toBe(200);
    expect(response.text).toContain('Perfil');
    expect(response.text).toContain('Ana Beatriz');
    expect(response.text).toContain('ana@example.com');
  });

  it('bloqueia a listagem para usuarios que nao sao admin', async () => {
    const response = await request(app)
      .get('/solicitacoes')
      .set('x-usuario-id', '2')
      .set('x-usuario-nome', 'Carlos Coordenador')
      .set('x-usuario-perfil', 'coordenador');

    expect(response.status).toBe(403);
    expect(response.text).toContain('Acesso restrito');
  });

  it('permite que coordenador acesse cadastro e consulta sem acessar notificacoes ou solicitacoes', async () => {
    const consulta = await request(app)
      .get('/consulta')
      .set('x-usuario-id', '3')
      .set('x-usuario-nome', 'Paula Coordenadora')
      .set('x-usuario-perfil', 'coordenador');

    expect(consulta.status).toBe(200);
    expect(consulta.text).toContain('href="/novo-cadastro"');
    expect(consulta.text).toContain('href="/consulta"');
    expect(consulta.text).not.toContain('href="/notificacoes"');
    expect(consulta.text).toContain('href="/perfil"');
    expect(consulta.text).toContain('href="/inicio"');
    expect(consulta.text).not.toContain('href="/solicitacoes"');

    const cadastro = await request(app)
      .get('/novo-cadastro')
      .set('x-usuario-id', '3')
      .set('x-usuario-nome', 'Paula Coordenadora')
      .set('x-usuario-perfil', 'coordenador');

    expect(cadastro.status).toBe(200);
    expect(cadastro.text).toContain('Novo Cadastro');
    expect(cadastro.text).toContain('href="/inicio"');
    expect(cadastro.text).toContain('name="cpf" maxlength="14"');
    expect(cadastro.text).toContain('data-format="cpf" data-max-digits="11"');
    expect(cadastro.text).toContain('name="cnpj" maxlength="18"');
    expect(cadastro.text).toContain('data-format="cnpj" data-max-digits="14"');
    expect(cadastro.text).toContain('name="telefone" maxlength="15"');
    expect(cadastro.text).toContain('data-format="telefone" data-max-digits="11"');
    expect(cadastro.text).toContain('name="email" type="email" maxlength="254"');
    expect(cadastro.text).toContain('name="area_contratada" type="text" inputmode="decimal" maxlength="11"');
    expect(cadastro.text).toContain('name="area_potencial" type="text" inputmode="decimal" maxlength="11"');

    const notificacoes = await request(app)
      .get('/notificacoes')
      .set('x-usuario-id', '3')
      .set('x-usuario-nome', 'Paula Coordenadora')
      .set('x-usuario-perfil', 'coordenador');

    expect(notificacoes.status).toBe(403);
    expect(notificacoes.text).toContain('Acesso restrito');

    const solicitacoes = await request(app)
      .get('/solicitacoes')
      .set('x-usuario-id', '3')
      .set('x-usuario-nome', 'Paula Coordenadora')
      .set('x-usuario-perfil', 'coordenador');

    expect(solicitacoes.status).toBe(403);
    expect(solicitacoes.text).toContain('Acesso restrito');
  });

  it('permite que operador acesse a home apenas com atalho de cadastro', async () => {
    const response = await request(app)
      .get('/inicio')
      .set('x-usuario-id', '3')
      .set('x-usuario-nome', 'Paula Operadora')
      .set('x-usuario-perfil', 'operador');

    expect(response.status).toBe(200);
    expect(response.text).toContain('href="/novo-cadastro"');
    expect(response.text).not.toContain('href="/consulta"');
    expect(response.text).not.toContain('href="/solicitacoes"');
    expect(response.text).not.toContain('href="/notificacoes"');
  });

  it('cria solicitacao e notificacao quando coordenador tenta editar um cadastro', async () => {
    const response = await request(app)
      .post('/editar/parceiro/910001')
      .set('x-usuario-id', '102')
      .set('x-usuario-nome', 'Coordenador Teste')
      .set('x-usuario-perfil', 'coordenador')
      .send({
        nome: 'Parceiro Alterado',
        cpf: '12345678901',
        telefone: '11999999999',
        email: 'alterado@teste.com',
        cidade: 'Sao Paulo',
        estado: 'SP',
        status: 'ativo',
      });

    expect(response.status).toBe(302);
    expect(response.headers.location).toBe('/consulta?tipo=parceiro&success=solicitacao');

    const parceiro = await pool.query<{ nome: string; email: string }>(
      'SELECT nome, email FROM parceiro WHERE id = $1',
      [910001],
    );
    expect(parceiro.rows[0]).toMatchObject({
      nome: 'Parceiro Original',
      email: 'original@teste.com',
    });

    const solicitacoes = await pool.query<{ dados_alteracao: any }>(
      'SELECT dados_alteracao FROM solicitacoes WHERE titulo = $1 ORDER BY id DESC LIMIT 1',
      ['Alteracao cadastral'],
    );
    expect(solicitacoes.rows[0].dados_alteracao).toMatchObject({
      entidade_tipo: 'parceiro',
      entidade_id: 910001,
      solicitante: 'Coordenador Teste',
    });

    const notificacoes = await pool.query<{ titulo: string; destinatario_id: number }>(
      'SELECT titulo, destinatario_id FROM notificacao WHERE destinatario_id = $1',
      [101],
    );
    expect(notificacoes.rows).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          titulo: 'Nova solicitacao de alteracao',
          destinatario_id: 101,
        }),
      ]),
    );
  });

  it('processa aprovacao enviada pela tela web', async () => {
    const response = await request(app)
      .post(`/solicitacoes/${solicitacaoId}/processar`)
      .set('x-usuario-id', '1')
      .set('x-usuario-nome', 'Ana Beatriz')
      .set('x-usuario-perfil', 'administrador')
      .send({
        decisao: 'APROVAR',
        justificativa: 'Dados conferidos.',
      });

    expect(response.status).toBe(302);
    expect(response.headers.location).toBe('/solicitacoes');

    const result = await pool.query<{ status: string; aprovador_id: number }>(
      'SELECT status, aprovador_id FROM solicitacoes WHERE id = $1',
      [solicitacaoId],
    );

    expect(result.rows[0]).toEqual({
      status: 'APROVADA',
      aprovador_id: 1,
    });
  });

  it('aplica automaticamente a alteracao no cadastro quando admin aprova solicitacao do coordenador', async () => {
    const solicitacao = await pool.query<{ id: number }>(
      `INSERT INTO solicitacoes (titulo, descricao, status, dados_alteracao)
       VALUES ($1, $2, $3, $4)
       RETURNING id`,
      [
        'Alteracao cadastral',
        'Solicitacao gerada pela edicao do coordenador',
        'PENDENTE',
        {
          tipo: 'Alteracao cadastral',
          entidade_tipo: 'parceiro',
          entidade_id: 910001,
          solicitante: 'Coordenador Teste',
          solicitante_id: 102,
          dados_solicitados: {
            nome: 'Parceiro Aprovado',
            cpf: '12345678901',
            telefone: '11999999999',
            email: 'aprovado@teste.com',
            cidade: 'Sao Paulo',
            estado: 'SP',
            status: 'ativo',
          },
        },
      ],
    );

    const response = await request(app)
      .post(`/solicitacoes/${solicitacao.rows[0].id}/processar`)
      .set('x-usuario-id', '101')
      .set('x-usuario-nome', 'Admin Teste')
      .set('x-usuario-perfil', 'administrador')
      .send({
        decisao: 'APROVAR',
        justificativa: 'Alteracao conferida.',
      });

    expect(response.status).toBe(302);
    expect(response.headers.location).toBe('/solicitacoes');

    const parceiro = await pool.query<{ nome: string; email: string }>(
      'SELECT nome, email FROM parceiro WHERE id = $1',
      [910001],
    );
    expect(parceiro.rows[0]).toMatchObject({
      nome: 'Parceiro Aprovado',
      email: 'aprovado@teste.com',
    });

    const status = await pool.query<{ status: string; alteracoes_aplicadas: any }>(
      'SELECT status, alteracoes_aplicadas FROM solicitacoes WHERE id = $1',
      [solicitacao.rows[0].id],
    );
    expect(status.rows[0]).toMatchObject({
      status: 'APROVADA',
    });
    expect(status.rows[0].alteracoes_aplicadas).toMatchObject({
      entidade_tipo: 'parceiro',
      entidade_id: 910001,
    });
  });
});
