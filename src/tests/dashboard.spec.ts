import dotenv from 'dotenv';
import path from 'path';
import request from 'supertest';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const { app } = require('../app');

describe('GET /dashboard/kpis', () => {
  it('deve retornar 200 com os KPIs do dashboard', async () => {
    const response = await request(app)
      .get('/dashboard/kpis')
      .set({
        'x-usuario-id': 'user-1',
        'x-usuario-nome': 'Marcelo Oliveira',
        'x-usuario-perfil': 'gerente',
      });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      totalFornecedores: 2,
      totalCategorias: 2,
      valorTotalContratos: 1500,
      ticketMedioContrato: 750,
    });
  });
});
