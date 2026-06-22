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
