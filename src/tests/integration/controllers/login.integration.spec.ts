import bcrypt from 'bcrypt';
import request from 'supertest';
import { app } from '../../../server';
import { pool } from '../../../config/connection';

describe('Login Integration - Fase Red', () => {
  const seededUser = {
    name: 'Usuário de Teste',
    email: 'teste@teste.com',
    permissoes: 'user',
  };
  const validPassword = 'senha123';

  beforeEach(async () => {
    await pool.query(
      "UPDATE usuario SET email = 'deletado_' || id || '_' || email, status = 'inativo' WHERE email = $1",
      [seededUser.email],
    );
    const senha_hash = await bcrypt.hash(validPassword, 10);
    await pool.query(
      'INSERT INTO usuario (nome, email, senha_hash, perfil, status) VALUES ($1, $2, $3, $4, $5)',
      [seededUser.name, seededUser.email, senha_hash, seededUser.permissoes, 'ativo']
    );
  });

  afterAll(async () => {
    await pool.end();
  });

  it('deve retornar 200 OK quando login for bem-sucedido', async () => {
    const response = await request(app)
      .post('/auth/login')
      .send({ email: seededUser.email, senha: validPassword });

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('token');
  });

  it('deve retornar 401 quando usuário ou senha estiverem incorretos', async () => {
    const response = await request(app)
      .post('/auth/login')
      .send({ email: seededUser.email, senha: 'senha-invalida' });

    expect(response.status).toBe(401);
    expect(response.body).toHaveProperty('message');
  });

  it('deve retornar 400 quando os dados de login estiverem inválidos', async () => {
    const response = await request(app)
      .post('/auth/login')
      .send({ email: 'nao-email', senha: '' });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('errors');
  });

  it('deve validar persistência no banco de dados antes do login', async () => {
    const result = await pool.query("SELECT COUNT(*) FROM usuario WHERE email = $1 AND status = 'ativo'", [seededUser.email]);
    expect(Number(result.rows[0].count)).toBeGreaterThanOrEqual(1);
  });
});
