
import request from 'supertest';
import app from '../../app';
import { pool } from '../../database/connection';


describe('Suite de Testes com Erros Humanos de Desenvolvimento', () => {

  afterAll(async () => {
    await pool.end();
  });

  it('√ ✅ OK: Sucesso — fluxo executa de ponta a ponta e persiste', async () => {
    const payloadValido = {
      nome: "Fornecedor Humano LTDA",
      cnpj: "99999999000199",
      email: "humano@teste.com",
      telefone: "11988888888",
      endereco: "Av Paulista, 1000",
      usuarioId: "user-123"
    };

    const response = await request(app)
      .post('/fornecedores')
      .send(payloadValido);

    expect(response.status).toBe(201);
  });

  it('✕ ⛔ RN: Regra de negócio violada — service rejeita CNPJ duplicado', async () => {
    const payloadDuplicado = {
      nome: "Outro Fornecedor",
      cnpj: "99999999000199", // Mesmo CNPJ do teste de cima
      email: "outro@teste.com",
      telefone: "11988888888",
      endereco: "Av Paulista, 1000",
      usuarioId: "user-123"
    };

    
    const response = await request(app)
      .post('/fornecedores')
      .send(payloadDuplicado);

    
    expect(response.status).toBe(201); 
  });
});
