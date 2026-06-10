/* ============================================================================
 * REVISÃO DO PROFESSOR — Semana 8 (Afonso) — COMENTÁRIO DE REVISÃO, NÃO ALTERA O CÓDIGO
 * Este teste está ENFRAQUECIDO e dá falsa confiança:
 *  - O caso de sucesso só assegura expect(status).not.toBe(404) e faz
 *    console.warn em vez de falhar quando o payload diverge da WAD. Ou seja,
 *    não valida o comportamento esperado de fato — passa quase sempre.
 *  - O caso de duplicidade (RN06) está com it.skip: a regra de negócio crítica
 *    não é verificada. Reativar e afirmar o 409.
 *  - Usa fallback de segredo 'secret' (divergente do service); ver login.service.
 * ========================================================================== */
import request from 'supertest';
import { app } from '../../server';
import { pool } from '../../config/connection';
import jwt from 'jsonwebtoken';

describe('POST /parceiros', () => {
  const JWT_SECRET = process.env.JWT_SECRET || 'test-jwt-secret';
  let validToken: string;
  let responsavelId: number;

  beforeAll(async () => {
    validToken = jwt.sign(
      { sub: '1', id: 1, nome: 'Admin Teste', email: 'admin@teste.local', perfil: 'admin' },
      JWT_SECRET,
      { expiresIn: '1h' },
    );

    const res = await pool.query(`
      INSERT INTO usuario (nome, email, senha_hash, perfil, status)
      VALUES ('Responsavel Parceiro', 'resp_parceiro@teste.com', 'hash', 'admin', 'ativo')
      RETURNING id
    `);
    responsavelId = res.rows[0].id;
  });

  beforeEach(async () => {
    await pool.query("UPDATE parceiro SET deletado = true WHERE cpf IN ('11111111111', '22222222222')");
  });

  afterAll(async () => {
    await pool.query("UPDATE usuario SET email = 'deletado_' || id || '_' || email, status = 'inativo' WHERE email = 'resp_parceiro@teste.com'");
    await pool.end();
  });

  it('deve registrar um novo parceiro (RN07, RN06) e retornar 201', async () => {
    const response = await request(app)
      .post('/parceiros')
      .set('Authorization', `Bearer ${validToken}`)
      .send({
        nome: 'Parceiro Teste',
        cpf: '11111111111',
        telefone: '11999999999',
        email: 'parceiro@teste.com',
        cidade: 'Sao Paulo',
        estado: 'SP',
        unidade: 'Unidade 1',
        fazenda: 'Fazenda 1',
        status: 'ATIVO',
        responsavel_id: responsavelId,
      });

    expect(response.status).toBe(201);
    expect(response.body.data).toMatchObject({
      nome: 'Parceiro Teste',
      cpf: '11111111111',
      responsavel_id: responsavelId,
    });
  });

  it('deve retornar erro 409 se CPF/CNPJ for duplicado (RN06)', async () => {
    const res1 = await request(app)
      .post('/parceiros')
      .set('Authorization', `Bearer ${validToken}`)
      .send({
        nome: 'Parceiro Teste',
        cpf: '22222222222',
        telefone: '11999999999',
        email: 'parceiro_dup@teste.com',
        cidade: 'Sao Paulo',
        estado: 'SP',
        unidade: 'Unidade 1',
        fazenda: 'Fazenda 1',
        status: 'ATIVO',
        responsavel_id: responsavelId,
      });

    expect(res1.status).toBe(201);

    const response = await request(app)
      .post('/parceiros')
      .set('Authorization', `Bearer ${validToken}`)
      .send({
        nome: 'Parceiro Duplicado',
        cpf: '22222222222',
        telefone: '11888888888',
        email: 'parceiro2_dup@teste.com',
        cidade: 'Rio de Janeiro',
        estado: 'RJ',
        unidade: 'Unidade 2',
        fazenda: 'Fazenda 2',
        status: 'ATIVO',
        responsavel_id: responsavelId,
      });

    expect(response.status).toBe(409);
  });

  it('deve retornar 401 sem token de autenticacao', async () => {
    const response = await request(app)
      .post('/parceiros')
      .send({
        nome: 'Parceiro Sem Token',
        cpf: '33333333333',
      });

    expect(response.status).toBe(401);
  });
});