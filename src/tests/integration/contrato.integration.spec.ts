import request from 'supertest';
import { app } from '../../server';
import { pool } from '../../config/connection';
import { signJwtToken } from '../../helpers/jwt';

// SistemaLog é integração externa assíncrona — mockamos para não bater no console
// real e poder validar que as funções foram chamadas pelo service.
jest.mock('../../helpers/sistema.log');

import {
  registrarCadastro,
  registrarExclusao,
} from '../../helpers/sistema.log';

const FORNECEDOR_ID = 1;
const authHeaders = {
  Authorization: `Bearer ${signJwtToken({
    id: 1,
    nome: 'Admin Teste',
    email: 'admin@teste.local',
    perfil: 'admin',
  })}`,
};

describe('Fluxo de cadastro de contrato — integração', () => {
  beforeAll(async () => {
    // Garante que a tabela existe (no ambiente local rode `npm run migrate` antes).
    await pool.query(`
      CREATE TABLE IF NOT EXISTS contratos (
        id SERIAL PRIMARY KEY,
        fornecedor_id INTEGER NOT NULL,
        descricao TEXT NOT NULL,
        valor NUMERIC(12,2) NOT NULL CHECK (valor > 0),
        data_inicio DATE NOT NULL,
        data_fim DATE NOT NULL,
        excluido BOOLEAN NOT NULL DEFAULT false,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);
  });

  beforeEach(async () => {
    // Limpa a tabela e insere 1 contrato seed com fornecedor_id = 1
    await pool.query('TRUNCATE TABLE contratos RESTART IDENTITY CASCADE');
    await pool.query(
      `INSERT INTO contratos (fornecedor_id, descricao, valor, data_inicio, data_fim)
       VALUES ($1, $2, $3, $4, $5)`,
      [FORNECEDOR_ID, 'Contrato seed inicial', 1000.0, '2026-01-01', '2026-12-31']
    );
  });

  afterAll(async () => {
    await pool.end();
  });

  // ---------------------------------------------------------------------------
  // Caso 1 — Sucesso
  // ---------------------------------------------------------------------------
  it('deve retornar 201 ao cadastrar contrato com dados válidos', async () => {
    const novoFornecedor = 99;
    const payload = {
      descricao: 'Contrato de prestação de serviço',
      valor: 5500.5,
      data_inicio: '2026-06-01',
      data_fim: '2027-06-01',
    };

    const res = await request(app)
      .post(`/api/fornecedores/${novoFornecedor}/contrato`)
      .set(authHeaders)
      .send(payload);

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(typeof res.body.id).toBe('number');
    expect(res.body.fornecedor_id).toBe(novoFornecedor);
    expect(res.body.descricao).toBe(payload.descricao);
    expect(Number(res.body.valor)).toBe(payload.valor);
    expect(res.body.excluido).toBe(false);

    // SistemaLog mockado foi chamado pelo service
    expect(registrarCadastro).toHaveBeenCalledTimes(1);
    expect(registrarCadastro).toHaveBeenCalledWith(
      expect.any(Date),
      'system',
      novoFornecedor
    );
  });

  // ---------------------------------------------------------------------------
  // Caso 2 — RN violada (RN-03: valor > 0)
  // ---------------------------------------------------------------------------
  it('deve retornar 400 ao cadastrar com valor negativo — RN violada', async () => {
    const res = await request(app)
      .post(`/api/fornecedores/${FORNECEDOR_ID}/contrato`)
      .set(authHeaders)
      .send({
        descricao: 'Contrato com valor inválido',
        valor: -100,
        data_inicio: '2026-06-01',
        data_fim: '2027-06-01',
      });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('message');
    expect(res.body.message).toMatch(/valor/i);
    expect(res.body.message).toMatch(/maior que zero/i);
    expect(registrarCadastro).not.toHaveBeenCalled();
  });

  // ---------------------------------------------------------------------------
  // Caso 3 — Payload inválido (RN-02: descricao obrigatório)
  // ---------------------------------------------------------------------------
  it('deve retornar 400 ao cadastrar sem descricao — payload inválido', async () => {
    const res = await request(app)
      .post(`/api/fornecedores/${FORNECEDOR_ID}/contrato`)
      .set(authHeaders)
      .send({
        valor: 2500,
        data_inicio: '2026-06-01',
        data_fim: '2027-06-01',
      });

    expect(res.status).toBe(400);
    expect(res.body.message).toBe('descricao é obrigatório');
    expect(registrarCadastro).not.toHaveBeenCalled();
  });

  // ---------------------------------------------------------------------------
  // Caso 4 — Persistência (consulta direta no banco)
  // ---------------------------------------------------------------------------
  it('deve persistir o contrato no banco após cadastro bem-sucedido', async () => {
    const novoFornecedor = 42;
    const payload = {
      descricao: 'Contrato persistido em banco real',
      valor: 9999.99,
      data_inicio: '2026-08-01',
      data_fim: '2027-08-01',
    };

    const res = await request(app)
      .post(`/api/fornecedores/${novoFornecedor}/contrato`)
      .set(authHeaders)
      .send(payload);

    expect(res.status).toBe(201);

    // Consulta o banco diretamente para confirmar persistência
    const { rows } = await pool.query(
      `SELECT * FROM contratos WHERE fornecedor_id = $1 AND excluido = false`,
      [novoFornecedor]
    );

    expect(rows).toHaveLength(1);
    expect(rows[0].descricao).toBe(payload.descricao);
    expect(Number(rows[0].valor)).toBe(payload.valor);
    expect(rows[0].excluido).toBe(false);
    expect(Number(rows[0].fornecedor_id)).toBe(novoFornecedor);
  });

  // ---------------------------------------------------------------------------
  // Caso bônus — Exclusão lógica (RN-05)
  // ---------------------------------------------------------------------------
  it('deve marcar excluido=true ao inativar contrato sem remover do banco', async () => {
    const res = await request(app)
      .put(`/api/fornecedores/${FORNECEDOR_ID}/contrato/inativar`)
      .set(authHeaders);

    expect(res.status).toBe(200);
    expect(res.body.contrato.excluido).toBe(true);

    // Verifica direto no banco: registro ainda existe, mas fica inativo para consultas.
    const { rows } = await pool.query(
      `SELECT excluido FROM contratos WHERE fornecedor_id = $1`,
      [FORNECEDOR_ID]
    );
    expect(rows).toHaveLength(1);
    expect(rows[0].excluido).toBe(true);

    expect(registrarExclusao).toHaveBeenCalledTimes(1);
    expect(registrarExclusao).toHaveBeenCalledWith(
      expect.any(Date),
      'system',
      FORNECEDOR_ID
    );
  });
});
