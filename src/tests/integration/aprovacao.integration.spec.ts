import request from 'supertest';
import { app } from '../../server';
import { databaseConfigSummary, pool } from '../../config/connection';

function formatDatabaseError(error: unknown): string {
  const maybeAggregate = error as { errors?: unknown[] };

  if (Array.isArray(maybeAggregate.errors)) {
    return maybeAggregate.errors
      .map((item) => (item instanceof Error ? item.message : String(item)))
      .join(' | ');
  }

  return error instanceof Error ? error.message : String(error);
}

describe('PUT /aprovacoes/:id', () => {
  let solicitacaoPendenteId: number;
  let solicitacaoProcessadaId: number;
  let bancoPreparado = false;

  beforeAll(async () => {
    try {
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
    } catch (error) {
      throw new Error(
        `Falha ao conectar no PostgreSQL real (${databaseConfigSummary}). ` +
          'Verifique se o banco esta rodando, se a porta 5432 esta aberta e se as credenciais do .env estao corretas. ' +
          `Erro original: ${formatDatabaseError(error)}`,
      );
    }

    bancoPreparado = true;
  });

  beforeEach(async () => {
    await pool.query('TRUNCATE TABLE solicitacoes RESTART IDENTITY');

    const pendente = await pool.query<{ id: number }>(
      `
        INSERT INTO solicitacoes (titulo, descricao, status, dados_alteracao)
        VALUES ($1, $2, $3, $4)
        RETURNING id
      `,
      [
        'Alteracao cadastral',
        'Solicitacao de atualizacao de dados',
        'PENDENTE',
        { campo: 'email', valor: 'novo@email.com' },
      ],
    );

    const processada = await pool.query<{ id: number }>(
      `
        INSERT INTO solicitacoes (titulo, descricao, status, justificativa)
        VALUES ($1, $2, $3, $4)
        RETURNING id
      `,
      ['Solicitacao ja rejeitada', 'Fluxo encerrado anteriormente', 'REJEITADA', 'Dados inconsistentes'],
    );

    solicitacaoPendenteId = pendente.rows[0].id;
    solicitacaoProcessadaId = processada.rows[0].id;
  });

  afterAll(async () => {
    if (bancoPreparado && !pool.ended) {
      await pool.query('TRUNCATE TABLE solicitacoes RESTART IDENTITY');
    }

    if (!pool.ended) {
      await pool.end();
    }
  });

  it('Sucesso: aprova uma solicitacao pendente por um usuario autorizado', async () => {
    const response = await request(app)
      .put(`/aprovacoes/${solicitacaoPendenteId}`)
      .set('x-usuario-id', '10')
      .set('x-usuario-nome', 'Administrador Teste')
      .set('x-usuario-perfil', 'ADMINISTRADOR')
      .send({ decisao: 'APROVAR' });

    expect(response.status).toBe(200);
    expect(response.body.data).toMatchObject({
      id: solicitacaoPendenteId,
      status: 'APROVADA',
      aprovador_id: 10,
    });
  });

  it('GET /aprovacoes retorna as solicitacoes cadastradas', async () => {
    const response = await request(app)
      .get('/aprovacoes')
      .set('x-usuario-id', '10')
      .set('x-usuario-nome', 'Administrador Teste')
      .set('x-usuario-perfil', 'ADMINISTRADOR');

    expect(response.status).toBe(200);
    expect(response.body.data).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: solicitacaoPendenteId,
          status: 'PENDENTE',
        }),
        expect.objectContaining({
          id: solicitacaoProcessadaId,
          status: 'REJEITADA',
        }),
      ]),
    );
  });

  it('Regra de Negocio Violada: retorna 409 ao aprovar solicitacao ja processada', async () => {
    const response = await request(app)
      .put(`/aprovacoes/${solicitacaoProcessadaId}`)
      .set('x-usuario-id', '10')
      .set('x-usuario-nome', 'Administrador Teste')
      .set('x-usuario-perfil', 'ADMINISTRADOR')
      .send({ decisao: 'APROVAR' });

    expect(response.status).toBe(409);
    expect(response.body).toEqual({ error: 'Solicitacao ja processada' });
  });

  it('Payload Invalido: retorna 400 quando rejeicao nao informa justificativa obrigatoria', async () => {
    const response = await request(app)
      .put(`/aprovacoes/${solicitacaoPendenteId}`)
      .set('x-usuario-id', '10')
      .set('x-usuario-nome', 'Administrador Teste')
      .set('x-usuario-perfil', 'ADMINISTRADOR')
      .send({ decisao: 'REJEITAR' });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'Justificativa e obrigatoria para rejeicao' });
  });

  it('Recurso nao encontrado: retorna 404 ao processar solicitacao inexistente (CT-404)', async () => {
    const response = await request(app)
      .put('/aprovacoes/999999')
      .set('x-usuario-id', '10')
      .set('x-usuario-nome', 'Administrador Teste')
      .set('x-usuario-perfil', 'ADMINISTRADOR')
      .send({ decisao: 'APROVAR' });

    expect(response.status).toBe(404);
  });

  it('Verificacao de Persistencia: confirma no banco que o status foi alterado para APROVADA', async () => {
    await request(app)
      .put(`/aprovacoes/${solicitacaoPendenteId}`)
      .set('x-usuario-id', '10')
      .set('x-usuario-nome', 'Administrador Teste')
      .set('x-usuario-perfil', 'ADMINISTRADOR')
      .send({ decisao: 'APROVAR' })
      .expect(200);

    const result = await pool.query<{ status: string }>(
      'SELECT status FROM solicitacoes WHERE id = $1',
      [solicitacaoPendenteId],
    );

    expect(result.rows[0].status).toBe('APROVADA');
  });
});
