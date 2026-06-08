import request from 'supertest';
import { app } from '../../server';
import jwt from 'jsonwebtoken';

describe('GET /parceiros', () => {
  const JWT_SECRET = process.env.JWT_SECRET || 'test-jwt-secret';
  let validToken: string;

  beforeAll(() => {
    validToken = jwt.sign({ sub: '1', id: 1, nome: 'Admin Teste', email: 'admin@teste.local', perfil: 'admin' }, JWT_SECRET, { expiresIn: '1h' });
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
});
