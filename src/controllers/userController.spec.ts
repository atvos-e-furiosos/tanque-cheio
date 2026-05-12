jest.mock('../config/database', () => ({
  pool: { query: jest.fn() },
}));

import request from 'supertest';
import { pool } from '../config/database';
import app from '../app';

const mockedQuery = pool.query as jest.Mock;

describe('GET /users/:id', () => {
  it('200 — retorna o usuário quando ele existe', async () => {
    mockedQuery.mockResolvedValueOnce({
      rows: [{ id: 1, name: 'Bruno', email: 'b@inteli.br' }],
    });

    const res = await request(app).get('/users/1');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ id: 1, name: 'Bruno', email: 'b@inteli.br' });
  });

  it('404 — quando o usuário não existe', async () => {
    mockedQuery.mockResolvedValueOnce({ rows: [] });

    const res = await request(app).get('/users/999');

    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty('error');
  });

  it('400 — quando o id é inválido', async () => {
    const res = await request(app).get('/users/abc');
    expect(res.status).toBe(400);
  });
});
