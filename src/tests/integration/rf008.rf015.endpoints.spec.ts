/* ============================================================================
 * REVISÃO DO PROFESSOR — Semana 8 (Afonso) — COMENTÁRIO DE REVISÃO, NÃO ALTERA O CÓDIGO
 * Boa cobertura de fluxos (RF008–RF015), mas:
 *  - A identidade vem por headers x-usuario-id/-perfil (o cliente "se diz" quem
 *    é). Não há JWT exigido aqui, e os testes de 401 (sem token) estão com
 *    it.skip em outros specs. Resultado: autenticação/autorização não é exercida.
 *  - Como roda no pool em memória, não valida o SQL real (ver connection.ts).
 *  - ENTREGA DE SEXTA: incluir teste do fluxo autenticado real (login -> token
 *    -> rota protegida) para provar a sessão ponta a ponta.
 * ========================================================================== */
import request from 'supertest';
import { pool } from '../../config/connection';
import { app } from '../../server';

const headers = {
  'x-usuario-id': '1',
  'x-usuario-nome': 'Usuario Teste',
  'x-usuario-perfil': 'gerente',
};

async function limparDados() {
  await pool.query('TRUNCATE TABLE parceiro RESTART IDENTITY CASCADE');
  await pool.query('TRUNCATE TABLE fornecedores RESTART IDENTITY CASCADE');
  await pool.query('TRUNCATE TABLE interacao RESTART IDENTITY CASCADE');
  await pool.query('TRUNCATE TABLE auditoria RESTART IDENTITY CASCADE');
  await pool.query('TRUNCATE TABLE notificacao RESTART IDENTITY CASCADE');
}

async function criarParceiro(overrides: Record<string, unknown> = {}) {
  const response = await request(app)
    .post('/parceiros')
    .set(headers)
    .send({
      nome: 'Parceiro Teste',
      cpf: '12345678900',
      cnpj: '11111111000111',
      email: 'parceiro@teste.com',
      telefone: '11999990000',
      responsavel_id: 1,
      status: 'ativo',
      ...overrides,
    });

  expect(response.status).toBe(201);
  return response.body.data;
}

async function criarFornecedor(overrides: Record<string, unknown> = {}) {
  const response = await request(app)
    .post('/fornecedores')
    .set(headers)
    .send({
      nome: 'Fornecedor Teste',
      cnpj: '22222222000122',
      email: 'fornecedor@teste.com',
      telefone: '11888880000',
      responsavel_id: 1,
      status: 'ativo',
      ...overrides,
    });

  expect(response.status).toBe(201);
  return response.body.data;
}

