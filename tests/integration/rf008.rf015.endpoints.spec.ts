import request from 'supertest';
import { app } from '../../src/server';

const headers = {
  'x-usuario-id': 'user-1',
  'x-usuario-nome': 'Usuario Teste',
  'x-usuario-perfil': 'gerente',
};

describe('RF008 a RF015 - verificação de endpoints', () => {
  describe('RF008 - Atualizar parceiros e fornecedores', () => {
    it('PUT /parceiros/:id deve responder como endpoint existente', async () => {
      const response = await request(app)
        .put('/parceiros/1')
        .set(headers)
        .send({
          nome: 'Parceiro Atualizado',
          email: 'parceiro.atualizado@teste.com',
          telefone: '11999999999',
        });

      expect(response.status).not.toBe(404);
    });

    it('PUT /fornecedores/:id deve responder como endpoint existente', async () => {
      const response = await request(app)
        .put('/fornecedores/1')
        .set(headers)
        .send({
          nome: 'Fornecedor Atualizado',
          email: 'fornecedor.atualizado@teste.com',
          telefone: '11999999999',
        });

      expect(response.status).not.toBe(404);
    });
  });

  describe('RF009 - Excluir parceiros e fornecedores', () => {
    it('DELETE /parceiros/:id deve responder como endpoint existente', async () => {
      const response = await request(app)
        .delete('/parceiros/1')
        .set(headers);

      expect(response.status).not.toBe(404);
    });

    it('DELETE /fornecedores/:id deve responder como endpoint existente', async () => {
      const response = await request(app)
        .delete('/fornecedores/1')
        .set(headers);

      expect(response.status).not.toBe(404);
    });
  });

  describe('RF010 - Registrar interações', () => {
    it('POST /interacoes deve responder como endpoint existente', async () => {
      const response = await request(app)
        .post('/interacoes')
        .set(headers)
        .send({
          entidadeTipo: 'fornecedor',
          entidadeId: 1,
          tipo: 'reuniao',
          descricao: 'Reunião de alinhamento de contrato',
        });

      expect(response.status).not.toBe(404);
    });
  });

  describe('RF011 - Auditoria e histórico de interações', () => {
    it('GET /auditoria deve responder como endpoint existente', async () => {
      const response = await request(app)
        .get('/auditoria')
        .set(headers);

      expect(response.status).not.toBe(404);
    });

    it('GET /interacoes/:entidadeId/historico deve responder como endpoint existente', async () => {
      const response = await request(app)
        .get('/interacoes/1/historico')
        .set(headers);

      expect(response.status).not.toBe(404);
    });
  });

  describe('RF012 - Dashboard KPIs', () => {
    it('GET /dashboard/kpis deve responder como endpoint existente', async () => {
      const response = await request(app)
        .get('/dashboard/kpis')
        .set(headers);

      expect(response.status).not.toBe(404);
    });
  });

  describe('RF013 - Aprovações', () => {
    it('GET /aprovacoes deve responder como endpoint existente', async () => {
      const response = await request(app)
        .get('/aprovacoes')
        .set(headers);

      expect(response.status).not.toBe(404);
    });

    it('GET /aprovacoes/:id deve responder como endpoint existente', async () => {
      const response = await request(app)
        .get('/aprovacoes/1')
        .set(headers);

      expect(response.status).not.toBe(404);
    });

    it('PATCH /aprovacoes/:id deve responder como endpoint existente', async () => {
      const response = await request(app)
        .patch('/aprovacoes/1')
        .set(headers)
        .send({
          status: 'aprovado',
          observacao: 'Aprovado em teste automatizado',
        });

      expect(response.status).not.toBe(404);
    });
  });

  describe('RF014 - Relatórios', () => {
    it('GET /relatorios deve responder como endpoint existente', async () => {
      const response = await request(app)
        .get('/relatorios')
        .set(headers);

      expect(response.status).not.toBe(404);
    });

    it('POST /relatorios/export deve responder como endpoint existente', async () => {
      const response = await request(app)
        .post('/relatorios/export')
        .set(headers)
        .send({
          formato: 'csv',
          tipo: 'contratos',
          filtros: {
            ativo: true,
          },
        });

      expect(response.status).not.toBe(404);
    });
  });

  describe('RF015 - Notificações', () => {
    it('POST /notificacoes deve responder como endpoint existente', async () => {
      const response = await request(app)
        .post('/notificacoes')
        .set(headers)
        .send({
          destinatarioId: 'user-2',
          titulo: 'Contrato pendente',
          mensagem: 'Existe um contrato aguardando análise.',
        });

      expect(response.status).not.toBe(404);
    });
  });
});
