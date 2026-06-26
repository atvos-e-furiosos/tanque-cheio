import request from 'supertest';
import { app } from '../../server';
import { pool } from '../../config/connection';

describe('POST /usuarios', () => {
  beforeEach(async () => {
    await pool.query("UPDATE usuario SET email = 'deletado_' || id || '_' || email, status = 'inativo' WHERE email = $1", ['novo_usuario@teste.com']);
  });

  afterAll(async () => {
    await pool.end();
  });

  it('deve criar um novo usuário com status "pendente" (RN04)', async () => {
    const response = await request(app)
      .post('/usuarios')
      .send({
        nome: 'Usuario Novo',
        email: 'novo_usuario@teste.com',
        password: 'senhaSegura123!',
        perfil: 'operador'
      });

    // Se o WAD manda que usuário tem q ser criado, o code pode ser 201
    expect(response.status).toBe(201);
    expect(response.body.user).toHaveProperty('status', 'pendente');
    
    // Validate RN02 (hash persistido vs plain text, we check the DB directly)
    const result = await pool.query('SELECT * FROM usuario WHERE email = $1', ['novo_usuario@teste.com']);
    expect(result.rows.length).toBe(1);
    
    // Check that we didn't store password in plaintext
    expect(result.rows[0].senha_hash).toBeDefined();
    expect(result.rows[0].senha_hash).not.toBe('senhaSegura123!');
  });
});
