import { Request, Response, NextFunction } from 'express';
import { AuditoriaRepository } from '../repositories/auditoria.repository';

export const AuditoriaController = {
  async listar(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = await AuditoriaRepository.listar();
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  },
};
