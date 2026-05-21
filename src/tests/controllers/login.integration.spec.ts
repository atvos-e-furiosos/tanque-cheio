import request from 'supertest';
import { app } from '../../app';
import { pool } from '../../database/connection';
import { LoginController } from '../../controllers/LoginController';
import { LoginService } from '../../services/LoginService';

describe('Login Integration - Fase Red', () => {
  const seededUser = {
    name: 'Usuário de Teste',
    email: 'teste@teste.com',
    senha_hash: '$2b$10$abcdefghijklmnopqrstuv1234567890abcdefghi',
    permissoes: 'user',
  };

  beforeEach(async () => {
    await pool.query('DELETE FROM usuarios');
    await pool.query(
      'INSERT INTO usuarios (name, email, senha_hash, permissoes) VALUES ($1, $2, $3, $4)',
      [seededUser.name, seededUser.email, seededUser.senha_hash, seededUser.permissoes]
    );
  });

  afterAll(async () => {
    await pool.end();
  });

  it('deve retornar 200 OK quando login for bem-sucedido', async () => {
    const response = await request(app)
      .post('/login')
      .send({ email: seededUser.email, senha: 'senha123' });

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
    expect(result.rows[0].count).toBe('2');
  });
});
