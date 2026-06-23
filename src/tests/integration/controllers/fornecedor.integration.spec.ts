import { afterAll, beforeEach, describe, expect, it, jest } from '@jest/globals';
import request from 'supertest';
import { app } from '../../../server';
import { closeDatabase, findFornecedorByCnpj, resetDatabase } from '../helpers/test.db';
const authHeaders = {
  'x-usuario-id': '1',
  'x-usuario-nome': 'Fornecedor Teste',
  'x-usuario-perfil': 'administrador',
};


// Critério 4: Isolar integrações externas (SistemaLogService) com jest.mock()
jest.mock('../../../services/sistema.log.service', () => {
  return {
    SistemaLogService: jest.fn().mockImplementation(() => {
      return {
        registrarCadastro: jest.fn(async () => undefined)
      };
    })
  };
});


describe('Suite de Testes de Integração - Fluxo de Fornecedores', () => {
  beforeEach(async () => {
    await resetDatabase();
  });


  afterAll(async () => {
    await closeDatabase();
  });


  it('✅ OK: Sucesso — fluxo executa de ponta a ponta e persiste', async () => {
    const payloadValido = {
      nome: 'Fornecedor de Tecnologia Brasil',
      cnpj: '12345678000199',
      email: 'comercial@techbrasil.com'
    };


    const response = await request(app)
      .post('/fornecedores')
      .set(authHeaders)
      .send(payloadValido);


    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('data');
    expect(response.body.data.nome).toBe(payloadValido.nome);
    expect(response.body.data.cnpj).toBe(payloadValido.cnpj);
  });


  it('⛔ RN: Regra de negócio violada — service rejeita CNPJ duplicado', async () => {
    const payload = {
      nome: 'Fornecedor Original S.A.',
      cnpj: '99999999000199',
      email: 'original@fornecedor.com'
    };


    // Insere o primeiro registro com sucesso via rota
    await request(app).post('/fornecedores').set(authHeaders).send(payload);


    // Tenta inserir o segundo com o mesmo CNPJ para violar a RN do Service
    const response = await request(app)
      .post('/fornecedores')
      .set(authHeaders)
      .send({
        nome: 'Fornecedor Clone Ltda',
        cnpj: '99999999000199',
        email: 'clone@fornecedor.com'
      });


    expect(response.status).toBe(409);
    expect(response.body).toHaveProperty('error');
  });


  it('🚫 400: Payload inválido — validação falha no controller por ausência de nome', async () => {
    const payloadInvalido = {
      cnpj: '12345678000199',
      email: 'semnome@teste.com'
    };


    const response = await request(app)
      .post('/fornecedores')
      .set(authHeaders)
      .send(payloadInvalido);


    expect(response.status).toBe(400);
  });


  it('💾 DB: Verificação de persistência — SELECT real no banco via findFornecedorByCnpj', async () => {
    const payload = {
      nome: 'Persistência Real Auditada',
      cnpj: '55555555000155',
      email: 'auditoria@db.com'
    };


    // Dispara a criação via HTTP
    await request(app).post('/fornecedores').set(authHeaders).send(payload);


    const fornecedorNoBanco = await findFornecedorByCnpj(payload.cnpj);

    expect(fornecedorNoBanco).toBeDefined();
    expect(fornecedorNoBanco).not.toBeNull();


    if (!fornecedorNoBanco) {
      throw new Error('Fornecedor não encontrado na base de dados.');
    }


    expect(fornecedorNoBanco.nome).toBe(payload.nome);
    expect(fornecedorNoBanco.email).toBe(payload.email);
  });
});

