import { Request, Response } from 'express';
import request from 'supertest';

jest.mock('../../../services/sistema.log.service', () => ({
  registrarAtualizacao: jest.fn().mockResolvedValue(undefined),
}));

import { app } from '../../../server';
import { AtualizaproducaoController } from '../../../controllers/atualizaproducao.controller';
import { pool } from '../../../config/connection';
import { atualizaproducaoRepository } from '../../../repositories/atualizaproducao.repository';
import {
  AtualizaproducaoService,
  Usuario,
} from '../../../services/atualizaproducao.service';
import { registrarAtualizacao } from '../../../services/sistema.log.service';

type RespostaCapturada = Response & {
  statusCodeCapturado?: number;
  jsonCapturado?: any;
};

const idsTeste = [900001, 900002];

const makeRes = (): RespostaCapturada => {
  const res = {} as RespostaCapturada;

  res.status = ((statusCode: number) => {
    res.statusCodeCapturado = statusCode;
    return res;
  }) as Response['status'];

  res.json = ((body: unknown) => {
    res.jsonCapturado = body;
    return res;
  }) as Response['json'];

  return res;
};

const makeReq = (
  params: { id: string },
  body: object,
  user: Usuario,
): Request =>
  ({
    params,
    body,
    user,
  } as unknown as Request);

const makeController = () => {
  const repository = new atualizaproducaoRepository();
  const service = new AtualizaproducaoService(repository);
  return new AtualizaproducaoController(service);
};

const usuarioAdmin: Usuario = {
  id: '1',
  nome: 'Admin',
  perfil: 'admin',
};

const usuarioVisitante: Usuario = {
  id: '3',
  nome: 'Visitante',
  perfil: 'visitante',
};

const dadosAtualizacao = {
  quantidade: 150,
  status: 'em_andamento',
  observacao: 'producao revisada',
};

const headersAdmin = {
  'x-usuario-id': usuarioAdmin.id,
  'x-usuario-nome': usuarioAdmin.nome,
  'x-usuario-perfil': usuarioAdmin.perfil,
};

const headersVisitante = {
  'x-usuario-id': usuarioVisitante.id,
  'x-usuario-nome': usuarioVisitante.nome,
  'x-usuario-perfil': usuarioVisitante.perfil,
};

