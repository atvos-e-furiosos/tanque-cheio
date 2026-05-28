import { Request, Response, NextFunction } from 'express';
import { InteracaoService } from '../services/interacao.service';

function usuarioId(req: Request): number | null {
  const id = Number(req.header('x-usuario-id'));
  return Number.isInteger(id) && id > 0 ? id : null;
}

export const InteracaoController = {
  async criar(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = await InteracaoService.criar(req.body, usuarioId(req));
      res.status(201).json({ data });
    } catch (error) {
      next(error);
    }
  },

  async historico(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = await InteracaoService.historico(Number(req.params.entidadeId));
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  },
};
