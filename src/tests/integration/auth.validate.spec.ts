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

describe('POST /logout', () => {
  it('deve limpar os cookies da sessao web e redirecionar para o login', async () => {
    const response = await request(app)
      .post('/logout')
      .set('Cookie', ['atvos_token=token-web; access_token=token-api']);

    expect(response.status).toBe(302);
    expect(response.headers.location).toBe('/login');
    expect(response.headers['set-cookie']).toEqual(
      expect.arrayContaining([
        expect.stringContaining('atvos_token=;'),
        expect.stringContaining('access_token=;'),
      ]),
    );
  });

  it('deve manter o logout de API em /auth/logout sem redirecionamento', async () => {
    const response = await request(app)
      .post('/auth/logout')
      .set('Cookie', ['access_token=token-api']);

    expect(response.status).toBe(204);
    expect(response.headers['set-cookie']).toEqual(
      expect.arrayContaining([
        expect.stringContaining('access_token=;'),
      ]),
    );
  });
});
