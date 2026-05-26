import { Request, Response, NextFunction } from 'express';
import { AprovacaoService } from '../services/aprovacao.service';

function usuarioId(req: Request): number | null {
  const id = Number(req.header('x-usuario-id'));
  return Number.isInteger(id) && id > 0 ? id : null;
}

export const AprovacaoController = {
  async listar(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = await AprovacaoService.listar();
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  },

  async buscar(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = await AprovacaoService.buscarPorId(Number(req.params.id));
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  },

  async decidir(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = await AprovacaoService.decidir(Number(req.params.id), req.body, usuarioId(req));
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  },
};
