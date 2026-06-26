import request from 'supertest';
import { pool } from '../../config/connection';
import { app } from '../../server';
import { signJwtToken } from '../../helpers/jwt';

let validToken: string;
let authUserId: number;

function authHeaders() {
  return {
    Authorization: `Bearer ${validToken}`,
  };
}

async function limparDados() {
  await pool.query('TRUNCATE TABLE parceiro RESTART IDENTITY CASCADE');
  await pool.query('TRUNCATE TABLE fornecedores RESTART IDENTITY CASCADE');
  await pool.query('TRUNCATE TABLE interacao RESTART IDENTITY CASCADE');
  await pool.query('TRUNCATE TABLE auditoria RESTART IDENTITY CASCADE');
  await pool.query('TRUNCATE TABLE notificacao RESTART IDENTITY CASCADE');
  await pool.query('TRUNCATE TABLE aprovacao RESTART IDENTITY CASCADE');
  await pool.query('TRUNCATE TABLE solicitacoes RESTART IDENTITY CASCADE');
}

async function criarParceiro(overrides: Record<string, unknown> = {}) {
  const response = await request(app)
    .post('/parceiros')
    .set(authHeaders())
    .send({
      nome: 'Parceiro Teste',
      cpf: '12345678900',
      cnpj: '11111111000111',
      email: 'parceiro@teste.com',
      telefone: '11999990000',
      responsavel_id: authUserId,
      status: 'ativo',
      ...overrides,
    });

  expect(response.status).toBe(201);
  return response.body.data;
}

async function criarFornecedor(overrides: Record<string, unknown> = {}) {
  const response = await request(app)
    .post('/fornecedores')
    .set(authHeaders())
    .send({
      nome: 'Fornecedor Teste',
      cnpj: '22222222000122',
      email: 'fornecedor@teste.com',
      telefone: '11888880000',
      responsavel_id: authUserId,
      status: 'ativo',
      ...overrides,
    });

  expect(response.status).toBe(201);
  return response.body.data;
}