describe('Atualizar producao - PUT /producao/:id', () => {
  let bancoDisponivel = false;

  beforeAll(async () => {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS atualizadados (
        id INTEGER PRIMARY KEY,
        quantidade INTEGER NOT NULL,
        status TEXT NOT NULL,
        observacao TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ
      );
    `);
    bancoDisponivel = true;
  });

  beforeEach(async () => {
    jest.clearAllMocks();

    await pool.query(
      `UPDATE atualizadados
          SET status = 'inativo', updated_at = NOW()
        WHERE id = ANY($1::int[])`,
      [idsTeste],
    );

    await pool.query(
      `
        INSERT INTO atualizadados (id, quantidade, status, observacao)
        VALUES
          ($1, 80, 'pendente', 'registro base'),
          ($2, 120, 'em_andamento', 'registro para persistencia')
        ON CONFLICT (id) DO UPDATE
          SET quantidade = EXCLUDED.quantidade,
              status = EXCLUDED.status,
              observacao = EXCLUDED.observacao,
              updated_at = NOW();
      `,
      idsTeste,
    );
  });

  afterAll(async () => {
    if (bancoDisponivel) {
      await pool.query(
        `UPDATE atualizadados
            SET status = 'inativo', updated_at = NOW()
          WHERE id = ANY($1::int[])`,
        [idsTeste],
      );
    }
    await pool.end();
  });

  it('sucesso - atualiza producao, retorna 200 e registra auditoria assincroma', async () => {
    const controller = makeController();
    const req = makeReq({ id: String(idsTeste[0]) }, dadosAtualizacao, usuarioAdmin);
    const res = makeRes();

    await controller.atualizar(req, res);

    expect(res.statusCodeCapturado).toBe(200);
    expect(res.jsonCapturado).toMatchObject({
      sucesso: true,
      data: {
        id: idsTeste[0],
        quantidade: dadosAtualizacao.quantidade,
        status: dadosAtualizacao.status,
        observacao: dadosAtualizacao.observacao,
      },
    });
    expect(registrarAtualizacao).toHaveBeenCalledWith(
      expect.objectContaining({
        usuario: usuarioAdmin,
        id: idsTeste[0],
        payload: dadosAtualizacao,
      }),
    );
  });

  it('regra de negocio violada - usuario visitante nao pode atualizar producao', async () => {
    const controller = makeController();
    const req = makeReq({ id: String(idsTeste[0]) }, dadosAtualizacao, usuarioVisitante);
    const res = makeRes();

    await controller.atualizar(req, res);

    expect(res.statusCodeCapturado).toBe(403);
    expect(res.jsonCapturado).toMatchObject({
      erro: expect.stringContaining('autorizado'),
    });
    expect(registrarAtualizacao).not.toHaveBeenCalled();
  });

  it('payload invalido - campo id nao pode ser atualizado', async () => {
    const controller = makeController();
    const payloadInvalido = { id: 5, quantidade: 100 };
    const req = makeReq({ id: String(idsTeste[0]) }, payloadInvalido, usuarioAdmin);
    const res = makeRes();

    await controller.atualizar(req, res);

    expect(res.statusCodeCapturado).toBe(422);
    expect(res.jsonCapturado).toMatchObject({
      erro: expect.stringContaining('id'),
    });
    expect(registrarAtualizacao).not.toHaveBeenCalled();
  });

  it('persistencia no banco - grava os novos dados no PostgreSQL real', async () => {
    const controller = makeController();
    const req = makeReq({ id: String(idsTeste[1]) }, dadosAtualizacao, usuarioAdmin);
    const res = makeRes();

    await controller.atualizar(req, res);

    const result = await pool.query(
      'SELECT quantidade, status, observacao, updated_at FROM atualizadados WHERE id = $1',
      [idsTeste[1]],
    );

    expect(res.statusCodeCapturado).toBe(200);
    expect(result.rows).toHaveLength(1);
    expect(result.rows[0]).toMatchObject({
      quantidade: dadosAtualizacao.quantidade,
      status: dadosAtualizacao.status,
      observacao: dadosAtualizacao.observacao,
    });
    expect(result.rows[0].updated_at).toBeTruthy();
  });

  it('rota HTTP - PUT /producao/:id atualiza producao com usuario autenticado por headers', async () => {
    const response = await request(app)
      .put(`/producao/${idsTeste[0]}`)
      .set(headersAdmin)
      .send(dadosAtualizacao);

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      sucesso: true,
      data: {
        id: idsTeste[0],
        quantidade: dadosAtualizacao.quantidade,
        status: dadosAtualizacao.status,
        observacao: dadosAtualizacao.observacao,
      },
    });

    const result = await pool.query(
      'SELECT quantidade, status, observacao, updated_at FROM atualizadados WHERE id = $1',
      [idsTeste[0]],
    );

    expect(result.rows).toHaveLength(1);
    expect(result.rows[0]).toMatchObject({
      quantidade: dadosAtualizacao.quantidade,
      status: dadosAtualizacao.status,
      observacao: dadosAtualizacao.observacao,
    });
    expect(result.rows[0].updated_at).toBeTruthy();
  });

  it('rota HTTP - PUT /producao/:id retorna 403 para usuario visitante', async () => {
    const response = await request(app)
      .put(`/producao/${idsTeste[0]}`)
      .set(headersVisitante)
      .send(dadosAtualizacao);

    expect(response.status).toBe(403);
    expect(response.body).toMatchObject({
      erro: expect.stringContaining('autorizado'),
    });
  });
});
