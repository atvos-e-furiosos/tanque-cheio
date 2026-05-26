import { Request, Response, NextFunction } from 'express';
import { RelatorioRepository } from '../repositories/relatorio.repository';

export const RelatorioController = {
  async resumo(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = await RelatorioRepository.resumo();
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  },

  async exportar(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const tipo = req.body?.tipo ? String(req.body.tipo) : 'fornecedores';
      const formato = req.body?.formato ? String(req.body.formato) : 'json';
      const data = await RelatorioRepository.exportar(tipo);

      res.status(200).json({
        formato,
        tipo,
        total: data.length,
        data,
      });
    } catch (error) {
      next(error);
    }
  },
};
