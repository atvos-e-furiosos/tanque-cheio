import { Request, Response, NextFunction } from 'express';
import { NotificacaoService } from '../services/notificacao.service';
import { ValidationError } from '../helpers/app.error';

function usuarioId(req: Request): number {
  const id = Number(req.header('x-usuario-id'));
  if (!Number.isInteger(id) || id <= 0) {
    throw new ValidationError('usuario autenticado invalido');
  }

  return id;
}

export const NotificacaoController = {
  async listar(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const destinatarioId = usuarioId(req);
      const data = await NotificacaoService.listar(destinatarioId);
      const naoLidas = await NotificacaoService.contarNaoLidas(destinatarioId);

      res.status(200).json({ data, naoLidas });
    } catch (error) {
      next(error);
    }
  },

  async criar(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = await NotificacaoService.criar(req.body);
      res.status(201).json({ data });
    } catch (error) {
      next(error);
    }
  },

  async marcarComoLida(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        throw new ValidationError('id de notificacao invalido');
      }

      const data = await NotificacaoService.marcarComoLida(id, usuarioId(req));
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  },

  async marcarTodasComoLidas(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const total = await NotificacaoService.marcarTodasComoLidas(usuarioId(req));
      res.status(200).json({ total });
    } catch (error) {
      next(error);
    }
  },
};
