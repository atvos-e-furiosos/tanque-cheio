import request from 'supertest';
import { app } from '../../server';
import { signJwtToken } from '../../helpers/jwt';

describe('GET /fornecedores', () => {
  let validToken: string;

  beforeAll(() => {
    validToken = signJwtToken({
      id: 1,
      nome: 'Admin Teste',
      email: 'admin@teste.local',
      perfil: 'admin',
    });
  });

  it('deve retornar 401 sem token (RN03)', async () => {
    const response = await request(app).get('/fornecedores');
    expect(response.status).toBe(401);
  });

  it('deve conseguir listar fornecedores com sucesso para usuario autenticado (RN03)', async () => {
    const response = await request(app)
      .get('/fornecedores')
      .set('Authorization', `Bearer ${validToken}`);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body.data)).toBe(true);
  });
});
