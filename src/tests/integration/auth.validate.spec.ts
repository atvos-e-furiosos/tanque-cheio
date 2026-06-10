import request from 'supertest';
import { app } from '../../server';
import jwt from 'jsonwebtoken';

describe('GET /auth/validate', () => {
  const JWT_SECRET = process.env.JWT_SECRET || 'test-jwt-secret';
  let validToken: string;

  beforeAll(() => {
    validToken = jwt.sign(
      { sub: '1', id: 1, nome: 'Admin Teste', email: 'admin@teste.local', perfil: 'admin' },
      JWT_SECRET,
      { expiresIn: '1h' },
    );
  });

  it('deve retornar 401 quando requisição não possui token', async () => {
    const response = await request(app).get('/auth/validate');
    expect(response.status).toBe(401);
  });

  it('deve retornar 401 quando token é inválido', async () => {
    const response = await request(app)
      .get('/auth/validate')
      .set('Authorization', 'Bearer invalid-token');

    expect(response.status).toBe(401);
  });

  it('deve retornar 200 com token válido (RN03)', async () => {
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