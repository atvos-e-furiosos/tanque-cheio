import request from 'supertest';
import { app } from '../../server';
import jwt from 'jsonwebtoken';

describe('GET /parceiros', () => {
  const JWT_SECRET = process.env.JWT_SECRET || 'secret';
  let validToken: string;

  beforeAll(() => {
    validToken = jwt.sign({ id: 1, perfil: 'admin' }, JWT_SECRET, { expiresIn: '1h' });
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
    // Deve retornar um array
    expect(Array.isArray(response.body)).toBe(true);
  });
});
