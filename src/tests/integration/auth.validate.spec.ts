import request from 'supertest';
import { app } from '../../server';
import { signJwtToken } from '../../helpers/jwt';

describe('GET /auth/validate', () => {
  let validToken: string;

  beforeAll(() => {
    validToken = signJwtToken({
      id: 1,
      nome: 'Admin Teste',
      email: 'admin@teste.local',
      perfil: 'admin',
    });
  });

  it('deve retornar 401 quando requisicao nao possui token', async () => {
    const response = await request(app).get('/auth/validate');
    expect(response.status).toBe(401);
  });

  it('deve retornar 401 quando token e invalido', async () => {
    const response = await request(app)
      .get('/auth/validate')
      .set('Authorization', 'Bearer invalid-token');

    expect(response.status).toBe(401);
  });

  it('deve retornar 200 com token valido (RN03)', async () => {
    const response = await request(app)
      .get('/auth/validate')
      .set('Authorization', `Bearer ${validToken}`);

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      valid: true,
      user: {
        id: 1,
        email: 'admin@teste.local',
        perfil: 'admin',
      },
    });
  });
});
