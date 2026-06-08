/* ============================================================================
 * REVISÃO DO PROFESSOR — Semana 8 (Afonso) — COMENTÁRIO DE REVISÃO, NÃO ALTERA O CÓDIGO
 * Controller de contrato bem enxuto (delega ao service, trata erro via next).
 * A melhorar:
 *  - A API de contrato tem DOIS desenhos concorrentes nas rotas:
 *    /fornecedor/:id/contrato  e  /contratos/fornecedor/:id (+ .../excluir via
 *    POST em vez de DELETE). Consolidar numa única convenção REST.
 *  - parseFornecedorId() valida bem, mas o mesmo :id ora é fornecedor, ora
 *    identifica o contrato do fornecedor — documentar/nomear com clareza.
 * ========================================================================== */
import { Request, Response, NextFunction } from 'express';
import { ContratoService } from '../services/contrato.service';
import { ValidationError } from '../helpers/app.error';

function parseFornecedorId(req: Request): number {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new ValidationError('fornecedor id inválido');
  }
  return id;
}

export const ContratoController = {
  async buscar(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const fornecedorId = parseFornecedorId(req);
      const contrato = await ContratoService.buscarPorFornecedor(fornecedorId);
      res.status(200).json(contrato);
    } catch (err) {
      next(err);
    }
  },

  async cadastrar(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const fornecedorId = parseFornecedorId(req);
      const contrato = await ContratoService.cadastrarContrato(fornecedorId, req.body);
      res.status(201).json(contrato);
    } catch (err) {
      next(err);
    }
  },

  async atualizar(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const fornecedorId = parseFornecedorId(req);
      const contrato = await ContratoService.atualizarContrato(fornecedorId, req.body);
      res.status(200).json(contrato);
    } catch (err) {
      next(err);
    }
  },

  async excluir(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const fornecedorId = parseFornecedorId(req);
      const contrato = await ContratoService.excluirContrato(fornecedorId);
      res.status(200).json({
        mensagem: 'Contrato excluído logicamente',
        contrato,
      });
    } catch (err) {
      next(err);
    }
  },
};