describe('RF008 a RF015 - endpoints funcionais', () => {
  beforeEach(async () => {
    await limparDados();
  });

  describe('RF008 - Atualizar parceiros e fornecedores', () => {
    it('PUT /parceiros/:id atualiza e persiste os dados do parceiro', async () => {
      const parceiro = await criarParceiro();

      const response = await request(app)
        .put(`/parceiros/${parceiro.id}`)
        .set(headers)
        .send({
          nome: 'Parceiro Atualizado',
          email: 'parceiro.atualizado@teste.com',
          telefone: '11999999999',
        });

      expect(response.status).toBe(200);
      expect(response.body.data).toMatchObject({
        id: parceiro.id,
        nome: 'Parceiro Atualizado',
        email: 'parceiro.atualizado@teste.com',
        telefone: '11999999999',
        deletado: false,
      });

      const listagem = await request(app).get('/parceiros').set(headers);
      expect(listagem.status).toBe(200);
      expect(listagem.body.data).toEqual([
        expect.objectContaining({
          id: parceiro.id,
          nome: 'Parceiro Atualizado',
        }),
      ]);
    });

    it('PUT /fornecedores/:id atualiza e persiste os dados do fornecedor', async () => {
      const fornecedor = await criarFornecedor();

      const response = await request(app)
        .put(`/fornecedores/${fornecedor.id}`)
        .set(headers)
        .send({
          nome: 'Fornecedor Atualizado',
          email: 'fornecedor.atualizado@teste.com',
          telefone: '11777770000',
        });

      expect(response.status).toBe(200);
      expect(response.body.data).toMatchObject({
        id: fornecedor.id,
        nome: 'Fornecedor Atualizado',
        email: 'fornecedor.atualizado@teste.com',
        telefone: '11777770000',
        deletado: false,
      });

      const listagem = await request(app).get('/fornecedores').set(headers);
      expect(listagem.status).toBe(200);
      expect(listagem.body.data).toEqual([
        expect.objectContaining({
          id: fornecedor.id,
          nome: 'Fornecedor Atualizado',
        }),
      ]);
    });

    it('PUT /parceiros/:id rejeita id invalido', async () => {
      const response = await request(app)
        .put('/parceiros/0')
        .set(headers)
        .send({ nome: 'Parceiro Invalido' });

      expect(response.status).toBe(400);
      expect(response.body).toMatchObject({
        error: 'ValidationError',
        message: expect.stringContaining('id'),
      });
    });
  });

  describe('RF009 - Excluir parceiros e fornecedores', () => {
    it('DELETE /parceiros/:id faz exclusao logica e remove da listagem padrao', async () => {
      const parceiro = await criarParceiro();

      const response = await request(app)
        .delete(`/parceiros/${parceiro.id}`)
        .set(headers);

      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        mensagem: expect.stringContaining('exclu'),
        data: {
          id: parceiro.id,
          deletado: true,
          deletado_por: 1,
        },
      });

      const listagem = await request(app).get('/parceiros').set(headers);
      expect(listagem.status).toBe(200);
      expect(listagem.body.data).toEqual([]);
    });

    it('DELETE /fornecedores/:id faz exclusao logica e remove da listagem padrao', async () => {
      const fornecedor = await criarFornecedor();

      const response = await request(app)
        .delete(`/fornecedores/${fornecedor.id}`)
        .set(headers);

      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        data: {
          id: fornecedor.id,
          deletado: true,
          deletado_por: 1,
        },
      });

      const listagem = await request(app).get('/fornecedores').set(headers);
      expect(listagem.status).toBe(200);
      expect(listagem.body.data).toEqual([]);
    });
  });

  describe('RF015/RF016 - Duplicidade e campos obrigatorios', () => {
    it('POST /parceiros rejeita CPF/CNPJ duplicado', async () => {
      await criarParceiro({ cnpj: '33333333000133' });

      const response = await request(app)
        .post('/parceiros')
        .set(headers)
        .send({
          nome: 'Parceiro Duplicado',
          cpf: '99999999999',
          cnpj: '33333333000133',
          email: 'duplicado@teste.com',
        });

      expect(response.status).toBe(409);
      expect(response.body).toMatchObject({
        error: 'ConflictError',
        message: expect.stringContaining('parceiro'),
      });
    });

    it('POST /parceiros rejeita payload sem nome obrigatorio', async () => {
      const response = await request(app)
        .post('/parceiros')
        .set(headers)
        .send({
          cnpj: '44444444000144',
          email: 'sem.nome@teste.com',
        });

      expect(response.status).toBe(400);
      expect(response.body).toMatchObject({
        error: 'ValidationError',
        message: expect.stringContaining('nome'),
      });
    });
  });

  describe('RF010/RF011 - Interacoes, historico e auditoria', () => {
    it('POST /interacoes registra interacao vinculada a entidade e GET historico retorna em ordem decrescente', async () => {
      const fornecedor = await criarFornecedor();

      const primeira = await request(app)
        .post('/interacoes')
        .set(headers)
        .send({
          entidadeTipo: 'fornecedores',
          entidadeId: fornecedor.id,
          tipo: 'reuniao',
          descricao: 'Primeira reuniao',
          data_interacao: '2026-05-01T10:00:00.000Z',
        });

      const segunda = await request(app)
        .post('/interacoes')
        .set(headers)
        .send({
          entidadeTipo: 'fornecedores',
          entidadeId: fornecedor.id,
          tipo: 'ligacao',
          descricao: 'Ligacao mais recente',
          data_interacao: '2026-05-02T10:00:00.000Z',
        });

      expect(primeira.status).toBe(201);
      expect(primeira.body.data).toMatchObject({
        entidade_tipo: 'fornecedores',
        entidade_id: fornecedor.id,
        autor_id: 1,
        tipo: 'reuniao',
        observacoes: 'Primeira reuniao',
      });
      expect(segunda.status).toBe(201);

      const historico = await request(app)
        .get(`/interacoes/${fornecedor.id}/historico`)
        .set(headers);

      expect(historico.status).toBe(200);
      expect(historico.body.data).toHaveLength(2);
      expect(historico.body.data[0]).toMatchObject({
        tipo: 'ligacao',
        observacoes: 'Ligacao mais recente',
      });
      expect(historico.body.data[1]).toMatchObject({
        tipo: 'reuniao',
        observacoes: 'Primeira reuniao',
      });
    });

    it('POST /interacoes rejeita entidadeId invalido', async () => {
      const response = await request(app)
        .post('/interacoes')
        .set(headers)
        .send({
          entidadeTipo: 'fornecedores',
          entidadeId: 0,
          tipo: 'reuniao',
        });

      expect(response.status).toBe(400);
      expect(response.body).toMatchObject({
        error: 'ValidationError',
        message: expect.stringContaining('entidadeId'),
      });
    });

    it('GET /auditoria retorna eventos gerados por operacoes criticas', async () => {
      const parceiro = await criarParceiro();

      await request(app)
        .put(`/parceiros/${parceiro.id}`)
        .set(headers)
        .send({ nome: 'Parceiro Auditado' })
        .expect(200);

      await request(app)
        .delete(`/parceiros/${parceiro.id}`)
        .set(headers)
        .expect(200);

      const response = await request(app).get('/auditoria').set(headers);

      expect(response.status).toBe(200);
      expect(response.body.data).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            acao: 'atualizacao',
            entidade: 'parceiro',
            entidade_id: parceiro.id,
          }),
          expect.objectContaining({
            acao: 'exclusao',
            entidade: 'parceiro',
            entidade_id: parceiro.id,
            usuario_id: 1,
          }),
        ]),
      );
    });
  });

  describe('RF012 - Dashboard KPIs', () => {
    it('GET /dashboard/kpis retorna KPIs calculados para usuario autorizado', async () => {
      const response = await request(app)
        .get('/dashboard/kpis')
        .set(headers);

      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        totalFornecedores: 0,
        totalCategorias: 0,
        valorTotalContratos: 0,
        ticketMedioContrato: 0,
      });
    });
  });

  describe('RF013 - Aprovacoes', () => {
    it('GET /aprovacoes lista solicitacoes cadastradas', async () => {
      await pool.query(`
        INSERT INTO solicitacoes (titulo, descricao, status, dados_alteracao)
        VALUES ($1, $2, $3, $4)
        RETURNING id
      `, ['Alteracao pendente', 'Atualizacao de dados', 'PENDENTE', { campo: 'email' }]);

      const response = await request(app).get('/aprovacoes').set(headers);

      expect(response.status).toBe(200);
      expect(response.body.data).toEqual([
        expect.objectContaining({
          titulo: 'Alteracao pendente',
          status: 'PENDENTE',
        }),
      ]);
    });
  });

  describe('RF014 - Relatorios', () => {
    it('GET /relatorios retorna resumo agregado das entidades ativas', async () => {
      await criarParceiro();
      await criarFornecedor();

      const response = await request(app).get('/relatorios').set(headers);

      expect(response.status).toBe(200);
      expect(response.body.data).toMatchObject({
        parceiros: 1,
        fornecedores: 1,
        interacoes: 0,
        aprovacoesPendentes: 0,
      });
    });

    it('POST /relatorios/export exporta dados do tipo solicitado', async () => {
      await criarFornecedor({ nome: 'Fornecedor Exportado' });

      const response = await request(app)
        .post('/relatorios/export')
        .set(headers)
        .send({
          formato: 'csv',
          tipo: 'fornecedores',
        });

      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        formato: 'csv',
        tipo: 'fornecedores',
        total: 1,
      });
      expect(response.body.data).toEqual([
        expect.objectContaining({
          nome: 'Fornecedor Exportado',
        }),
      ]);
    });
  });

  describe('RF015 - Notificacoes', () => {
    it('POST /notificacoes cria notificacao valida para destinatario', async () => {
      const response = await request(app)
        .post('/notificacoes')
        .set(headers)
        .send({
          destinatarioId: 2,
          aprovacaoId: 1,
          mensagem: 'Existe um contrato aguardando analise.',
        });

      expect(response.status).toBe(201);
      expect(response.body.data).toMatchObject({
        destinatario_id: 2,
        aprovacao_id: 1,
        mensagem: 'Existe um contrato aguardando analise.',
        lida: false,
      });
    });

    it('POST /notificacoes rejeita destinatario invalido', async () => {
      const response = await request(app)
        .post('/notificacoes')
        .set(headers)
        .send({
          destinatarioId: 0,
          mensagem: 'Mensagem invalida',
        });

      expect(response.status).toBe(400);
      expect(response.body).toMatchObject({
        error: 'ValidationError',
        message: expect.stringContaining('destinatarioId'),
      });
    });
  });
});
