import request from 'supertest';
import { app } from '../../server';
import { pool } from '../../config/connection';
import jwt from 'jsonwebtoken';

jest.mock('../../helpers/sistema.log');

import {
  registrarCadastro,
  registrarExclusao,
} from '../../helpers/sistema.log';

const FORNECEDOR_ID = 1;
const JWT_SECRET = process.env.JWT_SECRET || 'test-jwt-secret';
const validToken = jwt.sign(
  { sub: '1', id: 1, nome: 'Admin Teste', email: 'admin@teste.local', perfil: 'admin' },
  JWT_SECRET,
  { expiresIn: '1h' },
);
const authHeader = { Authorization: `Bearer ${validToken}` };

function contratoUrl(fornecedorId: number): string {
  return `/api/fornecedores/${fornecedorId}/contrato`;
}

describe('Fluxo de cadastro de contrato — integração', () => {
  beforeAll(async () => {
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

  it('deve retornar 201 ao cadastrar contrato com dados válidos', async () => {
    const novoFornecedor = 99;
    const payload = {
      descricao: 'Contrato de prestação de serviço',
      valor: 5500.5,
      data_inicio: '2026-06-01',
      data_fim: '2027-06-01',
    };

    const res = await request(app)
      .post(contratoUrl(novoFornecedor))
      .set(authHeader)
      .send(payload);

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(typeof res.body.id).toBe('number');
    expect(res.body.fornecedor_id).toBe(novoFornecedor);
    expect(res.body.descricao).toBe(payload.descricao);
    expect(Number(res.body.valor)).toBe(payload.valor);
    expect(res.body.excluido).toBe(false);

    expect(registrarCadastro).toHaveBeenCalledTimes(1);
    expect(registrarCadastro).toHaveBeenCalledWith(
      expect.any(Date),
      'system',
      novoFornecedor
    );
  });

  it('deve retornar 400 ao cadastrar com valor negativo — RN violada', async () => {
    const res = await request(app)
      .post(contratoUrl(FORNECEDOR_ID))
      .set(authHeader)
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

  it('deve retornar 400 ao cadastrar sem descricao — payload inválido', async () => {
    const res = await request(app)
      .post(contratoUrl(FORNECEDOR_ID))
      .set(authHeader)
      .send({
        valor: 2500,
        data_inicio: '2026-06-01',
        data_fim: '2027-06-01',
      });

    expect(res.status).toBe(400);
    expect(res.body.message).toBe('descricao é obrigatório');
    expect(registrarCadastro).not.toHaveBeenCalled();
  });

  it('deve persistir o contrato no banco após cadastro bem-sucedido', async () => {
    const novoFornecedor = 42;
    const payload = {
      descricao: 'Contrato persistido em banco real',
      valor: 9999.99,
      data_inicio: '2026-08-01',
      data_fim: '2027-08-01',
    };

    const res = await request(app)
      .post(contratoUrl(novoFornecedor))
      .set(authHeader)
      .send(payload);

    expect(res.status).toBe(201);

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

  it('deve marcar excluido=true ao deletar contrato — exclusão lógica', async () => {
    const res = await request(app)
      .delete(contratoUrl(FORNECEDOR_ID))
      .set(authHeader);

    expect(res.status).toBe(200);
    expect(res.body.contrato.excluido).toBe(true);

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