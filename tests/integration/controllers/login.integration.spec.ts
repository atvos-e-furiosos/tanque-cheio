import bcrypt from 'bcrypt';
import request from 'supertest';
import { app } from '../../../src/server';
import { pool } from '../../../src/config/connection';
import { LoginController } from '../../controllers/LoginController';
import { LoginService } from '../../services/LoginService';

describe('Login Integration - Fase Red', () => {
  const seededUser = {
    name: 'Usuário de Teste',
    email: 'teste@teste.com',
    permissoes: 'user',
  };
  const validPassword = 'senha123';

  beforeEach(async () => {
    await pool.query('DELETE FROM usuarios');
    const senha_hash = await bcrypt.hash(validPassword, 10);
    await pool.query(
      'INSERT INTO usuarios (name, email, senha_hash, permissoes) VALUES ($1, $2, $3, $4)',
      [seededUser.name, seededUser.email, senha_hash, seededUser.permissoes]
    );
  });

  afterAll(async () => {
    await pool.end();
  });

  it('deve retornar 200 OK quando login for bem-sucedido', async () => {
    const response = await request(app)
      .post('/login')
      .send({ email: seededUser.email, senha: validPassword });

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('token');
  });

  it('deve retornar 401 quando usuário ou senha estiverem incorretos', async () => {
    const response = await request(app)
      .post('/login')
      .send({ email: seededUser.email, senha: 'senha-invalida' });

    expect(response.status).toBe(401);
    expect(response.body).toHaveProperty('message');
  });

  it('deve retornar 400 quando os dados de login estiverem inválidos', async () => {
    const response = await request(app)
      .post('/login')
      .send({ email: 'nao-email', senha: '' });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('errors');
  });

  it('deve validar persistência no banco de dados antes do login', async () => {
    const result = await pool.query('SELECT COUNT(*) FROM usuarios');
    expect(result.rows[0].count).toBe('1');
  });
});
