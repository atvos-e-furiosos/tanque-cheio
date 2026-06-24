import request from 'supertest';
import { app } from '../../server';
import { pool } from '../../config/connection';

describe('Fluxo web de solicitacoes', () => {
  let solicitacaoId: number;

  beforeAll(async () => {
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
    await pool.query('TRUNCATE TABLE solicitacoes RESTART IDENTITY');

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
      .set('x-usuario-perfil', 'gerente');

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
      .set('x-usuario-perfil', 'gerente');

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
      .set('x-usuario-perfil', 'gerente');

    expect(response.status).toBe(200);
    expect(response.text).toContain('Perfil');
    expect(response.text).toContain('Ana Beatriz');
    expect(response.text).toContain('ana@example.com');
  });

  it('bloqueia a listagem para usuarios que nao sao admin', async () => {
    const response = await request(app)
      .get('/solicitacoes')
      .set('x-usuario-id', '2')
      .set('x-usuario-nome', 'Carlos Analista')
      .set('x-usuario-perfil', 'analista');

    expect(response.status).toBe(403);
    expect(response.text).toContain('Acesso restrito');
  });

  it('permite que o perfil aprovador acesse cadastro, consulta e notificacoes sem acessar solicitacoes', async () => {
    const consulta = await request(app)
      .get('/consulta')
      .set('x-usuario-id', '3')
      .set('x-usuario-nome', 'Paula Aprovadora')
      .set('x-usuario-perfil', 'aprovador');

    expect(consulta.status).toBe(200);
    expect(consulta.text).toContain('href="/novo-cadastro"');
    expect(consulta.text).toContain('href="/consulta"');
    expect(consulta.text).toContain('href="/notificacoes"');
    expect(consulta.text).toContain('href="/perfil"');
    expect(consulta.text).toContain('href="/inicio"');
    expect(consulta.text).not.toContain('href="/solicitacoes"');

    const cadastro = await request(app)
      .get('/novo-cadastro')
      .set('x-usuario-id', '3')
      .set('x-usuario-nome', 'Paula Aprovadora')
      .set('x-usuario-perfil', 'aprovador');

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
      .set('x-usuario-nome', 'Paula Aprovadora')
      .set('x-usuario-perfil', 'aprovador');

    expect(notificacoes.status).toBe(200);
    expect(notificacoes.text).toContain('Notificacoes');

    const solicitacoes = await request(app)
      .get('/solicitacoes')
      .set('x-usuario-id', '3')
      .set('x-usuario-nome', 'Paula Aprovadora')
      .set('x-usuario-perfil', 'aprovador');

    expect(solicitacoes.status).toBe(403);
    expect(solicitacoes.text).toContain('Acesso restrito');
  });

  it('permite que aprovador acesse a home sem o atalho de solicitacoes', async () => {
    const response = await request(app)
      .get('/inicio')
      .set('x-usuario-id', '3')
      .set('x-usuario-nome', 'Paula Aprovadora')
      .set('x-usuario-perfil', 'aprovador');

    expect(response.status).toBe(200);
    expect(response.text).toContain('href="/consulta"');
    expect(response.text).not.toContain('href="/solicitacoes"');
  });

  it('processa aprovacao enviada pela tela web', async () => {
    const response = await request(app)
      .post(`/solicitacoes/${solicitacaoId}/processar`)
      .set('x-usuario-id', '1')
      .set('x-usuario-nome', 'Ana Beatriz')
      .set('x-usuario-perfil', 'gerente')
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
});
