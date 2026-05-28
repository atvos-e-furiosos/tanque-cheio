import { Request, Response } from 'express';

jest.mock('../../../src/services/sistema.log.service', () => ({
  registrarAtualizacao: jest.fn().mockResolvedValue(undefined),
}));

import { AtualizaproducaoController } from '../../../src/controllers/atualizaproducao.controller';
import { pool } from '../../../src/config/connection';
import { atualizaproducaoRepository } from '../../../src/repositories/atualizaproducao.repository';
import {
  AtualizaproducaoService,
  Usuario,
} from '../../../src/services/atualizaproducao.service';
import { registrarAtualizacao } from '../../../src/services/sistema.log.service';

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
  id: 'usr-1',
  nome: 'Admin',
  perfil: 'admin',
};

const usuarioVisitante: Usuario = {
  id: 'usr-3',
  nome: 'Visitante',
  perfil: 'visitante',
};

const dadosAtualizacao = {
  quantidade: 150,
  status: 'em_andamento',
  observacao: 'producao revisada',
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

    await pool.query('DELETE FROM atualizadados WHERE id = ANY($1::int[])', [idsTeste]);

    await pool.query(
      `
        INSERT INTO atualizadados (id, quantidade, status, observacao)
        VALUES
          ($1, 80, 'pendente', 'registro base'),
          ($2, 120, 'em_andamento', 'registro para persistencia');
      `,
      idsTeste,
    );
  });

  afterAll(async () => {
    if (bancoDisponivel) {
      await pool.query('DELETE FROM atualizadados WHERE id = ANY($1::int[])', [idsTeste]);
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
});