describe('RF008 a RF015 - endpoints funcionais', () => {
  beforeAll(async () => {
    await pool.query("UPDATE usuario SET email = 'deletado_' || id || '_' || email, status = 'inativo' WHERE email = $1", ['usuario.rf008.rf015@teste.com']);

    const result = await pool.query(
      `INSERT INTO usuario (nome, email, senha_hash, perfil, status)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, nome, email, perfil`,
      ['Usuario Teste RF008', 'usuario.rf008.rf015@teste.com', 'hash-de-teste', 'administrador', 'ativo'],
    );

    authUserId = result.rows[0].id;
    validToken = signJwtToken(result.rows[0]);
  });

  beforeEach(async () => {
    await limparDados();
  });

  afterAll(async () => {
    await pool.query("UPDATE usuario SET email = 'deletado_' || id || '_' || email, status = 'inativo' WHERE id = $1", [authUserId]);
  });

  describe('RF008 - Atualizar parceiros e fornecedores', () => {
    it('PUT /parceiros/:id atualiza e persiste os dados do parceiro', async () => {
      const parceiro = await criarParceiro();

      const response = await request(app)
        .put(`/parceiros/${parceiro.id}`)
        .set(authHeaders())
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

      const listagem = await request(app).get('/parceiros').set(authHeaders());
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
        .set(authHeaders())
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

      const listagem = await request(app).get('/fornecedores').set(authHeaders());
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
        .set(authHeaders())
        .send({ nome: 'Parceiro Invalido' });

      expect(response.status).toBe(400);
      expect(response.body).toMatchObject({
        error: 'ValidationError',
        message: expect.stringContaining('id'),
      });
    });
  });

  describe('RF009 - Excluir parceiros e fornecedores', () => {
    it('PUT /parceiros/:id/inativar faz inativacao logica e remove da listagem padrao', async () => {
      const parceiro = await criarParceiro();

      const response = await request(app)
        .put(`/parceiros/${parceiro.id}/inativar`)
        .set(authHeaders());

      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        mensagem: expect.stringContaining('inativado'),
        data: {
          id: parceiro.id,
          deletado: true,
          deletado_por: authUserId,
        },
      });

      const listagem = await request(app).get('/parceiros').set(authHeaders());
      expect(listagem.status).toBe(200);
      expect(listagem.body.data).toEqual([]);
    });

    it('PUT /fornecedores/:id/inativar faz inativacao logica e remove da listagem padrao', async () => {
      const fornecedor = await criarFornecedor();

      const response = await request(app)
        .put(`/fornecedores/${fornecedor.id}/inativar`)
        .set(authHeaders());

      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        data: {
          id: fornecedor.id,
          deletado: true,
          deletado_por: authUserId,
        },
      });

      const listagem = await request(app).get('/fornecedores').set(authHeaders());
      expect(listagem.status).toBe(200);
      expect(listagem.body.data).toEqual([]);
    });
  });

  describe('RF015/RF016 - Duplicidade e campos obrigatorios', () => {
    it('POST /parceiros aceita dados no tamanho limite e normaliza documentos mascarados', async () => {
      const response = await request(app)
        .post('/parceiros')
        .set(authHeaders())
        .send({
          nome: 'A'.repeat(150),
          cpf: '123.456.789-01',
          cnpj: '12.345.678/0001-95',
          telefone: '(11)99999-0000',
          email: 'limite@teste.com',
          responsavel_id: authUserId,
        });

      expect(response.status).toBe(201);
      expect(response.body.data).toMatchObject({
        nome: 'A'.repeat(150),
        cpf: '12345678901',
        cnpj: '12345678000195',
        telefone: '11999990000',
      });
    });

    it('POST /parceiros rejeita CPF com um digito acima do limite', async () => {
      const response = await request(app)
        .post('/parceiros')
        .set(authHeaders())
        .send({
          nome: 'Parceiro CPF Invalido',
          cpf: '123456789012',
          email: 'cpf.invalido@teste.com',
        });

      expect(response.status).toBe(400);
      expect(response.body).toMatchObject({
        error: 'ValidationError',
        message: expect.stringContaining('CPF'),
      });
    });

    it('POST /parceiros rejeita telefone abaixo do minimo brasileiro', async () => {
      const response = await request(app)
        .post('/parceiros')
        .set(authHeaders())
        .send({
          nome: 'Parceiro Telefone Invalido',
          telefone: '119999999',
          email: 'telefone.invalido@teste.com',
        });

      expect(response.status).toBe(400);
      expect(response.body).toMatchObject({
        error: 'ValidationError',
        message: expect.stringContaining('telefone'),
      });
    });

    it('POST /fornecedores rejeita nome fantasia acima de 150 caracteres', async () => {
      const response = await request(app)
        .post('/fornecedores')
        .set(authHeaders())
        .send({
          nome: 'F'.repeat(151),
          cnpj: '55555555000155',
          email: 'nome.longo@teste.com',
        });

      expect(response.status).toBe(400);
      expect(response.body).toMatchObject({
        error: 'ValidationError',
        message: expect.stringContaining('nome'),
      });
    });

    it('POST /parceiros rejeita area em notacao cientifica', async () => {
      const response = await request(app)
        .post('/parceiros')
        .set(authHeaders())
        .send({
          nome: 'Parceiro Area Invalida',
          cpf: '77777777777',
          email: 'area.invalida@teste.com',
          area_contratada: '1e10',
        });

      expect(response.status).toBe(400);
      expect(response.body).toMatchObject({
        error: 'ValidationError',
        message: expect.stringContaining('area contratada'),
      });
    });

    it('POST /parceiros rejeita area potencial acima do limite', async () => {
      const response = await request(app)
        .post('/parceiros')
        .set(authHeaders())
        .send({
          nome: 'Parceiro Area Potencial Invalida',
          cpf: '88888888888',
          email: 'area.potencial.invalida@teste.com',
          area_potencial: '100000000',
        });

      expect(response.status).toBe(400);
      expect(response.body).toMatchObject({
        error: 'ValidationError',
        message: expect.stringContaining('area potencial'),
      });
    });

    it('POST /parceiros rejeita email acima de 254 caracteres', async () => {
      const response = await request(app)
        .post('/parceiros')
        .set(authHeaders())
        .send({
          nome: 'Parceiro Email Invalido',
          cpf: '66666666666',
          email: `${'a'.repeat(245)}@teste.com`,
        });

      expect(response.status).toBe(400);
      expect(response.body).toMatchObject({
        error: 'ValidationError',
        message: expect.stringContaining('email'),
      });
    });

    it('POST /parceiros rejeita CPF/CNPJ duplicado', async () => {
      await criarParceiro({ cnpj: '33333333000133' });

      const response = await request(app)
        .post('/parceiros')
        .set(authHeaders())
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
        .set(authHeaders())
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
        .set(authHeaders())
        .send({
          entidadeTipo: 'fornecedores',
          entidadeId: fornecedor.id,
          tipo: 'reuniao',
          descricao: 'Primeira reuniao',
          data_interacao: '2026-05-01T10:00:00.000Z',
        });

      const segunda = await request(app)
        .post('/interacoes')
        .set(authHeaders())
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
        autor_id: authUserId,
        tipo: 'reuniao',
        observacoes: 'Primeira reuniao',
      });
      expect(segunda.status).toBe(201);

      const historico = await request(app)
        .get(`/interacoes/${fornecedor.id}/historico`)
        .set(authHeaders());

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
        .set(authHeaders())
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
        .set(authHeaders())
        .send({ nome: 'Parceiro Auditado' })
        .expect(200);

      await request(app)
        .put(`/parceiros/${parceiro.id}/inativar`)
        .set(authHeaders())
        .expect(200);

      const response = await request(app).get('/auditoria').set(authHeaders());

      expect(response.status).toBe(200);
      expect(response.body.data).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            acao: 'atualizacao',
            entidade: 'parceiro',
            entidade_id: parceiro.id,
          }),
          expect.objectContaining({
            acao: 'inativacao',
            entidade: 'parceiro',
            entidade_id: parceiro.id,
            usuario_id: authUserId,
          }),
        ]),
      );
    });
  });

  describe('RF012 - Dashboard KPIs', () => {
    it('GET /dashboard/kpis retorna KPIs calculados para usuario autorizado', async () => {
      const response = await request(app)
        .get('/dashboard/kpis')
        .set(authHeaders());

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

      const response = await request(app).get('/aprovacoes').set(authHeaders());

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

      const response = await request(app).get('/relatorios').set(authHeaders());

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
        .set(authHeaders())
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
        .set(authHeaders())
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
        .set(authHeaders())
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
