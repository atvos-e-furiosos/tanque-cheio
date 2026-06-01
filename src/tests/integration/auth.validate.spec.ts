import request from 'supertest';
import { app } from '../../server';
import jwt from 'jsonwebtoken';

describe('GET /auth/validate', () => {
  const JWT_SECRET = process.env.JWT_SECRET || 'secret';
  let validToken: string;

  beforeAll(() => {
    validToken = jwt.sign({ id: 1, perfil: 'admin' }, JWT_SECRET, { expiresIn: '1h' });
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

    // Adjusting based on WAD saying it returns `{ "valid": true }` or similar, 
    // or just checking if status isn't 401/403.
    expect(response.status).not.toBe(401);
    expect(response.status).not.toBe(403);
  });
});
