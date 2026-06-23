import dotenv from 'dotenv';
import path from 'path';
import request from 'supertest';
import { signJwtToken } from '../../helpers/jwt';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

jest.mock('../../config/connection', () => ({
  pool: {
    query: jest.fn(),
    end: jest.fn(),
  },
}));

const { pool } = require('../../config/connection');
const { app } = require('../../server');

describe('GET /dashboard', () => {
  beforeEach(() => {
    pool.query.mockReset();
    pool.query.mockImplementation(async (sql: string) => {
      if (sql.includes('FROM entidades e')) {
        return {
          rows: [
            {
              id: 1,
              tipo_entidade: 'fornecedor',
              nome: 'Fornecedor Ativo A',
              categoria: 'insumos',
              valor_contrato: '1000.00',
              volume_realizado: 0,
              area_potencial: 0,
              ativo: true,
              excluido: false,
            },
          ],
        };
      }

      return { rows: [] };
    });
  });

  it('deve retornar 200 com a página do dashboard', async () => {
    const response = await request(app)
      .get('/dashboard')
      .set({
        'x-usuario-id': '1',
        'x-usuario-nome': 'Marcelo Oliveira',
        'x-usuario-perfil': 'administrador',
      });

    expect(response.status).toBe(200);
    expect(response.text).toContain('Dashboard');
  });

  it('deve aceitar o cookie atvos_token e renderizar o dashboard', async () => {
    const token = signJwtToken({
      id: 1,
      nome: 'Marcelo Oliveira',
      email: 'marcelo@teste.local',
      perfil: 'administrador',
    });

    const response = await request(app)
      .get('/dashboard')
      .set('Cookie', [`atvos_token=${token}`]);

    expect(response.status).toBe(200);
    expect(response.text).toContain('Dashboard');
  });
});

describe('GET /dashboard/kpis', () => {
  beforeEach(async () => {
    pool.query.mockReset();
    pool.query.mockImplementation(async (sql: string) => {
      if (sql.includes('FROM entidades e')) {
        return {
          rows: [
            {
              id: 1,
              tipo_entidade: 'fornecedor',
              nome: 'Fornecedor Ativo A',
              categoria: 'insumos',
              valor_contrato: '1000.00',
              volume_realizado: 0,
              area_potencial: 0,
              ativo: true,
              excluido: false,
            },
            {
              id: 2,
              tipo_entidade: 'fornecedor',
              nome: 'Fornecedor Ativo B',
              categoria: 'logistica',
              valor_contrato: '500.00',
              volume_realizado: 0,
              area_potencial: 0,
              ativo: true,
              excluido: false,
            },
          ],
        };
      }

      return { rows: [] };
    });

    await pool.query(`
      CREATE TABLE IF NOT EXISTS fornecedores (
        id SERIAL PRIMARY KEY,
        nome VARCHAR(150) NOT NULL,
        categoria VARCHAR(100) NOT NULL,
        valor_contrato NUMERIC(12,2) NOT NULL CHECK (valor_contrato >= 0),
        ativo BOOLEAN NOT NULL DEFAULT TRUE,
        excluido BOOLEAN NOT NULL DEFAULT FALSE,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    await pool.query('TRUNCATE TABLE fornecedores RESTART IDENTITY;');
    await pool.query(
      `
        INSERT INTO fornecedores (nome, categoria, valor_contrato, ativo, excluido)
        VALUES
          ($1, $2, $3, $4, $5),
          ($6, $7, $8, $9, $10),
          ($11, $12, $13, $14, $15),
          ($16, $17, $18, $19, $20);
      `,
      [
        'Fornecedor Ativo A',
        'insumos',
        1000,
        true,
        false,
        'Fornecedor Ativo B',
        'logistica',
        500,
        true,
        false,
        'Fornecedor Inativo',
        'insumos',
        9000,
        false,
        false,
        'Fornecedor Excluido',
        'servicos',
        8000,
        true,
        true,
      ],
    );
  });

  afterAll(async () => {
    await pool.end();
  });

  it('deve retornar 200 com os KPIs do dashboard', async () => {
    const response = await request(app)
      .get('/dashboard/kpis')
      .set({
        'x-usuario-id': '1',
        'x-usuario-nome': 'Marcelo Oliveira',
        'x-usuario-perfil': 'administrador',
      });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      totalFornecedores: 2,
      totalParceiros: 0,
      totalEntidades: 2,
      totalCategorias: 2,
      valorTotalContratos: 1500,
      volumeTotalRealizado: 0,
      areaPotencialTotal: 0,
      ticketMedioContrato: 750,
      isTicketCritico: true,
      isVolumeCritico: true,
    });
  });
});
