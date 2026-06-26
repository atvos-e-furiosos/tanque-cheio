import request from 'supertest';
import { app } from '../../server';
import { pool } from '../../config/connection';
import { signJwtToken } from '../../helpers/jwt';

describe('GET /parceiros', () => {
  let validToken: string;

  beforeAll(() => {
    validToken = signJwtToken({
      id: 1,
      nome: 'Admin Teste',
      email: 'admin@teste.local',
      perfil: 'admin',
    });
  });

  afterAll(async () => {
    if (!pool.ended) {
      await pool.end();
    }
  });

  it('deve retornar 401 sem token (RN03)', async () => {
    const response = await request(app).get('/parceiros');
    expect(response.status).toBe(401);
  });

  it('deve conseguir listar parceiros com sucesso para usuario autenticado (RN03)', async () => {
    const response = await request(app)
      .get('/parceiros')
      .set('Authorization', `Bearer ${validToken}`);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body.data)).toBe(true);
  });

  it('deve retornar 404 ao atualizar parceiro inexistente (CT-404)', async () => {
    const response = await request(app)
      .put('/parceiros/999999')
      .set('Authorization', `Bearer ${validToken}`)
      .send({ nome: 'Nao Existe' });

    expect(response.status).toBe(404);
  });
});
