import { Request, Response, NextFunction } from 'express';
import { NotificacaoService } from '../services/notificacao.service';

export const NotificacaoController = {
  async criar(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = await NotificacaoService.criar(req.body);
      res.status(201).json({ data });
    } catch (error) {
      next(error);
    }
  },
};
