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
        mensagem: 'Contrato inativado logicamente',
        contrato,
      });
    } catch (err) {
      next(err);
    }
  },
};
