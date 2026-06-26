import { Request, Response, NextFunction } from 'express';
import { EntidadeTipo } from '../repositories/entidade.repository';
import { EntidadeService } from '../services/entidade.service';

function usuarioId(req: Request): number | null {
  const id = Number(req.header('x-usuario-id'));
  return Number.isInteger(id) && id > 0 ? id : null;
}

function controllerFor(tipo: EntidadeTipo) {
  return {
    async cadastrar(req: Request, res: Response, next: NextFunction): Promise<void> {
      try {
        const data = await EntidadeService.cadastrar(tipo, req.body, usuarioId(req));
        res.status(201).json({ data });
      } catch (error) {
        next(error);
      }
    },

    async listar(req: Request, res: Response, next: NextFunction): Promise<void> {
      try {
        const data = await EntidadeService.listar(tipo, req.query);
        res.status(200).json({ data });
      } catch (error) {
        next(error);
      }
    },

    async obter(req: Request, res: Response, next: NextFunction): Promise<void> {
      try {
        const rows = await EntidadeService.listar(tipo, { id: Number(req.params.id) });
        const data = rows[0] ?? null;
        if (!data) {
          res.status(404).json({ error: 'Registro nao encontrado' });
          return;
        }
        res.status(200).json({ data });
      } catch (error) {
        next(error);
      }
    },

    async atualizar(req: Request, res: Response, next: NextFunction): Promise<void> {
      try {
        const data = await EntidadeService.atualizar(tipo, Number(req.params.id), req.body, usuarioId(req));
        res.status(200).json({ data });
      } catch (error) {
        next(error);
      }
    },

    async excluir(req: Request, res: Response, next: NextFunction): Promise<void> {
      try {
        const data = await EntidadeService.excluir(tipo, Number(req.params.id), usuarioId(req));
        res.status(200).json({
          mensagem: 'Registro inativado logicamente',
          data,
        });
      } catch (error) {
        next(error);
      }
    },
  };
}

export const ParceiroController = controllerFor('parceiro');
export const FornecedorCrudController = controllerFor('fornecedores');
